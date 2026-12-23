export type DemoViz =
  | 'pipeline'
  | 'audio'
  | 'scoped'
  | 'peel'
  | 'flow'
  | 'rails'
  | 'settings'
  | 'piles'
  | 'spatial';

/** Sort / display mode for the demos index timeline. */
export type DemoDateMode = 'released' | 'modified';

export interface DemoShot {
  /** Filename stem for resting-lanczos tiers (`{id}-400.webp`). */
  id: string;
  label: string;
  href: string;
}

export interface Demo {
  id: string;
  title: string;
  summary: string;
  href: string;
  viz: DemoViz;
  /**
   * When this demo first shipped / entered the catalog (ISO date `YYYY-MM-DD`).
   * Required for new catalog entries.
   */
  releasedAt: string;
  /**
   * Last substantive demo update (ISO date `YYYY-MM-DD`) — page chrome, shots,
   * or catalog wiring; not essay retitles alone.
   * Required for new catalog entries.
   */
  modifiedAt: string;
  /**
   * Capture targets for the catalog card.
   * One shot = screenshot of that surface. Several = a family (Context Edge variants),
   * not one thumb of the family landing page.
   */
  shots?: DemoShot[];
  /** Optional essay or docs deep-links */
  related?: { label: string; href: string }[];
}

export interface DemoCategory {
  id: string;
  title: string;
  description: string;
  demos: Demo[];
}

/** Demo plus the category it lives under (for catalog helpers). */
export interface CatalogDemo extends Demo {
  categoryId: string;
  categoryTitle: string;
}

/**
 * Industry-familiar UI domains for the demos catalog.
 * Categories are broad topics people already recognize — not the pattern names themselves.
 * Empty categories are intentional roadmap slots.
 */
