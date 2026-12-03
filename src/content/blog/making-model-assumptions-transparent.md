---
title: "Making model assumptions transparent"
description: "AI chat interfaces print unverified guesses and tool-checked facts in the exact same confident text. Marking provenance directly on repo names, paths, and config keys lets you catch an assumption before it wastes three turns."
pubDate: 2026-08-28
draft: false
tags: ["ai-assistants", "grounded-tokens", "provenance", "product-representation", "attention", "cursor", "trust"]
image: ../../assets/article-thumbs/making-model-assumptions-transparent.svg
---

When an AI coding assistant writes a repo slug, file path, version number, or config key, the chat transcript gives you no way to tell whether it **looked that value up** or **filled in a plausible blank**. The harness usually knows which tool calls ran and what came back, yet the UI prints every token with the same typographic confidence. When an interface hides how a claim was produced, you only learn whether to trust it after something breaks.

## A familiar failure

In one real session updating a Bitwarden fork onto `main`, the agent announced it was retrying **AMDphreak/clients**, failed again on **AMDphreak/clients**, and finally checked whether the fork was actually there. Only after wasting several turns did it admit the repository was **AMDphreak/bitwarden-clients**.

The naming guess itself is understandable. Upstream is `bitwarden/clients`, and forks often keep the short name. The real failure belongs to the interface: nothing on screen separated a guess from a verified lookup until the apology paragraph arrived.

![Cursor agent chat: heuristic AMDphreak/clients versus researched AMDphreak/bitwarden-clients](/demos/grounded-tokens/case-study-fork-name.png)

## What transparent output looks like

**Grounded tokens** place inline markers directly on high-stakes spans in assistant output (repo slugs, paths, version numbers, config keys) to show how each value entered the response:

- **Heuristic:** filled by pattern, analogy, or default; not verified yet
- **Researched:** confirmed by tool output, a file read, an API response, or a crawl
- **Corrected:** a former heuristic explicitly replaced after verification fails

Two spans in the same sentence can carry completely different epistemic weight, and the UI should express that difference *in the tokens* instead of waiting for a later "sorry, I meant..." line. Underneath, the metadata pipeline tracks **provenance**; grounded tokens are the visual layer people actually see.

## Why chat feels trustworthy when it is not

Desktop interfaces have long made risky or distinct states visually obvious. Red delete buttons, disabled fields, and lock icons offload policy from working memory so you do not have to reconstruct safety rules from uniform chrome.

Agent chat inverted that habit. Even though the harness sees every tool call, retry, and HTTP status code, the transcript flattens every token into plain prose with equal weight. That forces you to act as a human diff engine, auditing each slug to guess whether GitHub was queried or the model extrapolated from upstream naming.

Having to verify every identifier by hand is the same problem described in [attention is not inventory](/blog/attention-is-not-inventory/) and [when the UI hides what counts](/blog/when-the-ui-hides-what-counts/): the harness already knows what it checked, and the chat UI hides that fact.

## Visual language

| Class | Encoding | Role |
| --- | --- | --- |
| Heuristic | Dashed warm underline | Flag guesses first so they stand out |
| Researched | Solid cool underline; hover for source | Quiet default; reveal source on demand |
| Corrected | Struck heuristic + researched replacement | Show the upgrade inline alongside any prose correction |

Underline *style* carries the primary meaning rather than color alone, with warm versus cool tones reinforcing the cue for sighted users. Guesses should stand out far more than verified facts: people need early warning on assumptions, while decorating every confirmed span just adds noise.

## What changes in the fork-name scene

With grounded tokens enabled, the first **AMDphreak/clients** shows up as **heuristic** while the agent hammers a slug that does not exist. You can interrupt before turn three: "that name is dashed; did you look?"

Once `gh repo view` succeeds, **AMDphreak/bitwarden-clients** carries a **researched** mark, so the correction lives in the tokens themselves alongside the prose. Toggling provenance off drops you back to today’s uniform confidence, which works well as a before-and-after contrast even though it should never be the default.

## For product teams

If you ship agent UI in Cursor or any other host:

1. **Lead with minutes lost** rather than tokenizer plumbing when making the case internally.
2. **Ship a thirty-second replay before the RFC.** The fork-name scene is the spec.
3. **Default to loud heuristics and subtle researched marks.** Catch assumptions early without turning every verified token into a trophy.
4. **Build accessibility in from day one:** include `aria-description`, a legend, and underline patterns that work without relying on color alone.

This essay, the [docs topic](https://hci-nerdz.github.io/docs/hci-nerdz/grounded-tokens/), and the [interactive demo](/demos/grounded-tokens/) tell one story from three angles, so pick the entry point that matches your role.

## Where to go next

- **Docs:** [Grounded tokens](https://hci-nerdz.github.io/docs/hci-nerdz/grounded-tokens/)
- **Demo:** [Detecting AI lies](/demos/grounded-tokens/)
- **Literature:** [cursor-seed-2026-08-28](https://github.com/HCI-Nerdz/docs/blob/main/literature/grounded-tokens/cursor-seed-2026-08-28.md)
