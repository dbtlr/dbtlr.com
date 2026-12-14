---
name: Loom
icon: /illustrations/loomcli.svg
blurb: "Build a CLI that people can read, scripts can filter and agents can call as an MCP tool."
description: |
  I kept writing the same help screens, tables and error messages for every command-line app. I built Loom so I could define a command once and choose how people and agents use it.

  Take Mimir’s project overview. At my terminal I get a summary. In a pipe I get JSON, so an agent can pull out just the task IDs without looking up a format flag.
short: Agent-first CLIs
lang: TypeScript and Rust
status: active
order: 5
tagline: "One command, two views"
links:
  github: https://github.com/dbtlr/loomcli
facts: []
demo: "Loom’s light and dark terminal examples and recorded output from Mimir’s Aurora demo"
---

## One rule in three places

In Loom’s jsonkit example, the indent option accepts integers from 0 to 8. If I change that range in the command definition, the CLI enforces it, the manifest describes it and the MCP tool advertises it to agents.

[See the project behind the overview in Mimir](/projects/mimir/).
