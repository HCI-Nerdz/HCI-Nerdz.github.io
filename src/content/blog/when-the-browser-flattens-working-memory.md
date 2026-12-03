---
title: "Why web apps need floating tool windows"
description: "Desktop CAD and photo editors let you tear palettes and inspectors into floating windows beside the canvas. Web apps still cram every control into one tab, even though browsers already ship APIs for floating tool windows."
pubDate: 2026-08-19
draft: false
tags: ["spatial-ui", "web-platform", "working-memory", "wasm", "desktop", "multi-window"]
image: ../../assets/article-thumbs/when-the-browser-flattens-working-memory.svg
---

When an OAuth login needs your attention, it pops up a small window, finishes the handshake, and hands the result back to the tab that opened it. Core product UI on the web almost never works that way. That has little to do with technical limits and everything to do with habit: we stopped building multi-window web interfaces.

The browser already gives us the pieces. Same-origin popups can talk directly to `window.opener`, cross-origin flows can pass messages with `postMessage`, and `BroadcastChannel` or a `SharedWorker` can share state cleanly without tying window lifetimes together. Document Picture-in-Picture opens a floating DOM window with no URL bar, and installed Chromium PWAs can open chromeless `window.open` popups stripped of navigation clutter. Despite all of that, almost no web app uses floating windows for the actual work.

## The remote control on the desk

In desktop software, popping open a satellite window lets you keep your main canvas undisturbed while you inspect properties or adjust parameters in a dedicated frame. The OS window border does real cognitive work: it marks that *this palette belongs to that viewport*. Controls **about** the document sit beside the document, acting like a remote control on the desk rather than covering the thing you are editing.

Single-page apps had solid reasons to stay inside one tab. Popup blockers broke naive `window.open` flows, mobile browsers forced everything into tabs, COOP headers severed `window.opener`, and frontend frameworks assumed a single `document` root. The trade-off was spatial ergonomics. When every inspector, layer stack, and settings panel lives inside one flat rectangle, your working memory has to track relationships that separate window frames used to show for free. CAD tools, video editors, and photo suites solved that spatial layout problem decades ago; the web gave it up for sandboxing and single-frame parity.

## What we gave up

![Monolithic browser tab versus spatial layout with torn-off lite windows](/images/spatial-web-windows/monolith-vs-spatial.png)

WASM and WebGPU brought native-speed compute to the browser, yet control layout stayed boxed into a single viewport. Teams routinely fall into the canvas sandbox trap: rebuilding window managers inside WebGL with Dear ImGui, custom toolkits, and pixel-drawn modal stacks because the DOM feels stuck inside one flat tab.

Meanwhile, the platform already has lite window primitives:

![Full browser chrome versus lite popup versus Document PiP](/images/spatial-web-windows/lite-window-chrome.png)

* **Document PiP:** arbitrary HTML that stays always-on-top of the parent document with no navigation chrome.
* **Chromeless popups:** auxiliary task windows without an address bar when launched from an installed PWA.
* **Window Controls Overlay:** lets an installed app claim the surface up to the OS edge, leaving only native minimize, maximize, and close buttons.

What is still missing is **browser chrome policy**. Right now the tab bar is tightly coupled to the OS window stack, there is no parent-relative always-on-top, clicking a palette can trigger background throttling on the main canvas, and CSS responsive rules still inspect pixel width instead of display intent.

## Display intent over viewport width

![Desktop intent keeps compact palette density at 300px versus viewport-width collapse](/images/spatial-web-windows/intent-routing.png)

Pull an exposure slider into a 250px utility window and a `@media (max-width: 768px)` stylesheet will happily turn it into a hamburger menu on a 1440p monitor while you are editing a photo with a mouse.

The fix is explicit **display intent**: desktop mode keeps palettes as compact lite windows, while mobile mode collapses them into sheets. Guard layout switches with `(pointer: fine)` and `(any-hover: hover)` instead of relying on viewport width alone. You can always refine phone routing later, as long as the architectural split between desktop and mobile intent is in place from the start.

## What developers need

For UI-heavy or WASM-powered web apps, a clean multi-window split looks like this:

* Run the engine in the main viewport (or in a worker via `OffscreenCanvas`).
* Render inspectors as native DOM inside lite windows rather than drawing them inside the GPU pipeline.
* Coordinate state through a `SharedWorker` hub so each palette acts as a live projection of the workspace instead of booting a second copy of the app.
* Negotiate display intent before choosing a layout so a narrow palette window never triggers mobile templates by accident.

Dev-Centr collects the fuller architecture notes in [UI-heavy web applications — Spatial windows and lite palettes](https://docs.devcentr.org/dev-centr/latest/architecture/ui-heavy-web-apps.html#spatial-windows-and-lite-palettes). The browser-level pieces (workspace grouping, parent-relative always-on-top, and reduced throttling among workspace peers) live in [Desktop-Tooling/spatial-browser](https://github.com/Desktop-Tooling/spatial-browser).

## Switching tabs should feel like switching apps

![Logical workspace decoupled from tab bar and OS window stack](/images/spatial-web-windows/tab-window-decoupling.png)

A browser can decouple the tab strip from the window view without spawning a separate OS window for every tab. Clicking between tabs should feel like switching apps in a desktop suite, with each app's auxiliary palettes staying grouped beside its viewport on the taskbar. Getting all the way there takes browser cooperation alongside app code: stock Chromium gets us partway, and the fork tracks the rest.

## Where to go next

Moving palettes into lite windows gives controls their own frame again, taking the layout bookkeeping off working memory.

- **Docs:** [Spatial web windows](https://hci-nerdz.github.io/docs/hci-nerdz/spatial-web-windows/)
- **Demo:** [Spatial web windows desk](/demos/spatial-web-windows/)
- **Sibling:** [Many small tools under one roof](/blog/scoped-ux-architecture/) (scoped tools can occupy separate OS windows)
