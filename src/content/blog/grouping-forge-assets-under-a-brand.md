---
title: "Grouping forge assets under a brand"
description: "GitHub gives you organizations and repositories, then spends the word Projects on issue boards. Anyone running multiple product families under one brand ends up faking the missing container layer."
pubDate: 2026-08-09
draft: false
tags: ["schema", "github", "information-architecture", "product-representation"]
image: ../../assets/article-thumbs/grouping-forge-assets-under-a-brand.svg
---

Try organizing more than one product line on GitHub and you hit a structural wall fast. The platform stops at user or org → repository, then bolts on a feature called **Projects** that means issue boards and tables rather than a real container for a body of work. Most teams naturally organize software in deeper layers (**ecosystem brand → product family → repository → working set**), and without that middle tier, assets end up scattered under the wrong roofs.

## The layers people already use

| Layer | Job | Example |
| --- | --- | --- |
| Super-org / holding brand | Governance, legal, portfolio | Microsoft, Red Hat, a systems lab |
| Focused org / product family | Shared charter, issue gravity, docs hub | VS Code’s orbit, a filesystem substrate org |
| Repository | Versioned artifact boundary | `connectome-fs`, one adapter, one demo |
| Working set | What *you* have open today | Worktree, edition, agent sandbox |

Because the forge refuses to model those middle layers, people fake nesting with org-owned orgs, meta-repos, README maps, and Discord folklore. Microsoft juggling dozens of separate GitHub organizations is just a workaround for a missing container type.

## Why naming and containment are HCI problems

Labels shape what people expect a tool to do. Calling a kanban board a "Project" trips up newcomers who expect a folder for related repos. Without a first-class **family** above individual repositories, maintainers end up choosing between three bad compromises:

* dumping long-term systems work into a personal account, which signals a side project instead of shared infrastructure;
* stuffing every unrelated tool into one developer-tools org until the name means "everything"; or
* minting yet another org and living with duplicated chrome, settings, and permissions.

Contributors pay for that mismatch every day through the wrong notification inboxes, broken footer links, and a muddled mental model of where things belong.

## The missing hierarchy

At minimum, a code forge needs five levels:

1. **Portfolio (super-org):** who stands behind the work
2. **Charter org:** what class of problems this cluster owns
3. **Product / substrate:** the durable public name
4. **Repositories:** shippable, versioned boundaries
5. **Surfaces:** docs, news, demos, and adapters (whether separate repos or site modules)

GitHub’s Projects (v2) sit beside issues without parenting repositories. Topics and lists work as tags rather than containment, and organization nesting stays informal and awkward.

A forge built around how people actually organize work would let a portfolio own charter orgs the way a filesystem owns directories, complete with inherited permissions, default templates, and a browsable tree that matches how teams already talk.

## What we did instead

We put the graph filesystem substrate under its own org, [connectome-fs](https://github.com/connectome-fs), rather than tucking it into a personal account or Dev-Centr product space. Partner orgs (Dev-Centr, OpenShellOrg, HCI-Nerdz) stay lanes of *audience* instead of claiming ownership of the VFS. It is governance by workaround until code platforms grow a super-org type.

Dev-Centr’s practitioner note on the same gap: [When code platforms flatten portfolios](https://devcentr.org/news/2026-08-09-forges-flatten-portfolios).
