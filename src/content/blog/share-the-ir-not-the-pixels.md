---
title: "Sharing the IR, not the pixels: a strategy for multi-ecosystem UI prototypes"
description: "Exporting buttons and layout trees across React, Solid, Vue, and Web Components usually produces awkward UI. Share the domain model and interaction state machine instead, then write a thin view for each host."
pubDate: 2026-08-02
tags: ["prototype-strategy", "pipeline", "architecture", "portability"]
image: ../../assets/article-thumbs/share-the-ir-not-the-pixels.svg
---

When you need an interactive prototype to run inside a docs site, ship as an npm package, and embed cleanly in React, Solid, Vue, or Web Components, the tempting shortcut is to export the component tree once and compile it everywhere. That almost always goes sideways because layout trees, component skins, and event wiring are the exact places where UI frameworks diverge fastest. Accessibility semantics, theme contracts, and host conventions live right in that layer too, so auto-converted UI tends to mount and run while feeling slightly wrong in every host.

For HCI Nerdz prototypes, it works much better to share a narrower, more durable core across hosts:

- **Meaning:** the domain intermediate representation (IR), including types, validation, evaluation, replay, and serialization.
- **Behavior:** a headless interaction controller that owns selection, insertion, drag phases, keyboard paths, and undo.
- **Views:** hand-written renderers and thin framework wrappers tailored to each host.

This is a reusable strategy template for interaction-heavy HCI Nerdz work, starting with [`pipeline-composer`](https://github.com/HCI-Nerdz/pipeline-composer) and extending to any prototype that needs to survive across frameworks or rendering surfaces.

## The four layers

### 1. Core: domain IR

The core defines what the system actually is, independent of any UI framework:

- Types for steps, sockets, composites, and sample inputs
- Validation rules for what can sit where and what each node emits
- Evaluation and replay that walk a sample input through the map
- Serialization and deserialization producing the same artifact the runtime engine loads

For a processing map, the core answers "Is this composition legal?" and "What happens to this request?" without knowing whether the user clicked a button or pressed `j`.

### 2. Controller: headless interaction state machine

The controller handles how the user navigates and edits the domain:

- Focus, selection, multi-select, and marquee semantics
- Insert palette open/close state, filtered by socket type
- Drag-and-drop phases (pickup, hovering a valid socket, drop, cancel)
- Keyboard shortcuts and roving tabindex policy
- Undo/redo and transactional edits

Model it along the lines of [Zag.js](https://zag-js.com/) or [XState](https://xstate.js.org/): explicit states, guarded transitions, and effects that mutate the IR through the core API. Written in framework-agnostic TypeScript (or similar), the controller emits intents and view-model slices and leaves DOM manipulation completely to the renderer.

### 3. Renderers: pick the surface for the job

Renderers turn view-model slices and controller events into a concrete surface:

- **DOM first:** lists, buttons, landmarks, and live regions. This is the right default for readability, accessibility, and host theme inheritance.
- **Canvas or zoomable plane later:** useful once nesting gets deep, such as sub-pipelines tucked inside parallel groups inside another pipeline. Zoom and pan fundamentally change how users orient themselves; they deserve a renderer built for spatial navigation rather than a CSS hack over a DOM list.

Both renderers can sit on top of the exact same IR and controller while still feeling native to their medium.

### 4. Thin framework wrappers

Each host framework gets a small adapter that does three jobs:

- Bind controller subscriptions to host reactivity (React, Solid, Vue, Web Components)
- Wire host event handlers to controller commands
- Mount the right renderer (DOM today, canvas module when nesting demands it)

Keep these wrappers thin. Whenever domain or interaction logic starts sneaking into a wrapper, push it back down into the core or controller.

## What to avoid promising

Skip any ambition of universal UI export. Earlier cross-platform UI languages (UIML, XUL, QML) worked primarily because they shipped their own *runtimes* that owned the whole rendering world, which is very different from compiling an arbitrary component tree cleanly into five competing web frameworks.

Existing tools already solve individual pieces of this stack well:

| Layer | Examples | What they share |
| --- | --- | --- |
| Headless behavior | Zag.js, Ark UI | State machines for widgets; host binds DOM |
| Multi-target components | Mitosis, Stencil | Structural JSX → several outputs; still not full semantic portability |
| Encapsulation | Web Components | Stable element contract; you still author behavior and a11y |
| Orchestration | XState | Explicit machines; you still build views |
| Node editors | XYFlow, Rete, JointJS, GoJS | Canvas graphs; domain IR often bolted on later |
| Declarative UI runtimes | QML, XUL | Runtime + language; not open portable cores |

Instead of chasing one mega-spec, HCI Nerdz can compose these layers deliberately. See [Fundamental contexts for portable UI](/blog/fundamental-contexts-for-portable-ui/) for the broader framing.

## Product proof without a portable core

**Microsoft Power Automate**, Azure Logic Apps, and ADF-style designers have already proven real enterprise appetite for visual pipelines: millions of people build ordered flows in those editors every day. What those tools do not give you is an open, portable IR you can embed in your own applications, because vendors naturally optimize for their own runtime rather than cross-tool export.

The practical takeaways from seeing those products succeed:

- Visual pipeline editors solve a real need and are worth investing in.
- The hard engineering work is rigorous domain typing and replay semantics, well ahead of icons or box styling.
- Open prototypes should export the underlying meaning (the IR and its evaluation semantics) so any host can render it cleanly on its own terms.

## Same IR, two renderers

[`pipeline-composer`](https://hci-nerdz.github.io/pipeline-composer/) is the first proving ground for this split:

- **Today:** a DOM renderer covering the sequential spine, typed insert sockets, nested composites, and path replay.
- **Next:** a zoomable canvas renderer for deep nesting, where parallel groups hold sub-pipelines that themselves contain parallel groups.

Both views read the same core and talk to the same controller. Once someone learns the map semantics in one view, that skill transfers directly to the other regardless of whether a step renders as an `<li>` or a rounded rectangle.

## When to use this template

Reach for the core → controller → renderers → thin wrappers split when a prototype is:

- Interaction-heavy (drag-and-drop, insert-between, keyboard navigation, undo)
- Domain-typed (sockets, rule kinds, validation messages that teach)
- Likely to ship in more than one host (docs site, npm package, embedded in DevCentr tooling)
- Expected to grow a second renderer (DOM first, canvas once nesting gets cramped)

Skip the extra layering for static marketing pages or quick one-off demos with no reuse story.

## Links

- Demo: [hci-nerdz.github.io/pipeline-composer](https://hci-nerdz.github.io/pipeline-composer/)
- Repository: [github.com/HCI-Nerdz/pipeline-composer](https://github.com/HCI-Nerdz/pipeline-composer)
- Docs template: [Prototype strategy: core, controller, renderers](https://hci-nerdz.github.io/docs/hci-nerdz/prototype-strategy/)
- Sibling essay: [Organizing configuration UI around execution order](/blog/sequence-as-top-level-organization/)
- Discussion: [Fundamental contexts for portable UI](/blog/fundamental-contexts-for-portable-ui/)
- Demos index: [/demos/](/demos/)
