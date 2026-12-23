export type DecisionVariant = 'flat' | 'nested' | 'row' | 'map' | 'tipped';

type Choice = { id: string; label: string; hint?: string };

interface ContentBlock {
  kind: 'content';
  title: string;
  html: string;
}

interface DecisionStep {
  kind: 'decision';
  id: string;
  title: string;
  prompt: string;
  blurb: string;
  param: string;
  choices: Choice[];
  next: Record<string, ContentBlock[] | DecisionStep>;
}

const flow: DecisionStep = {
  kind: 'decision',
  id: 'os',
  title: 'Operating environment',
  prompt: 'Which OS are you on?',
  blurb: 'You already decided this before opening the guide — still ask once so the rest of the path stays coherent.',
  param: 'os',
  choices: [
    { id: 'linux', label: 'Linux', hint: 'Including WSL' },
    { id: 'macos', label: 'macOS' },
    { id: 'windows', label: 'Windows' },
  ],
  next: {
    linux: methodDecision('Linux'),
    macos: methodDecision('macOS'),
    windows: methodDecision('Windows'),
  },
};

function methodDecision(osLabel: string): DecisionStep {
  return {
    kind: 'decision',
    id: 'method',
    title: 'Install method',
    prompt: 'How do you want to install?',
    blurb: `${osLabel}: pick where Antora lives. Docker is a first-class branch here — not a footnote link to another article.`,
    param: 'method',
    choices: [
      { id: 'global', label: 'Global CLI', hint: 'Bare metal / user PATH' },
      { id: 'project', label: 'Project local', hint: 'Dev dependency in the playbook repo' },
      { id: 'docker', label: 'Docker', hint: 'Containerized CLI' },
    ],
    next: {
      global: pmDecision('global'),
      project: pmDecision('project'),
      docker: [
        {
          kind: 'content',
          title: 'Pull and run',
          html:
            '<p>Docker skips host Node entirely. Run the image against your playbook directory:</p>' +
            '<pre><code>docker run --rm -v "$PWD:/antora" antora/antora antora-playbook.yml</code></pre>' +
            '<p>On Windows PowerShell, mount with <code>${PWD}</code> or an absolute path.</p>',
        },
        {
          kind: 'content',
          title: 'Next: playbook',
          html: '<p>Point the container at your playbook, then open the generated site. CI/CD wiring is the same mental model — one command, mounted workspace.</p>',
        },
      ],
    },
  };
}

function pmDecision(method: 'global' | 'project'): DecisionStep {
  const scope = method === 'global' ? 'globally' : 'in the project';
  return {
    kind: 'decision',
    id: 'pm',
    title: 'Package manager',
    prompt: 'Which package manager are you using?',
    blurb: 'Orthogonal to OS. Inline buttons keep this questionnaire-shaped instead of four parallel sections.',
    param: 'pm',
    choices: [
      { id: 'npm', label: 'npm' },
      { id: 'pnpm', label: 'pnpm' },
      { id: 'yarn', label: 'Yarn' },
      { id: 'bun', label: 'Bun' },
    ],
    next: {
      npm: installContent('npm', scope, method),
      pnpm: installContent('pnpm', scope, method),
      yarn: installContent('yarn', scope, method),
      bun: installContent('bun', scope, method),
    },
  };
}

function installContent(pm: string, scope: string, method: 'global' | 'project'): ContentBlock[] {
  const cmds: Record<string, { global: string; project: string }> = {
    npm: {
      global: 'npm i -g @antora/cli @antora/site-generator',
      project: 'npm i -D @antora/cli @antora/site-generator',
    },
    pnpm: {
      global: 'pnpm add -g @antora/cli @antora/site-generator',
      project: 'pnpm add -D @antora/cli @antora/site-generator',
    },
    yarn: {
      global: 'yarn global add @antora/cli @antora/site-generator',
      project: 'yarn add -D @antora/cli @antora/site-generator',
    },
    bun: {
      global: 'bun add -g @antora/cli @antora/site-generator',
      project: 'bun add -d @antora/cli @antora/site-generator',
    },
  };
  const cmd = cmds[pm][method];
  return [
    {
      kind: 'content',
      title: `Install ${scope}`,
      html: `<p>Install Antora with <strong>${escapeHtml(pm)}</strong> ${escapeHtml(scope)}:</p><pre><code>${escapeHtml(cmd)}</code></pre>`,
    },
    {
      kind: 'content',
      title: 'Run Antora',
      html: '<p>From your docs repo:</p><pre><code>antora antora-playbook.yml</code></pre><p>Open the output directory from the playbook. Custom UI bundles and CI hooks belong in a follow-on flow.</p>',
    },
  ];
}

