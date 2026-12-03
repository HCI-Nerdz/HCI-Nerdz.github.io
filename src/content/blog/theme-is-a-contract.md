---
title: "Theme as a contract"
description: "When a preview pane, diagram, or plugin ignores your editor's dark theme, it breaks visual trust and makes the surface feel bolted on."
pubDate: 2026-08-01
tags: ["theme", "preview", "accessibility"]
image: ../../assets/article-thumbs/theme-is-a-contract.svg
---

Open a preview pane inside a dark-themed editor and get hit with a blinding white page, and you immediately feel the seam. The preview stops feeling like part of your workspace and starts looking like somebody else's brochure stapled onto the side. Respecting the host theme goes deeper than visual polish; it is a basic contract between host and guest surfaces.

## What theme fidelity looks like in practice

Modern editors already publish color tokens for backgrounds, link colors, selections, and borders. Built-in Markdown previews usually pick them up, while AsciiDoc extensions and diagram renderers routinely ignore them: hard-coded light code blocks, permanently underlined links that dim into unreadable contrast on hover, and Mermaid SVGs with baked-in fills that clash with light and dark themes alike.

The baseline HCI Nerdz pushes is straightforward:

- Inherit host tokens (`editor.background`, `textLink.foreground`, and the rest of the palette) instead of hard-coding colors.
- Emit CSS variables with sensible fallbacks inside diagrams so a single asset survives theme switches cleanly.
- Style preview panes as first-class editor surfaces rather than isolated marketing iframes.

That same discipline drives our Mermaid CSS-variable work under OpenShellOrg and our Valentus and Antora supplemental theming under [antora-supplemental](https://github.com/antora-supplemental) for documentation publishing.

## Motion formats carry a contract too

DevCentr's [Brand and UI Motion Formats](https://docs.devcentr.org/general-knowledge/explanation/brand-motion.html) note compares SVG, Lottie, and Rive with a practical constraint in mind: whether an asset stays readable in git, easy for an agent or developer to inspect, and safe to embed without shipping an extra runtime player "just because." When a surface genuinely needs interactive motion, paying for a dedicated runtime can make sense. A looping logo almost never justifies it.

Pick the format that fits the actual interaction, keep a clean SVG twin whenever the interactive export is binary, and avoid taxing every page with a motion runtime it never uses.

## Load budgets sit right next to theme

DevCentr's notes on [UI-heavy web applications](https://docs.devcentr.org/home/architecture/ui-heavy-web-apps.html) focus on deliberate load budgets: what actually belongs on the critical path before an inbox, map, or list becomes interactive. Matching the user's color scheme only gets you halfway if first paint stalls behind telemetry, feature flags, and half an app suite before the user can click anything. No framework choice saves an overloaded critical path.

## Bottom line

Matching the host theme is how an embedded surface signals that it belongs in the user's workspace. Ignoring that environment makes the tool feel foreign, and every jarring white box or sluggish load chips away at trust.
