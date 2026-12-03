const remembered = new WeakMap<HTMLDetailsElement, boolean>();

function wordsOf(query: string) {
  return query.toLowerCase().split(/\s+/).filter(Boolean);
}

function haystack(entry: Element) {
  return (entry.getAttribute('data-search') || entry.textContent || '').toLowerCase();
}

function applyRegion(region: HTMLElement) {
  const input = region.querySelector<HTMLInputElement>('[data-entry-search] input');
  const list = region.querySelector('[data-entry-list]');
  if (!input || !list) return;
  const words = wordsOf(input.value);
  const entries = [...list.querySelectorAll<HTMLElement>('[data-entry]')];
  for (const entry of entries) {
    const text = haystack(entry);
    entry.hidden = words.length > 0 && !words.every((word) => text.includes(word));
  }

  for (const group of list.querySelectorAll<HTMLElement>('[data-entry-group]')) {
    const shown = [...group.querySelectorAll<HTMLElement>('[data-entry]')].some((entry) => !entry.hidden);
    const details = group instanceof HTMLDetailsElement ? group : null;
    const count = group.querySelector<HTMLElement>('[data-entry-count]');
    if (words.length === 0) {
      group.hidden = false;
      if (details && remembered.has(details)) {
        details.open = remembered.get(details) ?? details.open;
        remembered.delete(details);
      }
      if (count) count.textContent = count.getAttribute('data-count-original') || count.textContent;
    } else {
      if (details && !remembered.has(details)) remembered.set(details, details.open);
      group.hidden = !shown;
      if (details && shown) details.open = true;
      if (count) {
        const n = [...group.querySelectorAll<HTMLElement>('[data-entry]')].filter((entry) => !entry.hidden).length;
        count.textContent = n === 1 ? '1 demo' : `${n} demos`;
      }
    }
  }

  const empty = region.querySelector<HTMLElement>('[data-entry-empty]');
  if (empty) empty.hidden = words.length === 0 || entries.some((entry) => !entry.hidden);
}

function bind(region: HTMLElement) {
  const form = region.querySelector('form[data-entry-search]');
  const input = region.querySelector<HTMLInputElement>('[data-entry-search] input');
  if (!form || !input) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    applyRegion(region);
  });
  input.addEventListener('input', () => {
    applyRegion(region);
    if (!region.hasAttribute('data-entry-url')) return;
    const url = new URL(location.href);
    if (input.value) url.searchParams.set('q', input.value);
    else url.searchParams.delete('q');
    history.replaceState(null, '', url);
  });
  if (region.hasAttribute('data-entry-url')) {
    const query = new URLSearchParams(location.search).get('q');
    if (query) {
      input.value = query;
      applyRegion(region);
    }
  }
}

document.querySelectorAll<HTMLElement>('[data-entry-region]').forEach(bind);

type WebMcp = {
  registerTool: (tool: {
    name: string;
    description: string;
    inputSchema: Record<string, unknown>;
    execute: (args: { query?: string }) => string;
  }) => void;
};

const modelContext = (document as Document & { modelContext?: WebMcp }).modelContext;
if (modelContext) {
  modelContext.registerTool({
    name: 'filter_entries',
    description:
      'Filter a running list on this page by words in the titles and descriptions. Pass an empty query to show every entry.',
    inputSchema: {
      type: 'object',
      properties: { query: { type: 'string' } },
      required: ['query'],
    },
    execute: ({ query }) => {
      const region = document.querySelector<HTMLElement>('[data-entry-region]');
      const input = region?.querySelector<HTMLInputElement>('[data-entry-search] input');
      if (!region || !input) return 'This page has no list filter.';
      input.value = String(query ?? '');
      input.dispatchEvent(new Event('input', { bubbles: true }));
      const shown = [...region.querySelectorAll<HTMLElement>('[data-entry]')].filter((entry) => !entry.hidden).length;
      return `Showing ${shown} entries.`;
    },
  });
}
