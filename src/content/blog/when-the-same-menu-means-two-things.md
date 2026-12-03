---
title: "When the same menu means two things"
description: "When a sidebar item opens a team page in one context and a project page in another, it becomes a hidden mode. Your muscle memory still fires, and sends you to the wrong place."
pubDate: 2026-10-23
tags: ["modes", "spatial-memory", "navigation", "consistency"]
image: ../../assets/article-thumbs/when-the-same-menu-means-two-things.svg
---

I know where things are on screens the way I know where the light switch is in my kitchen. I don't stop to read the label; my hand just goes to the spot. When a menu item stays in that exact spot with the exact same label, yet does a different job depending on a filter set somewhere else on the page, it turns into a hidden mode. Forty years of HCI work explain why modes trigger errors, and spatial-memory research explains why this particular kind hits experienced users hardest.

## The click that went to the wrong room

Vercel's dashboard rolled out a new sidebar this year. It became the default on 26 February 2026, and the [changelog](https://vercel.com/changelog/dashboard-navigation-redesign-rollout) describes "consistent tabs for unified navigations across both team and project levels" and "projects as filters so you can switch between team and project versions of the same page in one click."

On paper that sounds tidy. In actual use, it goes like this: I open a project, get some work done, jump to the team view to check something, and come back. My hand goes straight to the sidebar item I always click. The link hasn't moved and its label hasn't changed, yet what opens is the team-wide version of the page because the project filter is no longer active. Nothing moved on screen, while the meaning of the spot changed based on a control my eyes weren't looking at.

## Why the research calls this a mode

Jef Raskin's *The Humane Interface* (2000) gives the definition I keep coming back to: an interface is modal for a gesture when the state deciding the outcome sits outside your locus of attention, and the same gesture produces different results depending on that state. A sidebar item whose target depends on an out-of-view scope filter fits that definition word for word.

Don Norman's 1981 paper "[Categorization of action slips](https://doi.org/10.1037/0033-295X.88.1.1)" names what happens next. He puts *mode errors* in the class of slips where your intention forms against the wrong state: you execute the right action for one context while the system is sitting in another. Larry Tesler spent much of his career pulling modes out of text editors and wrote about it in "[A personal history of modeless text editing and cut/copy-paste](https://doi.org/10.1145/2212877.2212896)" (2012). Tesler wasn't complaining about aesthetics; modes cause people to trigger actions they never meant to take.

## Why it hurts the people who know the UI best

Experienced users run on spatial memory. Joey Scarr, Andy Cockburn, Carl Gutwin and Andrea Bunt built [CommandMaps](https://doi.org/10.1145/2207676.2207713) (CHI 2012), a flat, spatially stable command layout, and found that experienced users were significantly faster with it than with menus or the Ribbon. A year later, Scarr, Cockburn, Gutwin and Sylvain Malacria [tested how robust that is](https://doi.org/10.1145/2470654.2466430): spatial memory held up when the layout moved or scaled, and broke down when the layout reflowed. Along similar lines, Leah Findlater and Joanna McGrenere [compared static, adaptive, and adaptable menus](https://doi.org/10.1145/985692.985704) (CHI 2004), finding that static menus were significantly faster than adaptive ones and that most people preferred menus they controlled themselves.

Location overloading is an odd case in that literature because the layout stays completely stable. Spatial memory keeps firing at full speed, except now it aims at the wrong function. A reflowed layout at least looks unfamiliar enough to slow you down, whereas an overloaded slot gives you no visual warning that anything changed.

Nielsen's heuristics put the same issue in plain terms. Under [Consistency and standards](https://www.nngroup.com/articles/ten-usability-heuristics/), users should not have to wonder whether different situations or actions mean the same thing. Under recognition rather than recall, users should not have to remember state from one part of the interface while interacting with another. An overloaded sidebar forces me to remember which scope I left the filter in before clicking.

## The fair case for doing it anyway

Screen space is genuinely tight, and Scarr and colleagues open the CommandMaps paper by noting that this constraint is why hierarchical menus exist in the first place. Running two sidebars for two scopes eats room. [Progressive disclosure](https://www.nngroup.com/articles/progressive-disclosure/) also pays real dividends: showing only what the current context needs cuts visual clutter and helps newcomers make fewer mistakes.

Vercel's goal of sharing one navigation structure across team and project views makes sense on paper. What breaks down in practice is hiding the active scope away from the click target. Since Raskin's definition turns on where your attention is, the fix is to put the scope right where your eyes land: inside the item's label, color, or an inline breadcrumb. Otherwise, give each scope its own fixed spot so your hand can learn two distinct locations instead of one location wired to an invisible switch.

I collected the sources, with DOIs, on the docs page [Location overloading](https://hci-nerdz.github.io/docs/hci-nerdz/location-overloading/). The next time a redesign promises "consistent tabs," the question to ask is which state decides what a tab opens, and whether you can see that state when your hand is already moving.
