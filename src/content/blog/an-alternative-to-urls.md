---
title: "An alternative to URLs"
description: "Readable URLs are great for people, not as the only machine address. How content hashes, mutable pointers, and reverse consumer graphs keep renames from breaking everything."
pubDate: 2026-08-11
draft: false
tags: ["architecture", "ndn", "cas", "devx", "labels-versus-wires", "connectome-fs", "url"]
image: ../../assets/article-thumbs/an-alternative-to-urls.svg
---

Move a documentation page from `/docs/v1` to `/docs/v2` and watch how fast things break. Every README, CI config, blog post, and downstream repo that copied the string now points at a 404. The web taught us a bad habit: treating a human-readable path as the canonical identity of the thing itself. Pretty URLs work well for people typing or sharing a link, and they work terribly as the sole address for software systems.

For the day-to-day symptom of this problem, see [URLs are brittle. Let's fix that](/blog/broken-links-after-a-url-rename/) and try the [interactive workbench](/demos/an-alternative-to-urls/). This post looks at why it keeps happening and what we can layer underneath URLs instead. Full diagrams and the treatment ladder live in the docs: [An alternative to URLs](https://hci-nerdz.github.io/docs/hci-nerdz/an-alternative-to-urls/).

<img class="concept-icon" src="/images/an-alternative-to-urls/icon.svg" width="168" height="128" alt="Hash core with detachable /docs/api label" />

## Two separate naming problems

When people talk about replacing URLs, they often mash two distinct problems together.

**Named Data Networking (NDN)** and similar information-centric networks target *location*. You fetch data by name without tying the request to a specific host IP (Dr. Lan Wang's Networking Research Lab at the University of Memphis is one prominent group in that NSF-backed research space). An NDN router cares whether it can satisfy an Interest packet from a nearby cache. It will not rewrite your Markdown when `/docs/v1` becomes `/docs/v2`, because as far as the network is concerned, those are simply two different names.

**Application reverse-dependency tracking** targets the *semantic life cycle*: when a symbol, path, or doc slug changes, who actually breaks? Tools like Kythe and Sourcegraph graphs, OpenRewrite recipes, Unison's content-addressed definitions, and even a humble producer-maintained `CONSUMERS.md` all work at this layer.

<img data-themed-svg src="/images/an-alternative-to-urls/application-vs-network-naming/application-vs-network-naming.svg" alt="Application graph and network delivery remain separate naming layers" />

Those two layers are architecturally independent, yet they reinforce each other in practice. Stacked cleanly instead of conflated, they let users stop worrying about both where a resource lives and what label it happens to carry this month.

## The stack

A resilient addressing model separates stable identity from mutable human names across four layers:

1. **Content-addressed identity (CAS):** Bind references to `hash(bytes)` (or a stable graph node ID). Moving or renaming identical content leaves fetches intact because $Hash(Bytes_{old}) = Hash(Bytes_{new})$.
2. **Mutable human pointer:** Resolve a readable semantic name to the *current* hash when content changes. Without this layer, CAS locks you to $v1$ forever because $Hash(Bytes_{v1}) \neq Hash(Bytes_{v2})$.
3. **Reverse consumer graph:** Have producers record who still holds the readable names (for example in `CONSUMERS.md`). Automated tools and coding agents can search those known trees directly instead of guessing across repositories.
4. **Absorb layer:** Keep HTTP redirects, Antora aliases, and "cool URIs don't change" discipline in place. On today's IP web, you still need a safety net at the edge.

<img data-themed-svg src="/images/an-alternative-to-urls/content-identity-resolution-stack/content-identity-resolution-stack.svg" alt="Consumer identity stack with hashes, mutable pointers, metadata, and reverse consumers" />

Unison shows what this looks like for *code* identity. [connectome-fs](https://github.com/connectome-fs/connectome-fs) aims for the filesystem and association layer underneath multiple languages and non-code artifacts, where the graph holds the source of truth and familiar paths are just projections over it.

## What you can do today

Until content-addressed storage is standard plumbing, a few habits cut down the damage:

- Prefer aliases over in-place renames for any public route.
- Keep the reverse-dependency list on the producer side.
- Record the coupling type (package import, URL, Antora xref, or secret name) so updates know what kind of break to expect.
- Point scripts and agents at that list to scan consumer trees and open PRs.
- Keep redirects alive permanently.

Pretty URLs can stay right where they are for humans. They just shouldn't be the only address the rest of the system knows how to follow.
