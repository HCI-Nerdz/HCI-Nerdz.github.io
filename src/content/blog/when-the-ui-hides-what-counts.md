---
title: "When the UI hides what counts"
description: "GitHub search already supports commenter: and involves:, yet the Issues and PRs filter bar only puts Author and Mentions in the dropdowns. Hiding working capabilities behind raw syntax misrepresents how people actually use a product."
pubDate: 2026-08-01
tags: ["discoverability", "surfaces", "product-representation"]
image: ../../assets/article-thumbs/when-the-ui-hides-what-counts.svg
---

Half the "missing feature" issues I end up filing are for capabilities the software already supports. Search already indexes the field, or the underlying config file already accepts the option, yet nothing in the interface tells ordinary users it exists. Leaving a working capability buried in query syntax or raw JSON does more than add friction. It distorts *product representation*, quietly signaling which forms of involvement, success, and configuration the product treats as first-class.

## When commenting gets buried behind search syntax

GitHub's Issues and Pull Requests filter bars put Author, Label, Assignee, and Mentions right in the top dropdowns. They leave out Commenter and Involves, even though `commenter:` and `involves:` already work in search and are documented.

Commenting is how most people participate in projects they do not own. An @-mention is passive (someone else tagged you), whereas commenting is active work you chose to do, making it a far better proxy for real participation. Putting Mentions in the dropdown while hiding Commenter behind query syntax teaches users that authorship and pings count, while discussion replies stay second-class unless you happen to know the search grammar.

I wrote this up for GitHub's community forum as [Add Commenter (and Involves) to Issues/PRs filter dropdowns](https://github.com/orgs/community/discussions/202870). The closing line still holds:

> The bug is discoverability and product representation, not missing backend search.

## Settings GUIs that drift from the file

The same disconnect shows up in code editors. When a settings UI hides language overrides or offers no jump-to-JSON link for the key it claims to edit, trust breaks down between the GUI and the actual configuration file. Schema autocomplete while editing JSON helps once you already know what to type, yet it still leaves extensions without a discoverable settings surface, which is why I asked Zed for an [extension settings UI](https://github.com/zed-industries/zed/issues/60647) beyond raw `settings.json`.

## What HCI Nerdz takes from this

If the backend can already answer the question, the first-class UI should ask it:

- **Parity of affordances:** if Mentions gets a dropdown, Commenter should get one too.
- **Clear severity and exit codes:** help output is a success path, and warnings should never dress up like errors.
- **Theme and preview fidelity:** embedded surfaces should inherit the host theme instead of dropping a bright light panel into a dark room.

For the broader ethical frame (attention, cognitive overhead, and heirloom software), see the [Vision](https://ryanjohnson.website/vision/) essay and our [philosophy](/philosophy/) page. For progressive CLI help that avoids dumping walls of text, see our sibling org [OpenShellOrg](https://opensh.org/).
