---
title: "Actor-model agentic UI: persisting agent work as a node graph"
description: "An actor-inspired graph model for agent harnesses, with typed nodes on disk, automatic branching on topic drift, and a live interactive demo."
pubDate: 2026-08-28
draft: false
tags: ["ai-assistants", "repertoire", "demos", "docs", "actor-model", "agentic-ui"]
image: ../../assets/article-thumbs/actor-model-agentic-ui-added-to-repertoire.svg
---

In my brainstorms about how agent harnesses should work, I noticed how closely agentic work resembles the Actor model of computing, so I borrowed ideas straight from it. In the Actor model, individual compute nodes (actors) own their own state, do their own work, and send messages or copies of data to other actors—much like people collaborating in real life. Applying that to AI agents means treating each agent as an actor that does its own thinking and exposes what it needs to peers, backed by a **graph** of nodes persisted on disk.

Each agent is a node in that graph with an explicit type (`discussion`, `task`, `coordinator`, and so on). When work branches, the main coordinator spawns child nodes instead of stuffing every parallel thread back into a single scrolling chat log.

When a conversation drifts off its original job—say a merge thread wanders into CLA policy—that tangent gets spun off into its own child node on disk. Parent and child record each other's address (in memory or on disk) before the child starts running. Sibling agents spawned by the same coordinator can read a compact mailbox summary instead of loading each other's full transcripts.

Parallel repo jobs still render as a task grid with status lights, short summaries, and click-through views into each branch. That grid is simply one view over the underlying graph. Discussion nodes might never show up in the task grid and still matter, because they keep coordination and side tangents organized instead of turning the main feed into noise.

This supersedes the earlier grid-only *project inbox* framing (links to the old topic redirect here). You can read the essay, docs, interactive demo, and DevCentr harness variables below:

- **Essay:** [Persisting agent work as a node graph](/blog/persisting-agent-work-as-a-node-graph/)
- **Docs:** [Actor-model agentic UI](https://hci-nerdz.github.io/docs/hci-nerdz/actor-model-agentic-ui/)
- **Demo:** [Actor-model agentic UI desk](/demos/actor-model-agentic-ui/)
- **Harness:** [DevCentr — Actor-model agentic UI](https://docs.devcentr.org/agent-rules/actor-model-agentic-ui.html)
