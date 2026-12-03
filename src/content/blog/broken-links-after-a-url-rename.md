---
title: "Broken links after a URL rename"
description: "Renaming a confusing docs path breaks every README, nav file, and citation that copied the old URL verbatim, turning a clean edit into an afternoon of link hunting."
pubDate: 2026-08-11
draft: false
tags: ["devx", "naming", "docs", "reference-integrity", "labels-versus-wires", "url"]
image: ../../assets/article-thumbs/broken-links-after-a-url-rename.svg
---

You clean up an awkward documentation URL so the path finally matches what the page covers. Five minutes later, **broken links** start turning up in every README, Antora nav file, blog citation, and CI config that hardcoded `https://…/old-path` as if it were a stable API.

The rename itself was usually the right call. You still lose an afternoon grepping through other repositories for strings you didn't realize depended on yours.

<img class="concept-icon" src="/images/an-alternative-to-urls/icon.svg" width="168" height="128" alt="Stable content core with a detachable name tag" />

## URLs are for people

URLs work best as readable addresses humans can share, scan, and remember. The trouble starts when they double as the *only* handle software systems have for finding a document.

Once another project's docs hardcode your URL path, renaming it breaks an implicit contract neither side explicitly signed up for. Package registries figured out a better model for code years ago with reverse-dependent graphs, so maintainers can see who relies on a package before changing it. Prose and documentation sites never got an equivalent standard, which leaves us finding broken consumers after the fact or asking an AI to *guess* which repositories might be referencing the old path.

## What a healthy workflow looks like

Imagine moving a guide or revising its human-facing slug without breaking anything that depended on *the content*. Any downstream reference that displays the old title or path updates cleanly because the producer knows who points to it, or better yet, because dependents bound to content identity instead of storing the display path in the first place.

That puts your time back on the actual documentation change instead of string archaeology across half your repos.

## Where to go next

- Why this happens, and what to do: [An alternative to URLs](/blog/an-alternative-to-urls/) · [docs](https://hci-nerdz.github.io/docs/hci-nerdz/an-alternative-to-urls/)
- Watch a rename snap (or not): [demo](/demos/broken-links-after-a-url-rename/)
- Longer game on the same mistake: [connectome-fs](https://github.com/connectome-fs/connectome-fs)
