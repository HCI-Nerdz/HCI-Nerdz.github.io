---
title: "Fundamental contexts for portable UI"
description: "Cross-framework UI portability breaks down when you try to cram everything into one universal spec. Splitting an interface into smaller contexts like structure, layout, events, rendering surfaces, and zoom gives you a cleaner boundary."
pubDate: 2026-08-02
tags: ["portability", "architecture", "discussion", "prototype-strategy"]
image: ../../assets/article-thumbs/fundamental-contexts-for-portable-ui.svg
---

Teams working across UI frameworks keep chasing **one language that exports everywhere**, and decades of prior art show where that road leads: you end up maintaining another runtime instead of a clean translator. What follows is an exploratory map rather than a finished spec, testing a narrower bet. Name the few **fundamental contexts** every interactive system relies on, define the parts that actually travel well, and leave the rest native to the host.

## More than a component tree

A working screen involves at least four distinct layers pulling together:

- **Domain state:** what the system means right now (the IR).
- **Interaction state:** focus, selection, open palettes, and in-flight drags.
- **Presentation:** how those states become visible and operable.
- **Host contract:** theme tokens, density, platform conventions, and the accessibility tree.

Flattening all four into a single "component tree" export is why tools like Mitosis plateau at markup structure and tools like Stencil plateau at element encapsulation. Behavior and host conventions leak through the abstraction anyway.

## Two separable composition questions

Portable UI specs routinely blur two separate questions together:

1. **What is this thing made of?** The visual and semantic composition of an element and its internals (a pipeline step expanding into a sub-pipeline, or a button containing a label and an icon).
2. **Where does this thing sit relative to others?** Placement in a layout, z-order on a canvas, or position in a sequence.

DOM frameworks merge both questions in JSX, and node editors merge them into x/y coordinates. A portable architecture gets much further by keeping them apart. The [prototype strategy](/blog/share-the-ir-not-the-pixels/) split (core IR, headless controller, swappable renderers) keeps question (1) inside the domain model while letting each renderer own question (2).

## Contexts every system has

Strip an interactive UI stack down to its foundations and the same six contexts keep showing up:

| Context | Question it answers | Spec sharable? |
| --- | --- | --- |
| **Events / interactivity** | What can the user do, and what fires when | Partially (state machines, roles, shortcuts) |
| **2D presentation** | Rectangles, text, vectors, hit targets | Via a renderer capability profile rather than pixel export |
| **3D presentation** | Needed by some systems; most HCI Nerdz prototypes skip it for now | Same as 2D (capability profile rather than raw asset dump) |
| **Structure / semantics** | Types, validation, evaluation | Yes, this is the IR |
| **Layout / placement** | Position relative to siblings and viewport | Renderer-native; zoom changes the rules |
| **Zoom / navigation** | What happens when detail exceeds the viewport | **Fundamental**, because it changes the interaction model |

That bottom row is easy to underestimate. Moving from a linear DOM list to a zoomable canvas changes the interaction rules completely: zoom brings focus context, level-of-detail, and spatial memory into play. Treating zoom as a quick CSS transform hides a real architectural boundary.

## Zoom as paradigm shift

At low zoom you see the spine of a workflow: five stages and one parallel group. Zoom in and you are editing inside that group: socket types, join policy, and a nested sub-pipeline. The **domain IR stays unchanged**, while the **controller's navigation mode** shifts (changing which subtree is active, which insert palette applies, and which keyboard scope is armed).

