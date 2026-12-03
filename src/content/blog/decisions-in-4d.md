---
title: "Time as a layout axis in decision flows"
description: "Multi-step forms and install guides erase each question as soon as you answer it. Keeping earlier choices visible turns sequence into a layout axis alongside width, height, and depth."
pubDate: 2026-12-03
tags: ["decision-flow", "time", "progressive-disclosure", "layout"]
image: ../../assets/article-thumbs/decisions-in-4d.svg
---

In most multi-step forms and install guides, a question disappears the moment you answer it. Pick Linux and advance, and the OS choice vanishes. If you want to compare the macOS instructions or change your mind, you have to backtrack or start over.

That missing question represents its own direction in a layout. Screens already give us width and height, and opening a window in front of another (or stepping into a tile on a map) gives us depth. Time is the fourth axis: the step you are on, the step you already answered, and the suggested next step waiting in faint type until you confirm it.

## A screenshot is one moment

Design reviews happen on still pictures. A static mockup can show a column, a row, or even a shallow floor of tilted cards. What it cannot capture easily is that the second question only exists because of the first, or that changing an early answer rewrites everything below it.

Because static comps hide that dependency, sequence gets labeled "the flow" and deferred until implementation, where it usually turns into a chain of separate pages. Each click loads a new URL and drops the previous choice, forcing the person using the form to remember the path they took because the interface threw it away.

## The tree and the room it is shown in

A decision tree works well on a whiteboard, while actual users interact with a layout on a phone, a web page, or a desktop. The same tree can take several spatial forms: a column stacks the next question below the previous one, a row places it to the right, a map turns each choice into a square you open in place, and a shallow floor tips those squares back so the active one comes forward.

Whichever spatial arrangement you pick, the underlying tree still has a temporal order: this question, then the next, with earlier answers kept within reach if you look back. Drop that axis and even the cleanest spatial layout collapses back into a slide deck that forgets the previous slide.

## Why say 4D

Calling it 4D keeps sequence inside the layout conversation. Put time next to width, height, and depth, and it gets much harder to quietly crop earlier answers out of a design review. The [Decision Flow](/demos/instruction-flow/) demo walks through one install path across all four layouts, keeping the suggested branch faded until you confirm each step.
