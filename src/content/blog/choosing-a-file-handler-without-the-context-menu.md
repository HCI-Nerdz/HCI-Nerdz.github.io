---
title: "Choosing a file handler without the context menu"
description: "Double-clicking a file commits to the default app immediately. Desktops still lack a direct gesture to pick another handler on the spot, even though Ctrl+double-click and middle-click sit unused."
pubDate: 2026-08-04
tags: ["file-explorer", "open-with", "windows", "desktop", "gestures", "product-representation"]
image: ../../assets/article-thumbs/choosing-a-file-handler-without-the-context-menu.svg
---

Sometimes you want to open *this* file in a different app just once: an `.svg` in a code editor instead of the browser, or a `.png` in an image editor instead of the photo viewer. Your operating system already tracks several apps that can handle the file, yet double-clicking (or pressing Enter) never asks. It commits straight to the default.

What desktops are missing is an **open-with interrupt**: a direct click gesture that stops the default launch and brings up the app picker on the spot, without sending you into a context menu or Properties dialog.

Windows File Explorer has no native modifier key that intercepts a double-click and forces the **Open with** dialog. Neither does macOS Finder, nor standard Linux file managers like Nautilus and Dolphin. Every desktop forces you through a right-click menu, Properties / Get Info, or a third-party launcher wrapper. The menu item already exists; the missing piece is an interrupt right at the moment you open the file.

## The gap is cross-platform

Every desktop gives you a way to pick an alternate handler, and every one of them takes too many steps for a quick one-off choice:

- **Windows:** `Shift+F10` (or the Menu key), then **Open with**, or Properties → Change…
- **macOS:** Control-click → **Open With**; Control+Option+click for **Always Open With**; Command+I for the inspector
- **Linux:** context menu → **Open With Other Application** (wording varies by file manager)

Those paths are fine if you are already hunting through menus, but they break your flow when your hand is already on the mouse to open a file. Meanwhile, the modifier+click combinations that *do* exist are spent on other behaviors: Option+double-click in Finder opens a folder and closes the parent window, and middle-clicking a *folder* often opens a new tab. None of them let you choose a handler for a file.

## Claiming an unused gesture

Two input bindings sit mostly unused on *files* and fit this job well:

1. **Ctrl + double-click:** A natural mnemonic ("*control* which app opens this") rather than an arbitrary chord. On Windows File Explorer, Ctrl+double-click has no stock file-open behavior, leaving it free to act as an interrupt.
2. **Middle-click on a file:** Folders already use middle-click to open in a new tab across many environments, while middle-clicking a file does nothing in Explorer, gets ignored in Nautilus, or falls back to the default launch in Dolphin. Binding middle-click on *files* to Open with keeps the "alternate open" mental model consistent without interfering with folder tabs.

Either gesture should simply open the system app picker for that single launch (the same surface as today's Open with) while leaving permanent default associations where they belong, in Properties, Get Info, or an explicit "Always" toggle.

## Product representation again

File-association databases already know multiple capable apps for a given extension, yet the primary open gesture pretends there is only one. It is the same flaw behind [hiding a real option the engine already knows](/blog/when-the-ui-hides-what-counts/): the OS holds the list of valid handlers, but gives you no direct click gesture to ask for it.

Forcing everyone through context menus forever adds friction to a common task, whereas learning one direct gesture pays off across every file type on the machine.

## Where to go next

Recipes for AutoHotkey on Windows, Finder and third-party tools on macOS, and Linux wrappers or input hooks are documented here:

- **Docs:** [Open-with interrupt](https://hci-nerdz.github.io/docs/hci-nerdz/open-with-interrupt/)
- **Sibling pattern:** [When example files lose their type](/blog/when-example-files-lose-their-type/) (association clarity once you *do* open)

OS vendors and file-manager maintainers could ship this as a built-in binding tomorrow. Until they do, those local workarounds let you wire it up on your own machine.
