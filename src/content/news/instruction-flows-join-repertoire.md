---
title: "Instruction flows: interactive branching install guides"
description: "A menu-driven pattern for install and setup guides that expands only the path you pick, shipped with an essay, demo, docs, and Antora extension."
pubDate: 2026-08-02
image: ../../assets/article-thumbs/instruction-flows-join-repertoire.svg
---

We've published **instruction flows**, a pattern for branching install and setup guides that work a bit like classic menu-driven CLI prompts: pick one option at a time, and see only the steps that apply to your choice.

## What's live

- An [essay](/blog/navigating-by-content/) on letting the content itself drive navigation
- An [interactive demo](/demos/instruction-flow/) supporting nested steps, backtracking, and shareable URL state
- A docs page featuring a live `[instructionflow]` block on the [Antora hub](https://hci-nerdz.github.io/docs/hci-nerdz/instruction-flows/)
- Integration with [`@antora-supplemental/instruction-flow`](https://github.com/antora-supplemental/asciidoc-interactive), so the docs example renders real extension output

## Why we built it

Multi-platform install docs usually go wrong in one of two ways: they dump every OS and package manager onto one huge scrolling page, or they punt branches like Docker and CI off to separate pages. Either way, you end up mentally filtering out half the instructions just to get started. Instruction flows surface the decision tree directly as buttons for each choice, expanding the matching steps inline while keeping a full "show everything" view one click away if you want it.

## What's still ahead

Right now the site demo and the Antora package each maintain their own runtime. Next up is extracting a shared core (data model plus headless controller) that both can use, while keeping the Antora adapter over at [antora-supplemental](https://github.com/antora-supplemental/asciidoc-interactive).
