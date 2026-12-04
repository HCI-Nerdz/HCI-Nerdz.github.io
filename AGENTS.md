# Agent notes — HCI-Nerdz.github.io

## House rules (do not fork here)

Editorial titles and channel voice live in **`dev-centr/agent-rules`**:

- `$AGENT_RULES_PATH/agents/editorial/titles.md` — cold-reader gate
- Skills `writing-news` / `writing-blog`
- Org overlay: `HCI-Nerdz/agent-rules` (pointer only)

`STYLE.adoc` in this repo is a **human-facing pointer**, not agent doctrine.
Workstation facts: `$CODE_ROOT/machine.md` + `$CODE_ROOT/harness.md` — never commit; never invent a per-repo copy.

Philosophy: https://ryanjohnson.dev/blog/posts/titles-as-orientation/ · unpublished notes in `changelog-details/history/2026-08-03-titles-as-orientation.md` · https://ryanjohnson.dev/blog/posts/blog-as-inner-thought/

## Content map

- News: `src/content/news/` · RSS `/news/rss.xml` — outward / shared record
- Blog: `src/content/blog/` · RSS `/blog/rss.xml` — inward / essays
- Demo pages open with a **Prologue** in the site column, then the live surface. The prologue is one blended opening: the situation the reader already walked in with, and what this page is. A labeled Essay link stays in that prologue. Detail: `dev-centr/agent-rules` `general/story-and-explanation.md`.
- The demo theme and the DEMO band live in `src/styles/demo-theme.css`. Apply that file. The band keeps 50px from its top boundary to the live surface. The DEMO label sits inside that 50px and is not added again. Below the surface, the band keeps 50px outside the window frame. Do not paste it into a skill. Marketing pages stay on the warm paper tokens in `global.css`. A standalone demo adds `class="demo-theme"` on `html` and wraps only the live surface in `.demo-band` (with `.demo-band-top` reading `Demo` and `.demo-band-bottom`). The product window stays inside the band, in the product palette. The demo band (`.demo-band`) is only the live surface on this page. A list of links to a demo that lives as its own site is an Index (`.demo-index`): column, neutral, label “Index”. Each of those links is a neutral button (`.site-demo`) with the link-out mark inside, after the label. A same-site tool window still asks for a popup first. A content link to a site we do not control stays an underlined link with that same mark (`.link-out`). Owned hosts: this site, `devcentr.org`, `opensh.org`.
- Demos: `/demos/` via `src/lib/demos.ts` (in-site under `/demos/<slug>/`). Categories are **industry-familiar UI domains** (navigation, windowing, settings, …) — not the pattern names. Each demo requires `releasedAt` + `modifiedAt` (ISO `YYYY-MM-DD`). Index: accordion per domain (closed by default; hash deep-links open a panel); Sort by Release Date | Updated (`localStorage` `hci-demos-date-mode`). Cards use resting-lanczos WebP tiers (`public/demo-shots/`, `pnpm shots`). Context Edge is a **family** (Map / Modal / Path shots) — do not thumb only the desk or hub href. CSS `VizCard` is the fallback when tiers are missing.
- Docs hub: `https://hci-nerdz.github.io/docs/`
- Deploy: Astro 5 → `dist/` via GitHub Pages Actions

## Patterns

- Scoped UX architecture: many small tools under one roof; feedforward is interaction-layer, not a synonym
- Literature for Scoped UX: `HCI-Nerdz/docs` `literature/scoped-ux-architecture/` (Gemini export + PDF); catalog `https://hci-nerdz.github.io/docs/hci-nerdz/literature/`
- Decision Flow (earlier name: instruction flows): essay `/blog/decisions-in-4d/` (title *Time as a layout axis in decision flows*) for the time dimension; essay `/blog/navigating-by-content/` (title *Instruction flows: branching install guides in place*); demo `/demos/instruction-flow/`; Antora package `@antora-supplemental/instruction-flow` (`asciidoc-interactive`); literature `HCI-Nerdz/docs` `literature/instruction-flows/` — not the URL-identity symptom demo `/demos/broken-links-after-a-url-rename/`
- Pass-through extensions: demo `/demos/pass-through-extensions/`; Windows helper `HCI-Nerdz/pass-through-extensions`
- Open-with interrupt: essay `/blog/choosing-a-file-handler-without-the-context-menu/` (301 from `/blog/when-double-click-skips-the-choice/`); docs `open-with-interrupt` (implementation recipes)
- Visitor-first repo homepage: essay `/blog/when-the-file-tree-owns-the-first-viewport/` (title *A visitor-first GitHub repository homepage*); docs `visitor-first-repo-homepage`; upstream https://github.com/orgs/community/discussions/204347
- Context-bound settings: essay `/blog/making-settings-follow-the-activity/`; docs `context-bound-settings`; demo `/demos/context-bound-settings/`
- Config field vocabulary: essay `/blog/config-ui-as-the-field-vocabulary/` (title *Showing every valid key in a config UI*; companion to UniConfig Config Panel)
- Context Edge: essay `/blog/ecosystem-nav-at-the-screen-edge/`; docs `context-edge`; demo `/demos/context-edge/`; MVP `https://hci-nerdz.github.io/context-edge/`
- An alternative to URLs (internal nickname: Labels versus wires): symptom essay `/blog/broken-links-after-a-url-rename/` + demo `/demos/broken-links-after-a-url-rename/`; diagnosis essay `/blog/an-alternative-to-urls/`; docs `an-alternative-to-urls`; Mermaid via `MermaidBoot`. Pair symptom ↔ diagnosis when useful — titles: concrete/enthymeme per house `titles.md`. **Systems umbrella:** Internet Reliability @ DevCentr (not this site). Do not conflate with the instruction-flows essay `/blog/navigating-by-content/` (*Instruction flows: branching install guides in place*).
- Spatial web windows: essay `/blog/when-the-browser-flattens-working-memory/` (title *Why web apps need floating tool windows*); docs `spatial-web-windows`; demo `/demos/spatial-web-windows/`; fork `Desktop-Tooling/spatial-browser`
- Grounded tokens: essay `/blog/making-model-assumptions-transparent/` (legacy slug redirects); docs `grounded-tokens`; demo `/demos/grounded-tokens/`; literature `HCI-Nerdz/docs` `literature/grounded-tokens/`
- Homepage domains map orients HCI lanes (including naming & reference); keep out of the hero
