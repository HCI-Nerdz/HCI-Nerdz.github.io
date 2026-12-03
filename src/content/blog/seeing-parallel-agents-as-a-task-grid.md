---
title: "Seeing parallel agents as a task grid"
description: "When twelve repo jobs run at once, a single chat scroll buries their status under repeated updates. A task grid with status indicators and per-job forks lets you monitor concurrent work without digging through the transcript."
pubDate: 2026-08-28
draft: false
tags: ["ai-assistants", "project-inbox", "attention", "scoped-ux", "actor-model", "cursor"]
image: ../../assets/article-thumbs/seeing-parallel-agents-as-a-task-grid.svg
---

Run a batch of twelve repo jobs in Cursor at the same time and watch what happens to the transcript. The bot reports **9 of 12 running**, blocked on `openshellorg/prohelp#1`, `libmir/asdf#30`, and `atilaneves/unit-thr…`. A minute later it prints **9 of 12 running** again, then again. A Done card for **Merge docs#3 onto main** slides past, followed by the exact same Done card a screen later, with a paragraph about Bitwarden permissions you already read twice floating somewhere above it.

The jobs are running in parallel, yet the UI forces every status update onto one chronological conveyor belt.

![Serialized multi-repo updates in one chat scroll](/demos/project-inbox/serialized-wall.png)

## An inbox built for running jobs

**Project inbox** gives an agent harness a live task grid and progress monitor in place of another chronological message list.

Each card represents one parallel job with a title, status dot, and one-line summary. Cards live in their own scroll region above or beside the coordinator chat. Clicking a card opens its fork (only the lines that pertain to that job) so you never have to dig through the main transcript.

Those forks are strictly a UI view. On disk, the harness still keeps one append-only thread and **routes** lines to cards by topic. Storage stays simple while concurrent jobs appear side by side.

## Why artifacts were not enough

Some harnesses already render Done blocks and Open-in-Cursor buttons. Those help, except they still land inside the historical scroll. When twelve jobs run concurrently, Done cards turn into scattered breadcrumbs you have to triangulate backward past repeated aggregate headers.

Artifacts answer "here is a finished result," while leaving "where are all my jobs **right now**?" unanswered. The inbox grid keeps that live overview permanently in view.

## Chapters when coherence breaks

Long parallel runs inevitably shift mid-flight. A blocked CLA on repo A changes what repo B should do, the user reframes the goal, or three cards finish while two new ones spin up.

**Chapters** freeze the grid layout at each phase boundary. Chapter 1's card positions stay inspectable even after you move into Chapter 2, and only tasks that change in the new phase populate the fresh snapshot. You keep full history without pretending a single endless scroll still matches what is happening.

When you click **Start next chapter** in the demo, the grid re-issues an immutable snapshot for the new phase while the main thread continues carrying the coordinator conversation.

## Actor mailboxes without pretending isolation

Each task publishes a **mailbox summary** (latest status, blockers, and repo slug) that sibling tasks can read when they initialize. Workers can see that `docs#3` finished or that `openshellorg` is waiting on a CLA without pulling each other's full fork transcripts.

An optional **wait graph** lets task B declare a dependency on task A, so the harness blocks or warns if B's model call tries to analyze partial output from A. Sharing state through explicit messages keeps concurrent work coordinated inside one workspace instead of forcing twelve separate chat windows.

DevCentr's lightweight harness handles routing and storage, while this essay and the docs define the attention surface. See [DevCentr — Project inbox](https://docs.devcentr.org/agent-rules/project-inbox.html) for `PROJECT_INBOX` variables.

## Grounded tokens inside forks

[Grounded tokens](/blog/making-model-assumptions-transparent/) track *how a span was produced* inside a message, and project inbox tracks *which job a message belongs to* across the session. Used together, the grid tells you **which card to open** while provenance tells you **whether to trust the slug** once you look inside.

## What you should feel in the demo

1. **Grid first:** four distinct cards instead of four copies of the same Done step.
2. **Click a blocked card:** the localized fork separates CLA, permission, and external-repo blockers without noise from the other eleven jobs.
3. **Toggle serialized mode:** watch the interleaved wall of chat return so the contrast with today's default is immediate.
4. **Chapter bar:** start Chapter 2 to see the layout re-issue while the earlier chapter stays available in the selector.

## Open questions (tell us if we missed one)

* Should wait-graph violations hard-block or only warn when a task reads stale sibling state?
* Should users be able to pin cards manually, or should the harness own chapter layouts completely?
* When multiple top-level coordinators write to the same mailbox paths, at what point does a strict hierarchy stop fitting?

We are starting with a hierarchical coordinator and inbox first; the storage layout already supports many-to-many routing once the UX catches up.

## Where to go next

- **Demo:** [Project inbox desk](/demos/project-inbox/)
- **Docs:** [Project inbox](https://hci-nerdz.github.io/docs/hci-nerdz/project-inbox/)
- **Harness:** [DevCentr project inbox](https://docs.devcentr.org/agent-rules/project-inbox.html)
- **News:** [Project inbox added to the repertoire](/news/project-inbox-added-to-repertoire/)
- **Related:** [Persisting agent work as a node graph](/blog/persisting-agent-work-as-a-node-graph/)
