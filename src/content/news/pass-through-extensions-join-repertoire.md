---
title: "Pass-through extensions: keeping file types intact behind .example and .template"
description: "Why suffixes like .example and .template should defer to the inner file extension, shipped with an essay, interactive demo, docs, and a Windows settings app."
pubDate: 2026-08-02
image: ../../assets/article-thumbs/pass-through-extensions-join-repertoire.svg
---

**Pass-through extensions** are now live across the site and on Windows. Suffixes like `.example`, `.template`, `.dist`, and `.old` describe how a file is meant to be used, not what format it is—so they should inherit open, edit, and icon behavior from the real extension underneath instead of leaving Explorer staring at an unknown file type.

## What's live

- An [essay](/blog/when-example-files-lose-their-type/) on how example and template files lose their file associations
- An [interactive peel demo](/demos/pass-through-extensions/) comparing standard last-suffix lookup with pass-through resolution, using real Explorer screenshots in dark-mode panels
- A docs page on the [Antora hub](https://hci-nerdz.github.io/docs/hci-nerdz/pass-through-extensions/)
- A Windows [settings app](https://github.com/HCI-Nerdz/pass-through-extensions) where you can toggle built-in suffixes, register custom ones, and apply them for the current user

## Why it matters

Everyone reading `appsettings.json.example` immediately recognizes a JSON file with a label attached. Win32 file associations only look at the final `.example` suffix and discard the rest. Until operating systems support a native pass-through association type, this gives Windows users a working setup today while we advocate for the upstream fix. See the [screenshots follow-up](/news/pass-through-extensions-screenshots/) for UI captures and the PowerToys proposal.
