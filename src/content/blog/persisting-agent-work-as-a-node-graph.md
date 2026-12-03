---
title: "Persisting agent work as a node graph"
description: "A single scrolling chat thread breaks down when twelve repo tasks run at once and side discussions branch off them. Persisting each task and tangent as its own linked node on disk keeps the real structure intact."
pubDate: 2026-08-28
draft: false
tags: ["ai-assistants", "actor-model", "agentic-ui", "nodes", "attention", "cursor"]
image: ../../assets/article-thumbs/persisting-agent-work-as-a-node-graph.svg
---

Kick off a multi-repo batch in Cursor and the transcript quickly jams together: **9 of 12 running** repeated over and over, duplicate Done cards for **Merge docs#3**, and a paragraph about Bitwarden permissions wedged between two unrelated repo updates.

That mess happens when an agent harness forces separate concurrent workers through one scrolling chat. As soon as a job branches or a conversation drifts onto a side topic, the harness should spawn a child context on disk and link it into a graph.

![Serialized multi-repo updates in one chat scroll](/demos/actor-model-agentic-ui/serialized-wall.png)

## Linear chat is the wrong primitive

Chat products assume a single thread drifts along until the user starts over. Agent harnesses break that assumption constantly:

* A coordinator **discussion** spawns twelve **task** nodes across different repositories.
* A **task** thread wanders into CLA policy, and that tangent belongs in its own spawned **discussion** child instead of cluttering the merge transcript.
* A discussion inside a task spawns additional tasks the moment the user says "also do these three forks."

A longer scroll hides all of those relationships. The actual work has the shape of a **graph**.

## Node = actor

Each **node** acts as a bounded **actor** context with four properties:

* A **type** (`coordinator`, `discussion`, `task`, and so on)
* A disk **address** (`$CHAT_ROOT/nodes/{id}/`)
* **Spawn lineage:** the parent lists its children in `spawned[]`, and each child records `spawnedBy`
* A **mailbox summary** that peer nodes can read without loading the full transcript

*Node* describes its place in the graph; *actor* describes how it runs concurrently alongside everything else.

## Spawn on drift

When the conversation inside node A drifts away from A's topic, the harness creates node B in a strict order:

1. Write B's `meta.json` with `spawnedBy: A`.
2. Append B to A's `spawned[]` and flush A's `meta.json`.
3. Accept new messages on B's `chat.jsonl` only after both metadata writes land.
4. Record a routing marker in A so subsequent messages go to B.

The parent knows the child's name, and the child knows the parent's address. Both links live on disk so they survive beyond an in-memory fork. A spawn can be triggered when the model proposes one, when the user clicks **Spawn tangent**, or when a harness policy catches off-topic discussion inside a task node.

## The task grid is a filtered view

Parallel repo jobs still benefit from a **task grid** with status dots, one-line summaries, and click-through fork chats. Under the hood, that grid is simply a filtered view over the graph (`type=task`).

Discussion nodes may never appear in the grid, yet they still carry critical context: they capture the coordination that happened before tasks were created, or the CLA tangent that branched off cleanly instead of adding noise to a merge log.

## Epochs when coherence breaks

When the mission reframes (a CLA clears, the batch shifts phases, or the user says "forget the last plan"), the harness starts a **new epoch** and freezes the grid layout for the prior one. Earlier epochs remain inspectable without forcing old card positions to fit new work.

This replaces the earlier "chapter" terminology. *Epoch* communicates the same immutability without making the interface sound like an email client.

## Disk is non-negotiable

Every spawn touches the filesystem: `graph.json`, per-node `meta.json`, per-node `chat.jsonl`, and mailbox `summaries/latest.json`. Paying that small I/O cost beats losing lineage whenever a session restarts or the model compacts context.

DevCentr's harness specifies the on-disk schema and `ACTOR_AGENTIC_UI` variables, while HCI Nerdz owns the interface layer (the grid, lineage strip, and spawn controls).

## Grounded tokens inside nodes

[Grounded tokens](/blog/making-model-assumptions-transparent/) track *how a span of text was produced* inside a message, whereas actor-model UI tracks *which node owns the message* across the graph. The two solve orthogonal layers of provenance and are meant to be used together.

## Where to go next

- **Demo:** [Actor-model agentic UI desk](/demos/actor-model-agentic-ui/)
- **Docs:** [Actor-model agentic UI](https://hci-nerdz.github.io/docs/hci-nerdz/actor-model-agentic-ui/)
- **Harness:** [DevCentr — Actor-model agentic UI](https://docs.devcentr.org/agent-rules/actor-model-agentic-ui.html)
- **Prior essay:** [Seeing parallel agents as a task grid](/blog/seeing-parallel-agents-as-a-task-grid/) (covers the grid view; this essay defines the underlying graph)