export const demoCategories: DemoCategory[] = [
  {
    id: "navigation",
    title: "Navigation",
    description: "Getting around products and docs — edge maps, layered routes, and step-by-step paths that deepen on demand.",
    demos: [
      {
        id: "context-edge",
        title: "Context Edge",
        summary: "When suite headers stuff every product into one tab strip, you lose which world you are in. Context Edge puts that travel on thin edge rails instead — hover to expand, click for a wireframe map. Desk mock on this site; Map, Modal, and Path demos in the family below.",
        viz: "rails",
        href: "https://hci-nerdz.github.io/context-edge/",
        releasedAt: "2026-08-10",
        modifiedAt: "2026-09-05",
        shots: [
          {
            id: "edge-bar-map",
            label: "Map Edge",
            href: "https://hci-nerdz.github.io/context-edge/demos/vanilla-mature/",
          },
          {
            id: "edge-bar-modal",
            label: "Modal Edge",
            href: "https://hci-nerdz.github.io/context-edge/demos/modal-edge/",
          },
          {
            id: "edge-bar-path",
            label: "Breadcrumb Edge",
            href: "https://hci-nerdz.github.io/context-edge/demos/breadcrumb-edge/",
          },
        ],
        related: [
          {
            label: "Essay",
            href: "/blog/ecosystem-nav-at-the-screen-edge/",
          },
          {
            label: "Docs",
            href: "https://hci-nerdz.github.io/docs/hci-nerdz/context-edge/",
          },
          {
            label: "Desk mock",
            href: "/demos/context-edge/",
          },
          {
            label: "Repo",
            href: "https://github.com/HCI-Nerdz/context-edge",
          },
        ],
      },
      {
        id: "virtual-pages",
        title: "Virtual pages",
        summary: "Decision backbone for deep subtrees: parent steps as edge layers or a top-bar preview stack. Soft SPA routes and hard document loads share one chrome — mega-directory content without mega-page scanning.",
        viz: "rails",
        href: "https://hci-nerdz.github.io/virtual-pages/",
        releasedAt: "2026-08-30",
        modifiedAt: "2026-08-30",
        shots: [
          {
            id: "virtual-pages",
            label: "Virtual pages desk",
            href: "https://hci-nerdz.github.io/virtual-pages/",
          },
        ],
        related: [
          {
            label: "Edge layers",
            href: "https://hci-nerdz.github.io/virtual-pages/edge/",
          },
          {
            label: "Preview stack",
            href: "https://hci-nerdz.github.io/virtual-pages/preview/",
          },
          {
            label: "Flat contrast",
            href: "https://hci-nerdz.github.io/virtual-pages/contrast/",
          },
          {
            label: "Browser notes",
            href: "https://github.com/HCI-Nerdz/virtual-pages/blob/main/docs/browser-vpages.adoc",
          },
          {
            label: "Repo",
            href: "https://github.com/HCI-Nerdz/virtual-pages",
          },
        ],
      },
      {
        id: "instruction-flow",
        title: "Decision Flow",
        summary: "The next question is added under the one you just answered. Earlier answers stay on the page, and a different choice replaces the tail.",
        viz: "flow",
        href: "/demos/instruction-flow/",
        releasedAt: "2026-08-02",
        modifiedAt: "2026-12-02",
        shots: [
          {
            id: "instruction-flow",
            label: "Decision Flow",
            href: "/demos/instruction-flow/",
          },
        ],
        related: [
          {
            label: "Essay",
            href: "/blog/navigating-by-content/",
          },
          {
            label: "Docs",
            href: "https://hci-nerdz.github.io/docs/hci-nerdz/instruction-flows/",
          },
          {
            label: "Antora extension",
            href: "https://github.com/antora-supplemental/asciidoc-interactive",
          },
        ],
      },
    ],
  },
  {
    id: "windowing-spatial",
    title: "Windowing & spatial UI",
    description: "Multi-window and desk layouts — lite palettes, torn-off tools, and session surfaces that stay spatially separate.",
    demos: [
      {
        id: "coupled-companion-windows",
        title: "Coupled companion windows",
        summary: "Piped side-window follow-up decisions that slide out from behind the parent without blocking parent controls, plus warm-cached detachable panels.",
        viz: "spatial",
        href: "/demos/coupled-companion-windows/",
        releasedAt: "2026-12-23",
        modifiedAt: "2026-12-23",
        related: [
          {
            label: "DUI windowing",
            href: "https://github.com/dlang-supplemental/dui",
          },
        ],
      },
      {
        id: "spatial-web-windows",
        title: "Spatial web windows desk",
        summary: "Photo-grade desk with torn-off histogram (Document PiP) and curves remote (chromeless popup). Toggle monolith vs spatial vs mobile intent.",
        viz: "spatial",
        href: "/demos/spatial-web-windows/",
        releasedAt: "2026-08-28",
        modifiedAt: "2026-08-28",
        shots: [
          {
            id: "spatial-web-windows",
            label: "Spatial web windows desk",
            href: "/demos/spatial-web-windows/",
          },
        ],
        related: [
          {
            label: "Essay",
            href: "/blog/when-the-browser-flattens-working-memory/",
          },
          {
            label: "Docs",
            href: "https://hci-nerdz.github.io/docs/hci-nerdz/spatial-web-windows/",
          },
          {
            label: "Dev-Centr",
            href: "https://docs.devcentr.org/dev-centr/latest/architecture/ui-heavy-web-apps.html#spatial-windows-and-lite-palettes",
          },
          {
            label: "Browser fork",
            href: "https://github.com/Desktop-Tooling/spatial-browser",
          },
        ],
      },
      {
        id: "agent-canvas",
        title: "Agent Canvas",
        summary: "Agent chats as movable preview cards on a desk. Status lamps, archive bin, floating chat panels, and file-to-chat links.",
        viz: "spatial",
        href: "/agent-canvas/",
        releasedAt: "2026-10-09",
        modifiedAt: "2026-10-09",
        related: [
          {
            label: "Docs",
            href: "https://hci-nerdz.github.io/docs/hci-nerdz/agent-canvas/",
          },
          {
            label: "Repo",
            href: "https://github.com/HCI-Nerdz/conversation-canvas",
          },
        ],
      },
      {
        id: "shell-context-demo",
        title: "Open Terminal layout desk",
        summary: "Facsimile desk for how terminals fit real work: prompt context while you type, tabs in one window, a calling window that indexes separate sessions, a project manager next to a DevCentr grid, contained tiling zones you can spawn and delete, and session re-association. Desk mocks only — native windowing stays in open-terminal.",
        viz: "spatial",
        href: "https://hci-nerdz.github.io/shell-context-demo/",
        releasedAt: "2026-08-28",
        modifiedAt: "2026-08-28",
        shots: [
          {
            id: "shell-context-demo",
            label: "Open Terminal layout desk",
            href: "https://hci-nerdz.github.io/shell-context-demo/",
          },
        ],
        related: [
          {
            label: "Desk page",
            href: "/demos/shell-context/",
          },
          {
            label: "Zones",
            href: "https://hci-nerdz.github.io/shell-context-demo/#/zones",
          },
          {
            label: "Manager",
            href: "https://hci-nerdz.github.io/shell-context-demo/#/manager",
          },
          {
            label: "FreeCLI host",
            href: "https://freecli.org/docs/shell-architecture/open-terminal-host.html",
          },
          {
            label: "Repo",
            href: "https://github.com/HCI-Nerdz/shell-context-demo",
          },
        ],
      },
    ],
  },
  {
    id: "settings-context",
    title: "Settings & context",
    description: "Configuration beside the work — bound settings panes and scoped tools under one shell instead of a junk drawer.",
    demos: [
      {
        id: "context-bound-settings",
        title: "Context-bound settings desk",
        summary: "Activity UI publishes context; a dependent settings pane matches applicability and shows only bound controls. Toggle the across-town catalog to feel the storage room return.",
        viz: "settings",
        href: "/demos/context-bound-settings/",
        releasedAt: "2026-08-10",
        modifiedAt: "2026-08-10",
        shots: [
          {
            id: "context-bound-settings",
            label: "Context-bound settings",
            href: "/demos/context-bound-settings/",
          },
        ],
        related: [
          {
            label: "Essay",
            href: "/blog/making-settings-follow-the-activity/",
          },
          {
            label: "Docs",
            href: "https://hci-nerdz.github.io/docs/hci-nerdz/context-bound-settings/",
          },
        ],
      },
      {
        id: "scoped-ux-desk",
        title: "Scoped UX desk",
        summary: "Three narrow tools (Projects, Environment, Remote) with feedforward previews. Toggle mega-tool mode to feel the junk drawer return.",
        viz: "scoped",
        href: "/demos/scoped-ux/",
        releasedAt: "2026-08-01",
        modifiedAt: "2026-08-18",
        shots: [
          {
            id: "scoped-ux-desk",
            label: "Scoped UX desk",
            href: "/demos/scoped-ux/",
          },
        ],
        related: [
          {
            label: "Essay",
            href: "/blog/scoped-ux-architecture/",
          },
          {
            label: "Docs",
            href: "https://hci-nerdz.github.io/docs/hci-nerdz/scoped-ux-architecture/",
          },
        ],
      },
    ],
  },
  {
    id: "search-filters",
    title: "Search & filters",
    description: "Discoverable filter surfaces instead of power-user syntax as the only door.",
    demos: [
      {
        id: "audio-lexicon",
        title: "Audio lexicon",
        summary: "Pro-audio filter literacy: term tree, history, visualization, and A/B audition — then EqualizerAPO / OBS export when a term maps.",
        viz: "audio",
        href: "https://hci-nerdz.github.io/audio-lexicon/",
        releasedAt: "2026-08-08",
        modifiedAt: "2026-08-08",
        shots: [
          {
            id: "audio-lexicon",
            label: "Audio lexicon",
            href: "https://hci-nerdz.github.io/audio-lexicon/",
          },
        ],
        related: [
          {
            label: "Open lexicon",
            href: "https://hci-nerdz.github.io/audio-lexicon/",
          },
          {
            label: "Repo",
            href: "https://github.com/HCI-Nerdz/audio-lexicon",
          },
        ],
      },
    ],
  },
  {
    id: "information-architecture",
    title: "Information architecture",
    description: "How content is labeled, typed, and composed — identity vs pretty paths, peelable types, and sequence maps.",
    demos: [
      {
        id: "an-alternative-to-urls",
        title: "An alternative to URLs",
        summary: "Interactive four-layer workbench: rename a path, edit document bytes, sweep tracked repos via CONSUMERS.md, and toggle 301 redirects for external links.",
        viz: "rails",
        href: "/demos/an-alternative-to-urls/",
        releasedAt: "2026-08-11",
        modifiedAt: "2026-12-08",
        shots: [
          {
            id: "an-alternative-to-urls",
            label: "An alternative to URLs",
            href: "/demos/an-alternative-to-urls/",
          },
        ],
        related: [
          {
            label: "Technical essay",
            href: "/blog/an-alternative-to-urls/",
          },
          {
            label: "Why URLs break",
            href: "/blog/broken-links-after-a-url-rename/",
          },
          {
            label: "Docs",
            href: "https://hci-nerdz.github.io/docs/hci-nerdz/an-alternative-to-urls/",
          },
        ],
      },
      {
        id: "pass-through-extensions",
        title: "Pass-through peel",
        summary: "Meta-suffixes like .example and .template are badges on a real type. Peel them and resolve open/icon from the stem — the way Explorer should.",
        viz: "peel",
        href: "/demos/pass-through-extensions/",
        releasedAt: "2026-08-02",
        modifiedAt: "2026-08-03",
        shots: [
          {
            id: "pass-through-extensions",
            label: "Pass-through peel",
            href: "/demos/pass-through-extensions/",
          },
        ],
        related: [
          {
            label: "Essay",
            href: "/blog/when-example-files-lose-their-type/",
          },
          {
            label: "Docs",
            href: "https://hci-nerdz.github.io/docs/hci-nerdz/pass-through-extensions/",
          },
          {
            label: "Windows helper",
            href: "https://github.com/HCI-Nerdz/pass-through-extensions",
          },
        ],
      },
      {
        id: "pipeline-composer",
        title: "Pipeline composer",
        summary: "Typed processing map for edge/request paths. Insert-between sockets, nested composites, and replay that surfaces apex/www redirect loops.",
        viz: "pipeline",
        href: "https://hci-nerdz.github.io/pipeline-composer/",
        releasedAt: "2026-08-01",
        modifiedAt: "2026-08-01",
        shots: [
          {
            id: "pipeline-composer",
            label: "Pipeline composer",
            href: "https://hci-nerdz.github.io/pipeline-composer/",
          },
        ],
        related: [
          {
            label: "Essay",
            href: "/blog/sequence-as-top-level-organization/",
          },
          {
            label: "Strategy",
            href: "/blog/share-the-ir-not-the-pixels/",
          },
          {
            label: "Contexts",
            href: "/blog/fundamental-contexts-for-portable-ui/",
          },
          {
            label: "Docs",
            href: "https://hci-nerdz.github.io/docs/hci-nerdz/processing-maps/",
          },
          {
            label: "Repo",
            href: "https://github.com/HCI-Nerdz/pipeline-composer",
          },
        ],
      },
    ],
  },
  {
    id: "inbox-attention",
    title: "Inbox & attention",
    description: "Glanceable canvases and task grids that respect cognitive budget — piles, trays, and agent work as a desk.",
    demos: [
      {
        id: "piles",
        title: "Piles",
        summary: "Canvas email with sentiment signals — pile previews on a desk-like surface, urgency glow, vertical tab tray, grid mode.",
        viz: "piles",
        href: "https://hci-nerdz.github.io/piles/",
        releasedAt: "2026-08-28",
        modifiedAt: "2026-08-28",
        shots: [
          {
            id: "piles",
            label: "Landing canvas",
            href: "https://hci-nerdz.github.io/piles/",
          },
          {
            id: "piles-gmail",
            label: "Gmail chrome",
            href: "https://hci-nerdz.github.io/piles/gmail-chrome/",
          },
          {
            id: "piles-components",
            label: "Components",
            href: "https://hci-nerdz.github.io/piles/components/",
          },
        ],
        related: [
          {
            label: "Essay",
            href: "/blog/attention-is-not-inventory/",
          },
          {
            label: "Docs",
            href: "https://hci-nerdz.github.io/docs/hci-nerdz/piles/",
          },
          {
            label: "Repo",
            href: "https://github.com/HCI-Nerdz/piles",
          },
          {
            label: "Desktop app",
            href: "https://github.com/Desktop-Tooling/piles",
          },
        ],
      },
      {
        id: "actor-model-agentic-ui",
        title: "Actor-model agentic UI",
        summary: "Linear coordinator chat, parallel task grid, and spawn tree over one node graph — cadence separation: discussion in the main thread, workers as tiles you fork for full transcript; temporal scrubber spans all modes.",
        viz: "piles",
        href: "/demos/actor-model-agentic-ui/",
        releasedAt: "2026-08-28",
        modifiedAt: "2026-09-10",
        shots: [
          {
            id: "actor-model-agentic-ui",
            label: "Actor-model agentic UI desk",
            href: "/demos/actor-model-agentic-ui/",
          },
        ],
        related: [
          {
            label: "Essay",
            href: "/blog/persisting-agent-work-as-a-node-graph/",
          },
          {
            label: "Docs",
            href: "https://hci-nerdz.github.io/docs/hci-nerdz/actor-model-agentic-ui/",
          },
          {
            label: "DevCentr harness",
            href: "https://docs.devcentr.org/agent-rules/actor-model-agentic-ui.html",
          },
          {
            label: "plan-stack",
            href: "https://hci-nerdz.github.io/plan-stack/",
          },
        ],
      },
      {
        id: "plan-stack",
        title: "plan-stack",
        summary: "Speculative agentic wait queue — ETA-sized phase stacks, harness session columns, and live recalc/insert when estimates break. Sibling to actor-model cadence modes; product daemon in DevCentr.",
        viz: "flow",
        href: "https://hci-nerdz.github.io/plan-stack/",
        releasedAt: "2026-09-10",
        modifiedAt: "2026-09-10",
        shots: [
          {
            id: "plan-stack-session",
            label: "Session stack",
            href: "https://hci-nerdz.github.io/plan-stack/session/",
          },
          {
            id: "plan-stack-columns",
            label: "Harness columns",
            href: "https://hci-nerdz.github.io/plan-stack/columns/",
          },
          {
            id: "plan-stack-recalc",
            label: "Recalc & insert",
            href: "https://hci-nerdz.github.io/plan-stack/recalc/",
          },
        ],
        related: [
          {
            label: "Desk card",
            href: "/demos/plan-stack/",
          },
          {
            label: "Actor-model desk",
            href: "/demos/actor-model-agentic-ui/",
          },
          {
            label: "DevCentr product",
            href: "https://github.com/dev-centr/plan-stack",
          },
          {
            label: "wait-hub",
            href: "https://github.com/dev-centr/wait-hub",
          },
          {
            label: "Repo",
            href: "https://github.com/HCI-Nerdz/plan-stack",
          },
        ],
      },
    ],
  },
  {
    id: "feedback-trust",
    title: "Feedback & trust",
    description: "Signals that say what they mean — provenance marks, severity that looks like severity, help that is not failure.",
    demos: [
      {
        id: "grounded-tokens",
        title: "Detecting AI lies",
        summary: "Highlight heuristic guesses versus researched facts in AI assistant output — dashed for assumptions, solid for verified. Replay the fork-name case study.",
        viz: "flow",
        href: "/demos/grounded-tokens/",
        releasedAt: "2026-08-28",
        modifiedAt: "2026-08-30",
        shots: [
          {
            id: "grounded-tokens",
            label: "Detecting AI lies replay",
            href: "/demos/grounded-tokens/",
          },
        ],
        related: [
          {
            label: "Essay",
            href: "/blog/making-model-assumptions-transparent/",
          },
          {
            label: "Docs",
            href: "https://hci-nerdz.github.io/docs/hci-nerdz/grounded-tokens/",
          },
          {
            label: "Literature",
            href: "https://github.com/HCI-Nerdz/docs/blob/main/literature/grounded-tokens/cursor-seed-2026-08-28.md",
          },
        ],
      },
      {
        id: "loading-placeholders",
        title: "Content-slot loading placeholders",
        summary: "Static headings, tabs, filter chips, metric labels, and table headers render immediately from cached HTML while monochromatic, surface-relative light-sheen shapes fill only the dynamic database or microservice slots inside them.",
        viz: "flow",
        href: "https://jobtangent.com/demo/skeletons",
        releasedAt: "2026-12-09",
        modifiedAt: "2026-12-09",
        related: [
          {
            label: "Docs",
            href: "https://hci-nerdz.github.io/docs/hci-nerdz/loading-placeholders/",
          },
          {
            label: "Overview preview",
            href: "https://jobtangent.com/demo/skeletons/overview",
          },
          {
            label: "Spreadsheet preview",
            href: "https://jobtangent.com/demo/skeletons/applications",
          },
        ],
      },
    ],
  },
  {
    id: "theming-visual-contracts",
    title: "Theming & visual contracts",
    description: "Previews, diagrams, and chrome that inherit the host theme — immersion as a contract, not a preference.",
    demos: [
      {
        id: "theme-engine",
        title: "Theme engine",
        summary: "A theme starts from the colors you pick — a tint, an accent, or a few hues — and the rest of the palette follows. Any one derived color can still be changed. Light and dark are separate choices.",
        viz: "settings",
        href: "https://hci-nerdz.github.io/theme-engine/",
        releasedAt: "2026-12-04",
        modifiedAt: "2026-12-04",
        related: [
          {
            label: "Repo",
            href: "https://github.com/HCI-Nerdz/theme-engine",
          },
        ],
      },
      {
        id: "css-styles-chain",
        title: "CSS styles chain",
        summary: "Opens a DevTools window on a real sample page. Each property is a chain of the rules that tried to set it. A second window is that page alone, for Chrome’s Styles pane. An in-page layout keeps the earlier fixed example.",
        viz: "settings",
        href: "/demos/css-styles-chain/",
        releasedAt: "2026-10-27",
        modifiedAt: "2026-10-27",
        related: [
          {
            label: "Repo",
            href: "https://github.com/HCI-Nerdz/HCI-Nerdz.github.io",
          },
        ],
      },
    ],
  },
  {
    id: "selection-dialogs",
    title: "Selection & dialogs",
    description: "Unified pickers and open/save flows — files and folders in one place when the job is “open something.”",
    demos: [],
  },
];

