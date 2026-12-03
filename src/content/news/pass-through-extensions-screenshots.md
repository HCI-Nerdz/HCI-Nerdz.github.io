---
title: "Pass-through extensions: Explorer screenshots, Windows app, and PowerToys proposal"
description: "Dark-mode File Explorer comparisons on the demo page, screenshots of the WPF settings app, and our upstream PowerToys issue."
pubDate: 2026-08-03
image: ../../assets/article-thumbs/pass-through-extensions-screenshots.svg
---

The [pass-through extensions](/blog/when-example-files-lose-their-type/) project now has updated dark-mode File Explorer comparisons and screenshots of the Windows configurator.

## What's new

The [peel demo](/demos/pass-through-extensions/) now opens with real File Explorer screenshots inside themed HTML panels, replacing the earlier static light infographic.

Below are screenshots of the WPF settings app for toggling built-in suffixes and adding custom ones:

![Pass-through Extensions settings app](/images/pass-through-extensions/settings-app.png)

![Custom .backup meta-type in the settings app](/images/pass-through-extensions/settings-app-custom.png)

You can also read the [essay](/blog/when-example-files-lose-their-type/) or grab the [Windows app](https://github.com/HCI-Nerdz/pass-through-extensions).

## Upstream status

We've filed this as a proposed File Explorer utility in PowerToys: [microsoft/PowerToys#49631](https://github.com/microsoft/PowerToys/issues/49631). Longer term, Windows still needs a first-class pass-through association kind so icons, previews, and standard Open dialogs handle these files natively.
