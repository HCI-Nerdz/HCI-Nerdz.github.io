---
title: "Time as a layout axis in decision flows"
description: "Answer a step in a form and the question disappears. The choice you just made should stay on the page with the next one."
pubDate: 2026-12-03
tags: ["decision-flow", "time", "progressive-disclosure", "layout"]
image: ../../assets/article-thumbs/decisions-in-4d.svg
---

In most multi-step forms and install guides, a question disappears the moment you answer it. Pick Linux and move on, and the OS question is gone—if you want to compare the macOS steps or change your mind, you have to backtrack or start over.

That missing question is its own direction in a layout. Screens already give us width and height, and a window opened in front of another—or a square you step into on a map—gives us depth. Time is the fourth axis: the step you are on, the step you already answered, and the suggested next step staying faint until you confirm it.

## A screenshot is one moment

Design reviews happen on still pictures. A picture can show a column, a row, and even a shallow floor of cards tipped back. What it cannot show is that the second question only exists because of the first, or that changing the first one rewrites everything under it.

So the sequence gets labeled "the flow" and pushed off until later, when it usually turns into a chain of separate pages. Each click loads a new URL and drops the last answer. Now the person has to remember the path they took because the page threw it away.

## The tree and the room it is shown in

A decision tree works well as a diagram, but people do not use diagrams—they use a layout on a phone, a web page, or a desktop. The same tree can be laid out in several ways: a column stacks the next question under the last one, a row places it to the right, a map turns each choice into a square you open without leaving, and a shallow floor tips those squares back so the open one comes forward.

All four are layouts of one tree, and the tree also has an order: this question, then the next, with the earlier answer still sitting there when you reach back. That order is the fourth direction. Leave it out and every spatial layout turns back into a slide that forgets the slide before it.

## Why say 4D

Calling it 4D keeps sequence inside the layout conversation. Put time next to width, height, and depth, and you cannot quietly crop the previous answer out of the screenshot. The [Decision Flow](/demos/instruction-flow/) demo shows one install path in those layouts, with a suggested path left faded until each step is confirmed.