export function demoCount(categories: DemoCategory[] = demoCategories): number {
  return categories.reduce((n, c) => n + c.demos.length, 0);
}

export function allDemos(categories: DemoCategory[] = demoCategories): Demo[] {
  return categories.flatMap((c) => c.demos);
}

export function catalogDemos(categories: DemoCategory[] = demoCategories): CatalogDemo[] {
  return categories.flatMap((c) =>
    c.demos.map((d) => ({
      ...d,
      categoryId: c.id,
      categoryTitle: c.title,
    })),
  );
}

export function demoDate(demo: Pick<Demo, 'releasedAt' | 'modifiedAt'>, mode: DemoDateMode): string {
  return mode === 'released' ? demo.releasedAt : demo.modifiedAt;
}

export function sortDemosByDate<T extends Demo>(demos: T[], mode: DemoDateMode): T[] {
  return [...demos].sort((a, b) => {
    const byDate = demoDate(b, mode).localeCompare(demoDate(a, mode));
    if (byDate !== 0) return byDate;
    return a.title.localeCompare(b.title);
  });
}

export function demosSortedByDate(
  mode: DemoDateMode,
  categories: DemoCategory[] = demoCategories,
): CatalogDemo[] {
  return sortDemosByDate(catalogDemos(categories), mode);
}

