---
title: "A visitor-first GitHub repository homepage"
description: "Open a GitHub repository and the first screen is mostly a file list flanked by empty Releases and Packages boxes, while the README explaining what the project does sits below the fold."
pubDate: 2026-08-08
tags: ["github", "product-representation", "progressive-disclosure", "discoverability", "attention"]
image: ../../assets/article-thumbs/when-the-file-tree-owns-the-first-viewport.svg
---

Click a link to a GitHub repository you have never seen before, and the first screen greets you with a directory listing and two empty sidebar boxes announcing "No releases published" and "No packages published." To find out what the project actually does, you have to scroll past the file tree to reach the README. Most people landing on a repository are visitors evaluating the tool, reading docs, or deciding whether to contribute, yet the homepage still acts like a maintainer console that happens to be public.

Those empty **Releases** and **Packages** boxes hold their sidebar slots even when a repo has never published either one, putting owner setup prompts in front of every reader. Meanwhile, the About column repeats stars, watching, and forks that already sit in the header, and adds a **Readme** jump link that is redundant when a README is right below and misleading when none exists. Above all, the **file browser claims the first viewport**, pushing the project explanation underneath a directory listing that maintainers already know how to open under Code.

Putting maintainer scaffolding ahead of visitors follows the same pattern I wrote about in [when the UI hides what counts](/blog/when-the-ui-hides-what-counts/). I filed this upstream as [Repo homepage should be visitor-first…](https://github.com/orgs/community/discussions/204347), and outside GitHub, Anish made a related case in early 2026 in [GitHub Needs a Meaning First Makeover](https://anish95.medium.com/github-needs-a-meaning-first-makeover-in-2026-d3fb4d42e27d).

## What visitors actually need

The first viewport has a tight attention budget. Progressive disclosure is on the [principles](https://hci-nerdz.github.io/docs/hci-nerdz/principles/) list for a reason: lead with what people came to see, and reveal secondary controls when asked.

Two changes work well together here:

1. **Hide empty sidebar sections by default.** Only render sections that have real content. Keep the useful baseline when present (description, topics, website, Activity, and Contributors) alongside Pin, Watch, Fork, and Star in the header. Owners still need a clear way to *add* Releases and Packages, without leaving permanent "none yet" placeholders up for everyone else.
2. **Put the README ahead of the file tree.** Use sticky secondary tabs (**README** | **Code**) that default to README whenever one exists, or place the README above a collapsed or lower file tree. Browsing files stays one click away, and the project explanation stops sitting beneath a directory listing.

Neither change removes Releases or Packages from repos that use them, and neither takes controls away from maintainers. Only the default visitor view gets calmer.

## Owner affordance without visitor tax

Empty sidebar space stays clean when it remains quiet until a maintainer hovers over it. A small `+` / **Add section** control on hover can open a short list of sections the owner can turn on, with hovering an item expanding a one-line explanation ("Releases: publish versioned binaries and notes"). That keeps onboarding accessible for maintainers without turning every visitor's screen into a setup checklist. And if a repo has no README at all, drop the **Readme** link from About.

## Mockups

Each mockup builds on the previous step, using a repo with no releases or packages where the empty boxes take up the most room.

**Current:** empty Releases and Packages boxes with a files-first layout.

![Current GitHub repo page showing empty Releases and Packages](/images/github-repo-visitor-first/current-github-repo-page.png)

**Proposed:** README first, empty sidebar sections hidden, and a quiet owner `+` control.

![README-first layout with minimal sidebar](/images/github-repo-visitor-first/poc-readme-first-minimal-sidebar.png)

**Hovering `+`:** reveals an add-section menu with brief descriptions for maintainers.

![Sidebar hover add-section menu cropped](/images/github-repo-visitor-first/poc-sidebar-hover-add-sections.png)

**Code tab:** the file browser stays one click away, keeping the minimal sidebar.

![Code tab showing file browser with minimal sidebar](/images/github-repo-visitor-first/poc-code-tab-files.png)

People already patch around this with browser extensions like Refined GitHub and GitHub-Defreshed. Those workarounds show how many users want a quieter page, though visitors should not need an extension just to get a sensible default.

## Where to go next

Recipes and the full non-goals list live in the docs:

- **Docs:** [Visitor-first repo homepage](https://hci-nerdz.github.io/docs/hci-nerdz/visitor-first-repo-homepage/)
- **Upstream:** [Community discussion #204347](https://github.com/orgs/community/discussions/204347)

GitHub could hide empty sidebar sections immediately without waiting on a full layout rewrite, and default to README | Code tabs (or README above the tree) whenever a README exists.
