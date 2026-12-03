---
title: "When 'non-technical' products lie"
description: "Tools marketed for non-technical users break their own promise when publishing a page requires digging through CSS hierarchies, plugin conflicts, and hidden modes."
pubDate: 2026-08-01
tags: ["accessibility", "workflows", "heirloom"]
image: ../../assets/article-thumbs/when-nontechnical-products-lie.svg
---

Sit down to update a page in a CMS marketed "for non-technical users," and before long you are sorting out Pages versus Posts, untangling conflicting theme and plugin settings, inspecting CSS hierarchies, and hunting down tribal knowledge just to get text published cleanly. Calling a tool non-technical is a promise about cognitive load, and that kind of workflow breaks it.

That gap is the core of the WordPress critique on [ryanjohnson.website](https://ryanjohnson.website/). The marketing promises effortless publishing, while the actual UI splits one simple job across competing concepts that refuse to fit into a coherent mental model. When someone gets stuck there, the fault lies with how the product represents the work.

## Write. Publish. Done.

[Scribe](https://github.com/AMDphreak/scribe) is built around the opposite premise: let an author edit Markdown or AsciiDoc inside a static site repository without dragging Git workflows, Markdown dialect quirks, and the command line onto the critical path. Its guiding bar is simple: *Write. Publish. Done.*

Designing for non-technical users still leaves room for power; it just keeps the primary path aligned with the job the person actually showed up to do.

## Docs that match how we work

OpenShellOrg's news voice and DevCentr's docs culture come at the same principle from the authoring side. Documentation stays honest when it lives right next to the work instead of drifting off into a separate marketing brochure. Choosing Diátaxis structure, AsciiDoc, Antora, and Valentus keeps docs connected to the product as an active surface rather than an abandoned archive.

DevCentr's notes on [Literate Programming](https://docs.devcentr.org/general-knowledge/explanation/literate-programming.html) push that same intent-first clarity into code and technical writing. Once a surface stops explaining itself honestly, users are forced to guess, and that is where products start misleading people.

## Web complexity tax

[Understanding Web Dev for Systems Developers](https://ryanjohnson.website/understanding-web-dev-for-systems-developers/) lays out why modern web stacks feel so hostile to KISS: stacked languages, framework inversion of control, and jargon that hides what the machine is actually doing. That essay targets systems engineers trying to orient themselves, yet the human-factors problem is identical: every extra language and tool forced onto the critical path piles cognitive overhead onto someone who only wanted to publish a page.

## Practical rule

If your marketing claims "anyone can use this," the very first screen should back that up. Progressive disclosure works well for tucking away advanced controls, as long as it never buries the core job.