/** Categories with demos sorted by mode; categories ordered by newest demo (empties last). */
export function categoriesForIndex(
  mode: DemoDateMode,
  categories: DemoCategory[] = demoCategories,
): DemoCategory[] {
  return categories
    .map((c) => ({
      ...c,
      demos: sortDemosByDate(c.demos, mode),
    }))
    .sort((a, b) => {
      const aEmpty = a.demos.length === 0;
      const bEmpty = b.demos.length === 0;
      if (aEmpty !== bEmpty) return aEmpty ? 1 : -1;
      const aMax = a.demos[0] ? demoDate(a.demos[0], mode) : '';
      const bMax = b.demos[0] ? demoDate(b.demos[0], mode) : '';
      if (bMax !== aMax) return bMax.localeCompare(aMax);
      return a.title.localeCompare(b.title);
    });
}

export function emptyCategories(categories: DemoCategory[] = demoCategories): DemoCategory[] {
  return categories.filter((c) => c.demos.length === 0);
}

export function formatDemoDate(isoDate: string): string {
  const d = new Date(`${isoDate}T12:00:00Z`);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function dateModeLabel(mode: DemoDateMode): string {
  return mode === 'released' ? 'Release Date' : 'Updated';
}

export function demoCountLabel(n: number): string {
  if (n === 0) return 'no demos yet';
  return n === 1 ? '1 demo' : `${n} demos`;
}
