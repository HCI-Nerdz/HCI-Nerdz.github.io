---
title: "Why web apps need floating tool windows"
description: "Desktop tools like CAD and photo editors let you pull palettes and inspectors into their own small windows beside the canvas. Web apps cram every control back into the same browser tab, even though the browser already has APIs for small floating windows."
pubDate: 2026-08-19
draft: false
tags: ["spatial-ui", "web-platform", "working-memory", "wasm", "desktop", "multi-window"]
image: ../../assets/article-thumbs/when-the-browser-flattens-working-memory.svg
---

Logins pop up a window, finish, and signal back. OAuth flows depend on that pattern. Core product UI almost never does — not because popups cannot manipulate data or talk to the opener, but because we stopped building that way.

The platform allows it. Same-origin popups can reach `window.opener`. Cross-origin flows use `postMessage`. `BroadcastChannel` and `SharedWorker` decouple state without tying garbage collection together. Document Picture-in-Picture opens a DOM floating window with no URL bar. Chromeless `window.open` feature strings strip auxiliary chrome in Chromium PWAs.

We rarely use any of this for the work itself.

## The remote control on the desk

On a real desktop, you finish something in a satellite window and information returns to the calling context. You lock down what you were doing while exploring a connection inside a decided scope. The OS window frame is a mechanistic cue: *this palette belongs to that viewport*.

That is the remote-control metaphor. Functions **about** the model live beside the model — not stacked on top of it inside one flat plane.

SPAs solved a real problem: popup blockers, mobile tabs instead of floating windows, COOP severing `opener`, frameworks assuming one `document` root. But the trade was spatial ergonomics. Everything except the simplest modal lives in one 2D global mental context. Working memory carries relationships the chrome no longer shows.

CAD tools, NLEs, and photo editors solved spatial indexing decades ago. The web sacrificed it for sandboxing and single-frame parity.

## What we gave up

![Monolithic browser tab versus spatial layout with torn-off lite windows](/images/spatial-web-windows/monolith-vs-spatial.png)

WASM and WebGPU fixed compute. They did not fix layout of control. Developers hit the canvas sandbox trap: reimplement windowing inside WebGL because DOM felt too rigid — Dear ImGui, custom toolkits, modal stacks drawn in pixels.

The irony is the platform already has lite windows:

![Full browser chrome versus lite popup versus Document PiP](/images/spatial-web-windows/lite-window-chrome.png)

* **Document PiP** — arbitrary HTML, always-on-top of the parent document, no navigation chrome.
* **Chromeless popups** — auxiliary task windows without address fields when opened from an installed PWA.
* **Window Controls Overlay** — the app claims the surface to the OS edge; only native min/max/close remain.

The missing piece is **browser chrome policy**: the tab bar is coupled to the OS window stack, there is no parent-relative always-on-top, focus moving to a palette triggers background throttling, and responsive layouts look at pixel width instead of intent.

## Intent, not width

![Desktop intent keeps compact palette density at 300px versus viewport-width collapse](/images/spatial-web-windows/intent-routing.png)

Tear an exposure slider into a 250px utility window and a `@media (max-width: 768px)` layout will happily render a hamburger menu — on a 1440p monitor, with a fine pointer, while you are editing a photo.

The fix is explicit **display intent**: desktop mode keeps palettes as lite windows; mobile mode collapses them to sheets. Guard with `(pointer: fine)` and `(any-hover: hover)`, not viewport width alone. Phone routing can come later; the architectural split cannot.

## What developers need

For UI-heavy or WASM-powered web apps, the split looks like this:

* Run the engine in the viewport (or `OffscreenCanvas` in a worker).
* Render inspectors as DOM in lite windows — not inside the GPU pipeline.
* Coordinate with a `SharedWorker` hub so palettes are projections, not second apps.
* Negotiate intent before layout; never let a narrow palette window trigger mobile templates by accident.

Dev-Centr collects the architecture notes: [UI-heavy web applications — Spatial windows and lite palettes](https://docs.devcentr.org/dev-centr/latest/architecture/ui-heavy-web-apps.html#spatial-windows-and-lite-palettes).

Browser-level fixes — workspace grouping, parent-relative always-on-top, reduced throttling among workspace peers — live in [Desktop-Tooling/spatial-browser](https://github.com/Desktop-Tooling/spatial-browser).

## Tab click should feel like app switch

![Logical workspace decoupled from tab bar and OS window stack](/images/spatial-web-windows/tab-window-decoupling.png)

The browser can decouple the tab strip from the window view without spawning a new OS window per tab. Clicking tabs should feel like switching between apps in a suite — while auxiliary palettes stay grouped with their viewport on the taskbar.

That requires cooperation from the browser, not only from app code. Stock Chromium gets us partway; the fork tracks the rest.

## Where to go next

Separating palettes into lite windows gives controls their own frame again, instead of making working memory track them inside one flat tab.

- **Docs** — [Spatial web windows](https://hci-nerdz.github.io/docs/hci-nerdz/spatial-web-windows/)
- **Demo** — [Spatial web windows desk](/demos/spatial-web-windows/)
- **Sibling** — [Many small tools under one roof](/blog/scoped-ux-architecture/) (scoped tools can occupy separate OS windows)
