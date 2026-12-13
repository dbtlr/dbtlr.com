---
name: Loom
icon: /illustrations/loomcli.svg
blurb: "Build consistent, agent-first CLIs with shared defaults and MCP support."
description: |
  Every new command-line app needed help screens, tables, errors and a way for agents to use it. I wanted the tools to look and behave consistently. I was writing that code over and over.

  Loom is my framework for building agent-first CLIs. It gives people a consistent visual language in the terminal. I set the defaults for pipes once, so agents can chain commands without extra calls to figure out the output format.
short: Agent-first CLIs
lang: TypeScript and Rust
status: active
order: 2
tagline: "I kept building the same toolkit"
links:
  github: https://github.com/dbtlr/loomcli
facts:
  - label: At my terminal
    value: "mimir overview"
    mono: true
  - label: In a pipe
    value: "mimir overview | jq -r '.next.tasks[].id'"
    mono: true
  - label: Through MCP
    value: "The overview tool uses the same command."
demo: "How Mimir uses Loom"
---

## MCP from the same definition

Mimir’s overview prints a readable summary in my terminal and defaults to JSON in a pipe. An agent can ask for just the task IDs in one call. When I opt that command into Loom’s MCP plugin, the plugin generates the tool and its inputs from the same definition.
