---
title: "Making settings follow the activity"
description: "In most web apps and admin consoles, changing a setting means leaving your current screen to hunt through a deep Settings tree. Binding a settings pane to your live activity puts only the controls that apply right now beside the work."
pubDate: 2026-08-10
draft: false
tags: ["settings", "context", "product-representation", "progressive-disclosure", "adaptive-ui", "admin-console"]
image: ../../assets/article-thumbs/making-settings-follow-the-activity.svg
---

Open Google Admin Console or a cloud dashboard to adjust one policy for the user in front of you, and you immediately lose sight of that user. You click away into a deep Settings tree, scan walls of toggles that have to explain their own context in dry labels, and try to predict what a switch will actually *do* before navigating all the way back to verify the result.

Web apps suffer from this most, though desktop apps fall into it too. Inspectors and property sheets get closer, yet plenty of desktop tools still bounce you into a separate Preferences dialog where you have to rebuild your mental context from scratch. I want a settings paradigm where **only the settings applicable to what you are doing** appear in that moment, inside a companion surface bound to the active workspace. Instead of acting as a separate destination you visit after leaving your task, settings run as a **dependent process** that reads the state of the main UI and adapts.

## Disconnected settings pages

Once a control falls outside the immediate toolbar, most products bury it under a generic tree: **Settings → Organization → Advanced → Network**, three columns of unrelated knobs, and a single Save bar that treats a dozen independent choices as one decision.

![Dense admin settings page disconnected from any live task](/images/context-bound-settings/settings-across-town.png)

As a complete inventory of knobs, that layout is accurate. As a workspace for getting a job done, it breaks down. An admin who was just inspecting Ada Lovelace now has to hold Ada in working memory while hunting past SMTP relay hosts and API quota soft limits. The setting and the object it governs never meet in the same field of view.

## Settings beside the activity

Keep the activity on screen and bind a settings surface to it. When a user row is selected, the dependent pane shows **settings for this user** (role, org unit, 2SV reset, suspend, transfer), each paired with a plain line explaining its consequence. Naming the active context right in the pane chrome keeps the bind visible and predictable.

![Users table with Ada selected; right pane shows only user-applicable settings](/images/context-bound-settings/settings-beside-activity.png)

Switch the activity state from editing a user to editing a group, and the same pane reshapes to match. Membership stays in the main plane while join rules, posting rights, external members, and aliases sit beside it. You never leave Engineering just to find Engineering's policy.

![Group membership editor with a settings pane bound to that group](/images/context-bound-settings/settings-group-context.png)

Existing tools approximate parts of this: Figma's properties panel, IDE inspectors, macOS Get Info, and Windows property sheets all tie controls to the current selection. The claim here is broader: **standardize activity-state → applicability → settings presentation** across admin consoles and multi-state web apps so the settings pane responds to every durable context the main UI can enter, rather than stopping at the selected vector shape or file.

## What has to be true underneath

This pattern changes the underlying settings architecture. A flat catalog hidden behind a gear icon can ignore what you are doing; a dependent settings process cannot.

Architecturally it looks like this:

![Activity UI emits context events over a bus; settings surface filters the global catalog and renders only bound controls](/images/context-bound-settings/context-bound-settings-architecture.png)

In practice, three pieces carry the contract:

1. **Activity UI** publishes context: view, selection, edit mode, policy draft, or wizard step.
2. **Context bus** carries those events over an in-process store, message passing, or shared memory / IPC when shells split.
3. **Settings surface** subscribes, matches each setting's *applicability predicate*, and renders only the bound set while staying backed by the global catalog.

The catalog still stays intact for global search, audits, and power-user jumps. What shifts is the default entry point: settings appear beside the work they affect instead of forcing a detour into another section of the app. Live reactivity between the two surfaces is mandatory here. If the activity moves on and the settings pane stays frozen on the previous object, you have reinvented a modal with worse manners.

## Prior art and near neighbors

This builds on a long line of related ideas, each solving part of the problem:

| Neighbor | What it gets right | Where it stops short |
| --- | --- | --- |
| [Property sheets / inspectors](https://learn.microsoft.com/en-us/windows/win32/controls/property-sheets) | Selection owns the form | Usually limited to object attributes while app-wide "Settings" stays in a separate dialog |
| Figma / design-tool properties | Live bind to selection; separate from canvas | Scoped to document objects rather than admin *activity states* |
| Context-aware computing ([IxDF encyclopedia](https://www.interaction-design.org/literature/book/the-encyclopedia-of-human-computer-interaction-2nd-ed/context-aware-computing-context-awareness-context-aware-user-interfaces-and-implicit-interaction)) | UI can optimize for runtime situation | Classic literature leans on sensors and environment rather than settings as a dependent process |
| Adaptive UI / ECA models | Event → condition → action at runtime | Often mutates the *same* chrome instead of keeping activity and settings as two surfaces with a contract |
| [Suchman — situated action](https://en.wikipedia.org/wiki/Plans_and_Situated_Actions) | Meaning is local to the situation of use | Critiques rigid plans for *designers*; here the *system* stays situated while the user configures |
| [Lieberman & Selker — Out of context](https://web.media.mit.edu/~lieber/Publications/Out_of_Context.pdf) | Systems that adapt to and learn from context; COACH-style contextual help | Contextual help and adaptation stop short of a standardized settings bind |
| [Shneiderman — direct manipulation](https://www.cs.umd.edu/~ben/papers/Shneiderman1997Direct.pdf) | Visibility of objects; continuous feedback | Navigating away to a Settings page breaks that visibility |
| Progressive disclosure / scoped UX | Budgets attention with narrow tools | Complementary: scoped tools make applicability predicates believable |

The blurry boundary in GUI design sits right here: **when does a control belong beside the work, and when does it belong in the catalog?** Industry defaults to the catalog, then wonders why admins struggle to predict outcomes. Context-bound settings flip that default without deleting the catalog.

## Risks worth naming

Adaptive placement can punish spatial memory if causality feels opaque. Name the active bind clearly, keep slot positions stable inside the pane, and only reshuffle on *meaningful* context transitions (selection change, view change, mode change) rather than every keystroke. Always leave an escape hatch to the full catalog, and pair the surface with [source-of-truth sync](https://hci-nerdz.github.io/docs/hci-nerdz/principles/): the pane must reflect real config, with a direct jump to JSON or policy source whenever a file is authority.

## Where to go next

Full recipes, non-goals, and an interactive version of the layout are in the docs and demo below.

- **Docs:** [Context-bound settings](https://hci-nerdz.github.io/docs/hci-nerdz/context-bound-settings/)
- **Demo:** [Context-bound settings desk](/demos/context-bound-settings/)
- **Sibling:** [Many small tools under one roof](/blog/scoped-ux-architecture/) (narrow scopes make clear applicability possible)
