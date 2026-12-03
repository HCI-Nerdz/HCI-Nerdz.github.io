---
title: "When example files lose their type"
description: "Double-click appsettings.json.example in Windows File Explorer and your JSON editor never opens. Explorer treats .example as the file type because Windows has no pass-through extension rule."
pubDate: 2026-08-02
tags: ["file-explorer", "product-representation", "windows", "associations", "pass-through"]
image: ../../assets/article-thumbs/when-example-files-lose-their-type.svg
---

Clone almost any real repository and you will find files like `appsettings.json.example`, `.env.example`, `nginx.conf.template`, or `php.ini.dist`. Anyone reading those names knows immediately what they contain: JSON, env, conf, or ini. The trailing suffix is just a role badge telling you the file is an example or template of that underlying format.

Double-click one of them in Windows File Explorer, though, and all of that context disappears. Explorer reads only the segment after the last dot, looks up a ProgID for `.example`, finds nothing, and pops up the generic "How do you want to open this file?" dialog. The editor that already owns `.json` never even gets asked, because Windows has never had an association kind for transparent meta-suffixes.

You can see the difference directly in the [today vs pass-through comparison](/demos/pass-through-extensions/), which pairs real Explorer screenshots inside dark-mode HTML panels rather than mockups.

## Last suffix wins, until it shouldn't

The Win32 association model ignores the filename stem by design because `report.pdf` is simply a PDF. Multi-dot names still collapse to the rightmost segment. That makes enough sense for `archive.tar.gz`, where `.gz` genuinely names the outer compression layer you need a tool to unpack first. It completely breaks down for role badges.

| Filename | What humans mean | What last-suffix means |
| --- | --- | --- |
| `appsettings.json.example` | JSON example config | `.example` mystery file |
| `site.conf.template` | conf template | `.template` mystery file |
| `php.ini.dist` | distro default ini | `.dist` mystery file |

The registry lets you bolt some handler onto `.example`, sure, but it has no way to express a transparent suffix: "resolve the icon, open verb, and edit verb from the extension underneath, then hand the real file path to that handler."

## Pass-through extensions

The missing primitive is a **pass-through extension**: a small, boring allow-list of meta-suffixes that peel off from the right before association lookup runs:

- `.example`
- `.template` / `.tmpl`
- `.sample`
- `.dist`
- `.default`
- `.skeleton`
- `.stub`
- `.orig`
- `.bak`
- `.old`

Users should be able to add their own entries when a stack has local conventions (the [Windows app](https://github.com/HCI-Nerdz/pass-through-extensions) already supports custom suffixes).

The rule itself is dead simple: peel rightmost tokens while they match the allow-list, stop once you hit a real format like `.json`, `.conf`, or `.ini`, and invoke that format's open verb against the original path (`appsettings.json.example`) without renaming or stripping the file. Compression tails like `.gz`, `.bz2`, and `.xz` stay out of this list because decompressing an archive is a different workflow with its own UX.

## Product representation again

The filename already carries the real type and humans parse it effortlessly; Explorer simply throws that information away before picking an app. It is the same representation failure as [hiding Commenter when search already knows](/blog/when-the-ui-hides-what-counts/): the system has the data right in front of it and refuses to surface it.

Intuition should beat backwards convention here. Updating association metadata is a one-time migration cost, whereas treating every `.example` and `.template` file as an unknown blob taxes every repository on every Windows machine indefinitely.

## What we can ship without Redmond

Microsoft could still add a proper pass-through flag to ProgIDs. Until they do, we already have working pieces you can use today:

1. **Docs:** [Pass-through extensions](https://hci-nerdz.github.io/docs/hci-nerdz/pass-through-extensions/) on the Antora hub.
2. **Demo:** [Pass-through peel](/demos/pass-through-extensions/), where you can type any filename and compare last-suffix lookup against peeling.
3. **App:** [`pass-through-extensions`](https://github.com/HCI-Nerdz/pass-through-extensions) settings UI and broker to toggle built-in meta-types (including `.old`), register custom ones, and apply them directly to Explorer.

![Pass-through Extensions settings app with built-in meta-types and Apply to Explorer](/images/pass-through-extensions/settings-app.png)

![Settings app with a custom .backup meta-type added by the user](/images/pass-through-extensions/settings-app-custom.png)

4. **Feedback:** Feedback Hub and WinUI wishlist for a *documented meta-suffix association that delegates open and icon to the stem*, with PowerToys as a natural home for the feature in the meantime ([microsoft/PowerToys#49631](https://github.com/microsoft/PowerToys/issues/49631)).

Code editors should also ship better `files.associations` defaults, and in-app open dialogs should apply the same peel rule. Explorer still comes first because that is where double-clicking lives and where users feel the friction immediately.

## Try the peel

Open the [interactive demo](/demos/pass-through-extensions/), paste `docker-compose.yml.example`, and compare both resolution paths. If you want that behavior in real Explorer today, install the helper instead of waiting for a PO to discover meta-types.
