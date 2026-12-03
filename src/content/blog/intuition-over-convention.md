---
title: "Human intuition over backwards convention"
description: "Shared habits are worth respecting until an established convention works directly against how people think. Paying the migration cost once beats living with backwards friction forever."
pubDate: 2026-08-01
tags: ["intuition", "convention", "semantics"]
image: ../../assets/article-thumbs/intuition-over-convention.svg
---

File dialogs that cannot open both files and folders from the same picker. Start menus that ignore the exact word people type. Marketplace install snippets that paste as invalid YAML. Filters that hide the participation mode people actually use. Push back on broken defaults like these and the standard defense is always the same: that is just industry convention.

Consistency and shared muscle memory have real value, yet treating legacy habits as untouchable is lazy HCI. When a convention runs directly backwards from human intuition and compounds daily friction, it needs to be fixed regardless of how established it is.

> The inconvenience of migration is temporary. The inconvenience of living with a backwards convention is permanent and compounding.

That line came out of working through reverse-quote semantics across shells, and it applies just as hard to graphical interfaces.

## Match how people plan actions

In [Why the human brain prefers Procedural and Functional Paradigms](https://ryanjohnson.website/why-the-human-brain-prefers-procedural-and-functional-paradigms/), I argue that thought is abstracted action: prefrontal machinery evolved to plan sequences and functional groupings rather than sort everything into rigid categorical boxes. Joe Armstrong's critique of object-oriented programming (functions and data locked inside the same class cage) is as much a cognitive argument as a language-design one.

Interfaces inherit that same bias. Tools make far more sense when grouped by *what they do together for a goal* instead of by an org chart of widget categories. Progressive disclosure works because it mirrors procedural planning visually: show the next clear step, then deepen on demand.

## Day-1 naming and mental models

Antora's confusing terminology, brittle marketplace install snippets, and alternative file explorers that fail to register the "Files" keyword all share the same failure mode. The product refuses the mental model people bring on day one, then blames the user for not memorizing insider jargon.

When legacy jargon and day-one intuition pull in opposite directions, HCI Nerdz sides with the user's mental model.

## Sibling note

Shell language semantics and CLI flag hygiene belong to [OpenShellOrg](https://github.com/openshellorg). Graphical discoverability, dialogs, and product representation belong here.
