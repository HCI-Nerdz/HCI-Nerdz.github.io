---
title: "Grounded tokens: marking what an AI looked up vs. what it guessed"
description: "Inline underlines that distinguish verified facts from model guesses in AI chat, complete with an essay, docs, and a real fork-name case study."
pubDate: 2026-08-28
draft: false
tags: ["ai-assistants", "repertoire", "demos", "docs", "grounded-tokens"]
image: ../../assets/article-thumbs/grounded-tokens-added-to-repertoire.svg
---

We've published **grounded tokens**, a visual provenance pattern for AI assistant responses. Instead of rendering verified lookups and unverified guesses in identical confident prose, key spans carry their origin right in the text so you can spot an assumption before it derails a task.

Guessed values get a dashed warm underline; researched values get a solid cool underline with the source shown on hover. The interactive demo walks through a real fork-naming mix-up (`AMDphreak/clients` vs. `AMDphreak/bitwarden-clients`) where a single unverified assumption cost multiple turns.

- **Essay:** [Making model assumptions transparent](/blog/making-model-assumptions-transparent/)
- **Docs:** [Grounded tokens](https://hci-nerdz.github.io/docs/hci-nerdz/grounded-tokens/)
- **Demo:** [Grounded tokens desk](/demos/grounded-tokens/)
