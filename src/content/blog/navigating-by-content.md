---
title: "Instruction flows: branching install guides in place"
description: "Install guides should not force readers to skim past three operating systems they are not using. Asking one choice at a time and expanding the matching steps in place lets the content act as the navigation."
pubDate: 2026-08-02
tags: ["progressive-disclosure", "documentation", "antora", "attention", "product-representation"]
image: ../../assets/article-thumbs/navigating-by-content.svg
---

Open a typical install guide on Windows and you spend half your time scrolling past Homebrew snippets, Linux tarball commands, and nested tabs for three package managers you do not use. The alternative is just as rough: the author splits Docker off into a separate tangent article and hopes you notice an "oh by the way" link near the top. Either way, the reader has to trace a branching decision tree by hand instead of letting the page follow their choices.

## Treating setup as an instruction flow

Complex setup works better as an **instruction flow**: a menu-driven path through decisions and steps, much like old CLI menu games that asked for one choice before revealing the next room.

1. Capture operational context the user already decided (OS, hosting model).
2. Show instructions for the current step only.
3. Offer orthogonal options with brief implications, linking to deeper comparisons when needed.
4. Insert the chosen subflow as a continuation directly underneath that step rather than sending the reader to a separate nav destination.

Put simply, *navigate by the content itself*.

## Why docs nav is usually fake hierarchy

Most documentation sites pair a flat left-hand tree with a long page that pretends to be linear. The real decision tree (Windows vs. Linux, global vs. Docker, npm vs. pnpm) stays trapped in the author’s head and in scattered conditionals, forcing readers to hold that tree in working memory. That is the same cognitive tax we push back on in GUIs: [attention is not inventory](/blog/attention-is-not-inventory/).

Instruction flows merge navigation and content for the part of a doc that behaves like a wizard. The rest of the article can stay normal prose, whether the flow covers the whole page or a single section.

## What good looks like

- **Inline buttons over walls of text:** `Which package manager? [npm][pnpm][yarn][bun]` fits on one line when the options are short.
- **In-place continuations:** choosing Docker expands Docker right under that list item instead of exiling it to a sibling article because the author got nervous about page length.
- **Rewind:** other options stay visible so people can try another path without starting over from the homepage.
- **Shareable state:** URL parameters encode the active path (`?os=linux&method=docker`) so Slack links carry the tailored guide.
- **Print and scrape fidelity:** an expand-all control (or hidden DOM skeleton) keeps the full graph available for printing, SEO, and AI without turning the default view into a firehose.

## Shipping inside standard Antora

Day one does not require rewriting your site generator. An [Asciidoctor block extension](https://github.com/antora-supplemental/asciidoc-interactive) can emit a self-contained flow (JSON graph plus a small client script) inside any normal page, and Antora’s supplemental UI can host shared CSS and JS later. A full-site mode that replaces the sidebar with a root flow can follow later rather than acting as a prerequisite.

That package already ships an MVP: `[instructionflow]` example blocks with JSON5 graphs, back / start-over / expand-for-print controls, and query-string path state. AsciiDoc-native list authoring and inline choice macros are the next authoring layer on top of the same runtime.

## Relation to other HCI Nerdz claims

| Pattern | Job |
| --- | --- |
| [Progressive disclosure](/blog/attention-is-not-inventory/) | Budget the first screen and deepen on demand |
| [Scoped UX architecture](/blog/scoped-ux-architecture/) | Keep each tool (here, each decision) focused instead of overloaded |
| [Processing maps](/blog/sequence-as-top-level-organization/) | Model ordered *runtime* steps, while instruction flows model an ordered *reading path* |

Instruction flows bring progressive disclosure to documentation jobs that are really decision trees.

## Try it

- [Interactive demo](/demos/instruction-flow/): continuation-insert install guide
- [Docs topic](https://hci-nerdz.github.io/docs/hci-nerdz/instruction-flows/): pattern and Antora wiring
- [Extension repo](https://github.com/antora-supplemental/asciidoc-interactive): `@antora-supplemental/instruction-flow`