// Fixed: matches 'global' choice id (was 'cli' previously, breaking suggested path matching).
const suggestion: Record<string, string> = { os: 'linux', method: 'global', pm: 'pnpm' };
const pickOrder = ['os', 'method', 'pm'];

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderContentBlocks(blocks: ContentBlock[]): string {
  return blocks
    .map(
      (b) => `
    <div class="df-block">
      <h3>${escapeHtml(b.title)}</h3>
      ${b.html}
    </div>`,
    )
    .join('');
}

export function mountDecisionFlow(container: HTMLElement, variant: DecisionVariant): void {
  const state = {
    picks: {} as Record<string, string>,
    expanded: false,
    suggest: false,
    confirmedThrough: 0,
    openPlace: null as string | null,
    placePicks: {} as Record<string, string>,
  };

  function readUrl() {
    const u = new URL(window.location.href);
    for (const key of pickOrder) {
      const v = u.searchParams.get(key);
      if (v) state.picks[key] = v;
    }
  }

  function writeUrl() {
    const u = new URL(window.location.href);
    for (const key of pickOrder) {
      if (state.picks[key]) u.searchParams.set(key, state.picks[key]);
      else u.searchParams.delete(key);
    }
    window.history.replaceState({}, '', u.toString());
  }

  function pathLabels(): string[] {
    const labels: string[] = [];
    let node: DecisionStep | undefined = flow;
    while (node) {
      const pick = state.picks[node.param];
      if (!pick) break;
      const choice = node.choices.find((c) => c.id === pick);
      labels.push(choice?.label || pick);
      const next = node.next[pick];
      if (!next || Array.isArray(next)) break;
      node = next;
    }
    return labels;
  }

  function pickStack(): string[] {
    const stack: string[] = [];
    let node: DecisionStep | undefined = flow;
    while (node) {
      const pick = state.picks[node.param];
      if (!pick) break;
      stack.push(node.param);
      const next = node.next[pick];
      if (!next || Array.isArray(next)) break;
      node = next;
    }
    return stack;
  }

  readUrl();
  state.confirmedThrough = pickStack().length;

  function renderChoices(node: DecisionStep): string {
    const selected = state.picks[node.param];
    return node.choices
      .map((c) => {
        const isSel = selected === c.id;
        const isSug = state.suggest && suggestion[node.param] === c.id;
        return `<button type="button" class="df-choice${isSel ? ' is-selected' : ''}${isSug ? ' is-suggested' : ''}" data-param="${escapeHtml(node.param)}" data-choice="${escapeHtml(c.id)}"${c.hint ? ` title="${escapeHtml(c.hint)}"` : ''}>${escapeHtml(c.label)}</button>`;
      })
      .join('');
  }

  // PRIMARY: flat vertical sequence — NO indentation/nesting; appends each next section directly under the last.
  function renderFlatSections(): string {
    if (state.expanded) {
      const out: string[] = [];
      const walk = (node: DecisionStep, stepNo: number, branchLabel?: string) => {
        out.push(`
          <li class="df-flat-section">
            ${branchLabel ? `<p class="df-branch-tag">Branch: ${escapeHtml(branchLabel)}</p>` : ''}
            <div class="df-step-head">
              <span class="df-step-num">${stepNo}</span>
              <div class="df-step-body">
                <h2>${escapeHtml(node.title)}</h2>
                <p>${escapeHtml(node.blurb)}</p>
                <div class="df-prompt-line">
                  <p class="df-prompt">${escapeHtml(node.prompt)}</p>
                  <div class="df-choices" role="radiogroup" aria-label="${escapeHtml(node.prompt)}">${renderChoices(node)}</div>
                </div>
              </div>
            </div>
          </li>`);
        for (const c of node.choices) {
          const next = node.next[c.id];
          if (!next) continue;
          const label = branchLabel ? `${branchLabel} → ${c.label}` : c.label;
          if (Array.isArray(next)) {
            out.push(`
              <li class="df-flat-section">
                <p class="df-branch-tag">Result: ${escapeHtml(label)}</p>
                ${renderContentBlocks(next)}
              </li>`);
          } else {
            walk(next, stepNo + 1, label);
          }
        }
      };
      walk(flow, 1);
      return out.join('');
    }

    const sections: string[] = [];
    let node: DecisionStep | undefined = flow;
    let depth = 0;
    while (node) {
      const faded = state.suggest && depth > state.confirmedThrough;
      sections.push(`
        <li class="df-flat-section${faded ? ' is-unconfirmed' : ''}" data-node="${escapeHtml(node.id)}">
          <div class="df-step-head">
            <span class="df-step-num">${depth + 1}</span>
            <div class="df-step-body">
              <h2>${escapeHtml(node.title)}</h2>
              <p>${escapeHtml(node.blurb)}</p>
              <div class="df-prompt-line">
                <p class="df-prompt">${escapeHtml(node.prompt)}</p>
                <div class="df-choices" role="radiogroup" aria-label="${escapeHtml(node.prompt)}">${renderChoices(node)}</div>
              </div>
            </div>
          </div>
        </li>`);
      const pick = state.picks[node.param];
      if (!pick || !node.next[pick]) break;
      const next = node.next[pick];
      if (Array.isArray(next)) {
        const resFaded = state.suggest && depth + 1 > state.confirmedThrough;
        sections.push(`
          <li class="df-flat-section${resFaded ? ' is-unconfirmed' : ''}">
            <div class="df-step-head">
              <span class="df-step-num">✓</span>
              <div class="df-step-body">${renderContentBlocks(next)}</div>
            </div>
          </li>`);
        break;
      }
      node = next;
      depth++;
    }
    return sections.join('');
  }

  // NON-PRIMARY: indented/nested tree continuations.
  function renderNestedDecision(node: DecisionStep, depth: number): string {
    const selected = state.picks[node.param];
    let continuation = '';
    if (state.expanded) {
      continuation = node.choices
        .map((c) => {
          const next = node.next[c.id];
          if (!next) return '';
          const inner = Array.isArray(next) ? renderContentBlocks(next) : renderNestedDecision(next, depth + 1);
          return `<div class="df-nested-continuation"><p class="df-branch-tag">Branch: ${escapeHtml(c.label)}</p>${inner}</div>`;
        })
        .join('');
    } else if (selected && node.next[selected]) {
      const next = node.next[selected];
      continuation = `<div class="df-nested-continuation">${Array.isArray(next) ? renderContentBlocks(next) : renderNestedDecision(next, depth + 1)}</div>`;
    }
    const faded = state.suggest && depth > state.confirmedThrough;
    return `
      <div class="df-decision${faded ? ' is-unconfirmed' : ''}" data-node="${escapeHtml(node.id)}">
        <h2>${escapeHtml(node.title)}</h2>
        <p>${escapeHtml(node.blurb)}</p>
        <div class="df-prompt-line">
          <p class="df-prompt">${escapeHtml(node.prompt)}</p>
          <div class="df-choices" role="radiogroup" aria-label="${escapeHtml(node.prompt)}">${renderChoices(node)}</div>
        </div>
        ${continuation}
      </div>`;
  }

  const places = [
    { id: 'os', title: '1. Operating System', q: 'Which OS are you on?', options: ['Linux', 'macOS', 'Windows'] },
    { id: 'method', title: '2. Install Method', q: 'How do you want to install?', options: ['Global CLI', 'Project local', 'Docker'] },
    { id: 'pm', title: '3. Package Manager', q: 'Which package manager?', options: ['npm', 'pnpm', 'Yarn', 'Bun'] },
  ];

  function renderColumn() {
    const labels = pathLabels();
    const body =
      variant === 'flat'
        ? `<ol class="df-steps">${renderFlatSections()}</ol>`
        : `<ol class="df-steps"><li class="df-flat-section">${renderNestedDecision(flow, 0)}</li></ol>`;
    container.innerHTML = `
      <section class="df-shell" aria-label="Decision Flow (${escapeHtml(variant)})">
        <div class="df-toolbar" role="toolbar" aria-label="Flow controls">
          <button type="button" data-action="back"${pickStack().length === 0 || state.expanded ? ' hidden' : ''}>Back</button>
          <button type="button" data-action="reset">Start over</button>
          <button type="button" data-action="suggest">${state.suggest ? 'Clear suggestion' : 'Show a suggested path'}</button>
          <button type="button" data-action="expand">${state.expanded ? 'Collapse to path' : 'Expand all (print mode)'}</button>
        </div>
        <p class="df-crumb" aria-live="polite">${labels.length ? `Path: ${escapeHtml(labels.join(' → '))}` : 'Path: not started'}</p>
        ${body}
      </section>`;
    writeUrl();
  }

  function renderRow() {
    const steps = [
      { param: 'os', q: '1. Which OS?', options: [{ id: 'linux', label: 'Linux' }, { id: 'macos', label: 'macOS' }, { id: 'windows', label: 'Windows' }] },
      { param: 'method', q: '2. How will you install?', options: [{ id: 'global', label: 'Global CLI' }, { id: 'project', label: 'Project local' }, { id: 'docker', label: 'Docker' }] },
      { param: 'pm', q: '3. Which package manager?', options: [{ id: 'npm', label: 'npm' }, { id: 'pnpm', label: 'pnpm' }, { id: 'yarn', label: 'Yarn' }, { id: 'bun', label: 'Bun' }] },
    ];
    const html = steps
      .map((s, i) => {
        if (!state.suggest && i > state.confirmedThrough) return '';
        const faded = state.suggest && i > state.confirmedThrough;
        const btns = s.options
          .map((o) => `<button type="button" class="df-choice${state.picks[s.param] === o.id ? ' is-selected' : ''}" data-param="${s.param}" data-choice="${o.id}">${escapeHtml(o.label)}</button>`)
          .join('');
        return `<div class="df-row-step${faded ? ' is-faded' : ''}"><h3>${escapeHtml(s.q)}</h3><div class="df-choices">${btns}</div></div>`;
      })
      .join('');
    container.innerHTML = `
      <section class="df-shell" aria-label="Decision Flow (row)">
        <div class="df-toolbar">
          <button type="button" data-action="reset">Start over</button>
          <button type="button" data-action="suggest">${state.suggest ? 'Clear suggestion' : 'Show a suggested path'}</button>
        </div>
        <div class="df-row-steps">${html}</div>
      </section>`;
    writeUrl();
  }

  function renderMap() {
    const cells = places
      .map((p) => {
        const picked = state.placePicks[p.id];
        const sel = state.openPlace === p.id ? ' is-selected' : '';
        return `<button type="button" class="df-map-cell${sel}" data-place="${p.id}"><h3>${escapeHtml(p.title)}</h3><span>${picked ? escapeHtml(picked) : 'Click to open'}</span></button>`;
      })
      .join('');
    let panel = '';
    if (state.openPlace) {
      const p = places.find((x) => x.id === state.openPlace)!;
      const btns = p.options
        .map((opt) => `<button type="button" class="df-choice${state.placePicks[p.id] === opt ? ' is-selected' : ''}" data-place-opt="${escapeHtml(opt)}">${escapeHtml(opt)}</button>`)
        .join('');
      panel = `<div class="df-panel"><h3>${escapeHtml(p.title)} — ${escapeHtml(p.q)}</h3><div class="df-choices">${btns}</div></div>`;
    }
    container.innerHTML = `<section class="df-shell" aria-label="Decision Flow (map)"><div class="df-map-grid">${cells}</div>${panel}</section>`;
  }

  function renderTipped() {
    const cards = places
      .map((p) => {
        const picked = state.placePicks[p.id];
        const sel = state.openPlace === p.id ? ' is-selected' : '';
        return `
          <button type="button" class="df-stage-card${sel}" data-place="${p.id}">
            <span class="df-stage-badge">${picked ? 'Picked' : 'Open'}</span>
            <h3>${escapeHtml(p.title)}</h3>
            <span>${picked ? escapeHtml(picked) : 'Lifts upright on click'}</span>
          </button>`;
      })
      .join('');
    let panel = '';
    if (state.openPlace) {
      const p = places.find((x) => x.id === state.openPlace)!;
      const btns = p.options
        .map((opt) => `<button type="button" class="df-choice${state.placePicks[p.id] === opt ? ' is-selected' : ''}" data-place-opt="${escapeHtml(opt)}">${escapeHtml(opt)}</button>`)
        .join('');
      panel = `<div class="df-panel"><h3>${escapeHtml(p.title)} — ${escapeHtml(p.q)}</h3><div class="df-choices">${btns}</div></div>`;
    }
    container.innerHTML = `
      <section class="df-shell" aria-label="Decision Flow (tipped back)">
        <div class="df-stage-wrap">
          <div class="df-stage-floor">${cards}</div>
        </div>
        ${panel}
      </section>`;
  }

  function render() {
    if (variant === 'flat' || variant === 'nested') renderColumn();
    else if (variant === 'row') renderRow();
    else if (variant === 'map') renderMap();
    else renderTipped();
  }

  container.addEventListener('click', (event) => {
    const el = event.target as HTMLElement;
    const actionBtn = el.closest<HTMLButtonElement>('[data-action]');
    if (actionBtn) {
      const act = actionBtn.dataset.action;
      if (act === 'reset') {
        state.picks = {};
        state.expanded = false;
        state.suggest = false;
        state.confirmedThrough = 0;
      } else if (act === 'back') {
        state.confirmedThrough = Math.max(0, state.confirmedThrough - 1);
        for (const key of pickOrder.slice(state.confirmedThrough)) {
          if (state.suggest) state.picks[key] = suggestion[key];
          else delete state.picks[key];
        }
      } else if (act === 'suggest') {
        state.suggest = !state.suggest;
        state.expanded = false;
        if (state.suggest) {
          state.picks = { ...suggestion };
          state.confirmedThrough = 0;
        } else {
          state.picks = {};
          state.confirmedThrough = 0;
        }
      } else if (act === 'expand') {
        state.expanded = !state.expanded;
      }
      render();
      return;
    }

    const choiceBtn = el.closest<HTMLButtonElement>('[data-param][data-choice]');
    if (choiceBtn) {
      const param = choiceBtn.dataset.param!;
      const choice = choiceBtn.dataset.choice!;
      const idx = pickOrder.indexOf(param);
      for (const key of pickOrder.slice(idx + 1)) delete state.picks[key];
      state.picks[param] = choice;
      state.confirmedThrough = idx + 1;
      state.expanded = false;
      if (state.suggest && choice === suggestion[param]) {
        for (const key of pickOrder.slice(idx + 1)) state.picks[key] = suggestion[key];
      } else if (state.suggest) {
        state.suggest = false;
      }
      render();
      return;
    }

    const optBtn = el.closest<HTMLButtonElement>('[data-place-opt]');
    if (optBtn && state.openPlace) {
      state.placePicks[state.openPlace] = optBtn.dataset.placeOpt!;
      render();
      return;
    }

    const placeBtn = el.closest<HTMLElement>('[data-place]');
    if (placeBtn) {
      const id = placeBtn.dataset.place!;
      state.openPlace = state.openPlace === id ? null : id;
      render();
    }
  });

  render();
}