[`pipeline-composer`](https://hci-nerdz.github.io/pipeline-composer/) deliberately starts DOM-first for clarity and accessibility, with a canvas renderer planned for deep nesting. Running both renderers against the same IR is the real test of this model.

## Composing the boundaries prior art already proved

Existing tools did not hit walls because their authors missed something obvious. Each one picked a specific boundary and stuck to it:

- **Zag.js / Ark UI:** headless state machines for widget behavior; you bring the markup.
- **Mitosis / Stencil:** structural component portability, stopping short of full app semantics.
- **Web Components:** a stable element boundary, while behavior and accessibility still have to be authored by hand.
- **XState:** explicit orchestration, leaving views completely native.
- **Node editors** (XYFlow, Rete, JointJS, GoJS): strong canvas graphs, where strict domain typing often arrives late.
- **QML / XUL / UIML:** full runtime languages where exporting to foreign hosts was never the real win.
- **Power Automate / Logic Apps:** proven visual pipeline products inside closed runtimes.

Rather than competing with any of these tools on its own turf, HCI Nerdz is testing what happens when you **stack** their boundaries: an IR from the processing-map work, state machines in the Zag/XState mold, a DOM renderer for clarity, a canvas renderer for deep nesting, and thin wrappers for each host framework.

## Spec language vs language capabilities

Two constraints keep pulling against each other here:

- A **full UI spec language** inevitably turns into a programming language, since conditionals, data binding, and validation are inseparable from expressive UI.
- **Native host UI** stays more capable on each platform simply because it *is* the platform.

That points to a fairly clear line for what belongs in a shared spec without pretending to be a universal language:

- **IR:** types, invariants, evaluation, and serialization.
- **Machines:** controller states, guards, and effects on the IR.
- **Renderer capabilities:** contracts like "DOM sequential list with insert sockets" versus "infinite canvas with zoom levels and LOD."

Everything else probably belongs natively in the host:

- Theme tokens and density
- Component chrome that matches host design systems
- Platform accessibility idioms beyond ARIA baselines
- Marketing copy, empty states, and polish

Portability holds up best when you decide upfront which layers travel across hosts and which ones stay native.

## A possible map (incomplete)

```text
                    ┌─────────────┐
                    │  Core IR    │
                    └──────┬──────┘
                           │
                    ┌──────▼──────┐
                    │ Controller  │◄── events / interactivity context
                    └──────┬──────┘
                           │
              ┌────────────┼────────────┐
              │            │            │
       ┌──────▼─────┐ ┌────▼────┐ ┌─────▼─────┐
       │ DOM        │ │ Canvas  │ │ (3D later)│
       │ renderer   │ │ + zoom  │ │           │
       └────────────┘ └─────────┘ └───────────┘
              │            │
              └─────┬──────┘
                    │
             thin host wrappers
           (React / Solid / Vue / WC)
```

This maps the same architecture as [Sharing the IR, not the pixels](/blog/share-the-ir-not-the-pixels/), framed around contexts instead of layers.

## Open questions

- Are five or six contexts enough, or do **time** (animation, async state) and **persistence** (undo scope) belong as first-class contexts too?
- Can renderer capability profiles be expressed in shared JSON Schema, or do they always boil down to prose plus conformance tests?
- Where does **theme as contract** ([Theme as a contract](/blog/theme-is-a-contract/)) sit: strictly host-native, or backed by a thin token map in the IR?
- Do processing maps generalize to non-sequential domains without forcing an artificial spine?

Comments and prototypes are welcome. These notes will evolve as [`pipeline-composer`](https://github.com/HCI-Nerdz/pipeline-composer) tests DOM and canvas renderers side by side on the same IR.

## Links

- Strategy template: [Sharing the IR, not the pixels](/blog/share-the-ir-not-the-pixels/)
- Docs: [Prototype strategy](https://hci-nerdz.github.io/docs/hci-nerdz/prototype-strategy/) · [Fundamental contexts (stub)](https://hci-nerdz.github.io/docs/hci-nerdz/fundamental-contexts/)
- Processing maps: [Organizing configuration UI around execution order](/blog/sequence-as-top-level-organization/) · [Docs topic](https://hci-nerdz.github.io/docs/hci-nerdz/processing-maps/)
- Demo: [pipeline-composer](https://hci-nerdz.github.io/pipeline-composer/) · [Demos index](/demos/)
