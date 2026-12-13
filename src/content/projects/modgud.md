---
name: Modgud
icon: /illustrations/modgud.svg
blurb: "Modgud lets me approve a chat app’s connection to an MCP tool running on my machine."
description: |
  My drafts live in a folder of Markdown files on my Mac. Norn can count them from the command line, but the chat app on my phone can’t run that command.

  Modgud lets the chat app ask Norn for the count. I approve the connection with a pairing code, and Norn still runs where my notes live.
short: MCP access
lang: TypeScript
status: early
order: 10
tagline: "Can I ask Norn from my phone?"
links:
  github: https://github.com/dbtlr/modgud
demo: "Example connection to Norn"
facts:
  - label: "In the chat"
    value: "How many articles are still drafts?"
  - label: "On my machine"
    value: "Norn counts articles marked as drafts."
  - label: "Back in the chat"
    value: "You have 6 drafts."
---

## What I can approve

Today, an approval covers one service, like Norn. I’m working on per-caller grants so I can choose which tools each client can use and when its access expires.
