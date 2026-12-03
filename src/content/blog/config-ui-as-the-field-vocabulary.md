---
title: "Showing every valid key in a config UI"
description: "A config file only lists the keys someone wrote down, leaving every unset option invisible. A useful config UI reads the schema and shows the full set of valid fields, including defaults."
pubDate: 2026-08-17
draft: false
tags: ["settings", "config", "schema", "field-discovery", "product-representation", "dconf"]
image: ../../assets/article-thumbs/config-ui-as-the-field-vocabulary.svg
---

Open a `terraform.tfvars` file and you might only see two keys: `region` and `environment`. The rest of the module's inputs (the ones reused across every stack you have ever copied) live somewhere else: in `variables.tf`, in the provider schema, or in last quarter's example file that someone already deleted. The file shows what was saved, while saying nothing about what you are *allowed* to save.

The same blind spot turns up in INI, YAML, TOML, SDLang, `cfg`, and JSON files. Knowing a file's syntax tells a UI nothing about its vocabulary. To build a real settings form, the tool needs a second source describing types, enums, defaults, and a short explanation of what each key does. Without that schema, a generic config GUI can only echo back the two keys already sitting on disk.

![Sparse config text on the left; schema-backed settings rows including unused fields on the right](/images/uniconfig/config-vocabulary-split.png)

## Settings as a shared field list

Where [Making settings follow the activity](/blog/making-settings-follow-the-activity/) asks *where* a settings surface should sit relative to work, this is the companion question: *what keys can that surface even show* when the underlying artifact is a file authored by another team?

Desktop environments already solved this for apps that opt into their ecosystems. On GNOME, shipping a `.gschema.xml` lets `dconf-editor` display keys an application has never written to disk. KDE's KConfigXT sets up the same contract in XML, and Windows ADMX templates generate Group Policy UI straight from a catalog. In code editors, developers get SchemaStore plus hover docs, which helps with autocomplete while typing, though it stops short of giving you a real Control Panel.

None of those systems will open a `terraform.tfvars`, a `.gitconfig`, and a `dub.sdl` with the same widgets, then remember the file path after you edit it. Prior tools each grabbed one piece of the puzzle: Elektra built a hierarchical mount, Augeas mapped configs under `/files/etc`, and JSON Schema form builders render ad-hoc forms on the fly. A durable solution combines all three pieces into one stack: **storage plugins, a schema catalog, and one panel**.

![Three planes: file formats at the bottom, schema catalog in the middle, generic panel on top](/images/uniconfig/config-three-planes.png)

## Schema minus instance

The most helpful default view shows the schema minus what is already written to the file: unset optional fields listed in muted type with a toggle to include them. That way you can discover `user.email` in `.gitconfig` the same way `dconf-editor` reveals GNOME keys still sitting at their defaults.

Some formats still push back. Arbitrary maps (`tags = { anything: anything }`) remain awkward in flat forms, and full HCL *programs* require domain-specific adapters rather than forcing edge cases into the plain INI path. For the schema profiles themselves, SDLang makes a practical carrier because metadata lives cleanly in the format without relying on comment hacks that JSON never standardized.

Dev-Centr is shipping this architecture as **UniConfig Config Panel**, built with a D library for the tree, a dlangui desktop frontend for the panel, and SDLang profiles matched by glob. The toolkit itself is secondary. The real shift is treating a format's full field vocabulary as part of the UI rather than limiting people to whatever the previous editor happened to type.

Docs: [UniConfig](https://docs.devcentr.org/uniconfig/). Record: [Config files get a Control Panel](https://devcentr.org/news/2026-08-17-config-files-get-a-control-panel).
