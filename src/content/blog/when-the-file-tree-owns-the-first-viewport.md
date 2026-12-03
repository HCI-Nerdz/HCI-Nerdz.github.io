---
title: "A visitor-first GitHub repository homepage"
description: "Open a GitHub repository and the first screen is mostly a file list, plus empty sidebar boxes for Releases and Packages. The README, which explains what the project actually does, sits below the fold."
pubDate: 2026-08-08
tags: ["github", "product-representation", "progressive-disclosure", "discoverability", "attention"]
image: ../../assets/article-thumbs/when-the-file-tree-owns-the-first-viewport.svg
---

Most people who land on a GitHub repository are not there to publish a release. They are visitors: readers, evaluators, maybe future contributors. The page still behaves like a maintainer console that happens to be public.

Empty **Releases** and **Packages** boxes keep their spots in the sidebar even when nothing is published. "No releases published" is a setup prompt for the owner, not useful information for a visitor. The About column often repeats stars, watching, and forks that are already in the header, and adds a **Readme** jump that is redundant when the README is right there and misleading when there is none. Above all, the **file browser takes up the first screen**. The project explanation waits underneath a directory listing that owners already know how to reach under Code.

That puts maintainer concerns ahead of the people arriving later, much like [when the UI hides what counts](/blog/when-the-ui-hides-what-counts/).

I filed this upstream as [Repo homepage should be visitor-first…](https://github.com/orgs/community/discussions/204347). Outside GitHub, Anish made a related case in early 2026: [GitHub Needs a Meaning First Makeover](https://anish95.medium.com/github-needs-a-meaning-first-makeover-in-2026-d3fb4d42e27d).

## What visitors actually need

The first screen has a limited budget. Progressive disclosure is on the [principles](https://hci-nerdz.github.io/docs/hci-nerdz/principles/) list for a reason: show what people came for first, and reveal extra controls when asked.

Two changes work together here:

1. **Hide empty sidebar sections by default.** Only show sections that have real content. Keep the useful baseline when present—description and topics, website, Activity, Contributors—alongside Pin, Watch, Fork, and Star in the header. Owners still need a way to *add* Releases and Packages, without leaving permanent "none yet" placeholders up for everyone else.
2. **Put README before the file tree.** Use sticky secondary tabs—**README** | **Code**—defaulting to README when one exists, or put the README above a collapsed or lower file tree. Switching to the files stays one click away, and the project explanation stops sitting under a directory listing.

Neither change removes Releases or Packages when a repo uses them, and neither hides owner controls from owners. Only what shows up by default changes for visitors.

## Owner affordance without visitor tax

Empty space in the sidebar does not need to look broken. It can stay quiet until a maintainer hovers over it.

A small `+` / **Add section** control on hover opens a short list of sections the owner can add. Hovering an item expands a one-line explanation ("Releases — publish versioned binaries and notes"). That keeps onboarding available for maintainers without putting setup prompts in front of every visitor.

If a repo has no README, drop the **Readme** link from About.

## Mockups

Each step builds on the previous one, using a repo with no releases or packages where the empty boxes take up the most space.

**Current** — empty Releases / Packages and files-first layout:

![Current GitHub repo page showing empty Releases and Packages](/images/github-repo-visitor-first/current-github-repo-page.png)

**Proposed** — README first; empty sections hidden; owner `+` control:

![README-first layout with minimal sidebar](/images/github-repo-visitor-first/poc-readme-first-minimal-sidebar.png)

**Same layout** — hover `+` → add sections with brief descriptions:

![Sidebar hover add-section menu cropped](/images/github-repo-visitor-first/poc-sidebar-hover-add-sections.png)

**Code tab** — file browser when you want it; minimal sidebar retained:

![Code tab showing file browser with minimal sidebar](/images/github-repo-visitor-first/poc-code-tab-files.png)

Users already work around this with extensions like Refined GitHub and GitHub-Defreshed. Those workarounds show how many people want a calmer page, even though visitors should not need an extension to get a sensible default.

## Where to go next

Recipes and the full non-goals list are in the docs:

- **Docs** — [Visitor-first repo homepage](https://hci-nerdz.github.io/docs/hci-nerdz/visitor-first-repo-homepage/)
- **Upstream** — [Community discussion #204347](https://github.com/orgs/community/discussions/204347)

GitHub can hide empty sidebar sections without waiting on a full layout rewrite, and default to README | Code tabs (or README above the tree) whenever a README exists.
