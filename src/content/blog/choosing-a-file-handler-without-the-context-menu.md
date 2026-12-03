---
title: "Choosing a file handler without the context menu"
description: "Default open is a one-way handoff. Desktops still lack a first-class gesture that asks which app should run — Ctrl+double-click and middle-click on files are unused candidates for an open-with interrupt."
pubDate: 2026-08-04
tags: ["file-explorer", "open-with", "windows", "desktop", "gestures", "product-representation"]
image: ../../assets/article-thumbs/choosing-a-file-handler-without-the-context-menu.svg
---

**Open-with interrupt** is the missing click: stop default file-handler handoff and ask which app should open *this* file *now* — without digging through the context menu or Properties.

You already know the job. Open *this* file with *that* app, just this once. The shell already lists several handlers. Double-click (or Enter) does not ask. It commits.

There is no native modifier on Windows File Explorer that intercepts that handoff and forces the **Open with** dialog. Same story on macOS Finder and on the usual Linux file managers (Nautilus, Dolphin, and friends). You get there through the context menu, Properties / Get Info, or a third-party default-handler wrapper — never through a gesture that means *choose now* at the moment of open.

That is a missing interrupt, not a missing menu item.

## The gap is cross-platform

The built-in ways to get there still work, but they take too many steps for a quick, one-off choice:

- **Windows:** `Shift+F10` (or the Menu key), then **Open with**; or Properties → Change…
- **macOS:** Control-click → **Open With**; Control+Option+click for **Always Open With**; Command+I for the inspector
- **Linux:** context menu → **Open With Other Application** (wording varies)

Useful. Discoverable if you already hunt menus. Invisible if your hand is already on the mouse for a double-click.

Modifier+click patterns that *do* exist are taken by other jobs. Option+double-click in Finder opens and closes the folder window. Middle-click on a *folder* often opens a tab. None of those mean “pick a handler for this file.”

## Claim the unused interrupt

Two bindings sit largely unused for *files* and map cleanly to the job:

1. **Ctrl + double-click** — “I want to *control* which application opens this.” Semantic mnemonic, not a random chord. On Windows Explorer it has no stock file-open binding; that makes it a viable interrupt.
2. **Middle-click on a file** — folders already own middle-click for tabs in many environments; files often do nothing (Explorer), are ignored (Nautilus), or silently default-open (Dolphin). Reclaiming middle-click on *files* for Open with keeps the “alternate open” family consistent without stealing folder-tab behavior.

Either binding should open the system app picker for the selected file — temporary choice, same discoverable surface as today’s Open with — not silently rebind the permanent default. Permanent defaults stay in Properties / Get Info / “Always.”

## Product representation again

Association databases already list multiple capable apps. The first-class open gesture pretends there is only one. It is the same problem as [hiding a real option the engine already knows](/blog/when-the-ui-hides-what-counts/): the OS already knows which apps can open the file, yet there is no direct click gesture to ask for them.

Making everyone dig through a context menu forever is permanent friction, while learning a one-gesture shortcut pays off across every file type.

## Where to go next

Recipes for AutoHotkey on Windows, Finder and third-party tools on macOS, and Linux wrappers or input hooks are in the docs.

- **Docs** — [Open-with interrupt](https://hci-nerdz.github.io/docs/hci-nerdz/open-with-interrupt/)
- **Sibling pattern** — [When example files lose their type](/blog/when-example-files-lose-their-type/) (association clarity once you *do* open)

OS vendors and file-manager maintainers could ship this as a built-in binding. Until they do, those workarounds are enough to try it on your own machine.
