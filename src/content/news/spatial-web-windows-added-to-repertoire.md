---
title: "Spatial web windows: floating tool palettes for complex web apps"
description: "Using Document PiP, chromeless popups, and SharedWorker hubs to build multi-window web workspaces, with an essay, docs, demo, and Chromium fork."
pubDate: 2026-08-19
draft: false
tags: ["spatial-ui", "repertoire", "demos", "docs", "web-platform"]
image: ../../assets/article-thumbs/spatial-web-windows-added-to-repertoire.svg
---

We've published the essay, docs, and interactive demo for **spatial web windows**: letting complex web apps pop lightweight tool palettes out into separate OS windows wired to a shared viewport, rather than trapping every panel inside one browser tab or reimplementing a window manager in JavaScript.

The write-up covers the browser APIs that already make this possible (Document Picture-in-Picture, chromeless popups, and `SharedWorker` hubs), intent-based routing instead of brittle viewport-width breakpoints, and the remaining browser limitations we're tracking in a Chromium fork.

- **Essay:** [Why web apps need floating tool windows](/blog/when-the-browser-flattens-working-memory/)
- **Docs:** [Spatial web windows](https://hci-nerdz.github.io/docs/hci-nerdz/spatial-web-windows/)
- **Demo:** [Spatial web windows desk](/demos/spatial-web-windows/)
- **Developers:** [Dev-Centr — Spatial windows and lite palettes](https://docs.devcentr.org/dev-centr/latest/architecture/ui-heavy-web-apps.html#spatial-windows-and-lite-palettes)
- **Browser fork:** [Desktop-Tooling/spatial-browser](https://github.com/Desktop-Tooling/spatial-browser)
