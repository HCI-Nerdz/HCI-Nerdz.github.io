---
title: "Attention is not inventory"
description: "Software that spends your attention for you is disrespectful. Why HCI should treat human cognitive budget as a hard design constraint."
pubDate: 2026-08-01
tags: ["attention", "ethics", "cognitive-load"]
image: ../../assets/article-thumbs/attention-is-not-inventory.svg
---

Open a modern app to check one thing, and half the interface is engineered to keep you from leaving: red notification badges, autoplay feeds, variable-reward loops, and dark-pattern nudges. As argued in [Vision](https://ryanjohnson.website/vision/), much of the software industry survives by hijacking attention through dopaminergic reward pathways and selling usage habits to whoever wants to steer market decisions. That behavior sits at the core of the business model rather than showing up by accident.

> Our greatest assets in life are our brains, so software that spends our attention for us and abuses our brains' memory spans is very disrespectful.

Every design choice we make starts from that premise.

## Cognitive compatibility as a design requirement

Good end-user software stays out of your way until you need it, and good developer tooling keeps cognitive overhead low. Programmers are users too, and in engineering work the scarce resource is the programmer's time and creativity, far more than the computer's processing cycles.

When tools ignore human limits, we burn hours "keeping up with the Kardashians" of churning toolchains, constant notifications, and engagement loops. It forces a real, uncomfortable question:

> Are we programming the computers, or are they programming us?

## Complexity as a uniqueness failure

A lot of what feels like "complexity" in software is really unnecessary uniqueness. Vision frames it directly: things that behave similarly shouldn't be presented in wildly different ways. Consistent rules give the human mind reliable places to store habits and expectations. When every screen or CLI invents a fresh dialect for the exact same task, it taxes working memory for no benefit.

That is why HCI Nerdz focuses on three practical standards:

- Progressive disclosure instead of dumping walls of options on screen at once
- Consistent affordances across features that do similar jobs
- Clear visual signals (severity, success, theme) so people don't have to guess what the interface is telling them

## Heirloom software

The homepage principles on [ryanjohnson.website](https://ryanjohnson.website/) come down to craft: treat UX as a primary requirement in any technical system, be kind to your future self, remember that every developer started out as a user, and leave behind maintainable *heirloom* software that a newcomer can actually read and understand.

Respecting user attention and writing heirloom code are two sides of the same responsibility. One protects the person using the software today; the other protects the person who has to read, debug, or extend it years from now.

## Where this lives across our projects

- **HCI Nerdz:** surfaces, themes, dialogs, IDE chrome, and product representation
- **OpenShellOrg:** shells and CLIs that stop forcing stdout to act as both a data pipe and a UI canvas, paired with progressive help budgets
- **DevCentr:** environments and toolchain management so practitioners spend less time fighting accidental complexity

We keep these projects separate on purpose so each one can tackle a distinct layer of the problem cleanly.
