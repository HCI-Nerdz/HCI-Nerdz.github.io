---
title: "URLs are brittle. Let's fix that"
description: "Renaming a page breaks links across READMEs, sidebars, and bookmarks because URLs mix up readable names with permanent IDs. Separating the two keeps links working."
pubDate: 2026-08-11
draft: false
tags: ["devx", "naming", "docs", "reference-integrity", "labels-versus-wires", "url"]
image: ../../assets/article-thumbs/broken-links-after-a-url-rename.svg
---

Move a docs page from `/docs/api` to `/docs/interfaces` and every README, sidebar menu, wiki entry, and bookmark that copied `/docs/api` stops working. The page is still there, and the new path makes more sense than the old one, yet renaming it leaves 404s scattered across other repos and sites.

That forces an annoying choice: either keep bad URLs around forever, maintain a growing pile of redirect rules by hand, or spend time grepping other repositories to update hardcoded links after every restructure.

<img class="concept-icon" src="/images/an-alternative-to-urls/icon.svg" width="168" height="128" alt="Stable page ID paired with a changeable URL path" />

## One string doing two jobs

URLs break on renames because a single path string is expected to serve two different roles:

1. **A readable label for people** — something you can glance at in a browser bar, type from memory, or paste into chat.
2. **A permanent lookup key for software** — the exact string every other page stores to point at your document.

People need names to change as projects grow and terminology settles. Software needs links to stay valid. When both roles share the same string, every improvement to the readable path breaks existing links.

## How code handles this better

Code ecosystems ran into this problem years ago and built tooling around it. Package registries track reverse dependencies so maintainers can see who depends on a library. Languages like Unison identify definitions by content hash rather than file path, so renaming a function updates its display name without breaking callers.

Documentation sites and the open web mostly skipped that step. Links still hardcode full paths verbatim, and page authors usually have no list of which external repos or docs depend on a given route.

## Separating the label from the link

A cleaner model splits the two jobs:

- **Link by stable identity.** Store a page ID or content hash (for example, `#e3b0c442`) as the underlying target of a link.
- **Keep the URL as a display label.** Resolve that stable ID to whatever readable path the page currently uses (`/docs/interfaces` today, `/docs/v2/interfaces` next year).
- **Track who links to what.** When a producer knows which downstream files reference a page, tooling can update displayed paths automatically instead of waiting for 404 reports.

With that split in place, renaming a page becomes a routine edit instead of a breaking change.

## Try it and read further

- Interactive demo: [URLs are brittle. Let's fix that](/demos/broken-links-after-a-url-rename/)
- Full technical design: [An alternative to URLs](/blog/an-alternative-to-urls/) · [Docs](https://hci-nerdz.github.io/docs/hci-nerdz/an-alternative-to-urls/)
- Filesystem exploration of the same idea: [connectome-fs](https://github.com/connectome-fs/connectome-fs)
