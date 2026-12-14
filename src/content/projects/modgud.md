---
name: Modgud
icon: /illustrations/modgud.svg
blurb: "I use Modgud to let the Claude app on my phone ask Norn about the notes on my Mac."
description: |
  My drafts live in a folder of Markdown files on my Mac. When I’m away from my desk, I want to ask how many I have left to finish.

  Modgud connects the Claude app on my phone to Norn, the tool that searches those files. I approve the connection with a pairing code. Norn runs on my Mac and sends the result back to Claude.
short: MCP access
lang: TypeScript
status: early
order: 10
tagline: "A question for my Mac"
links:
  github: https://github.com/dbtlr/modgud
demo: "Asking Claude about my drafts"
facts:
  - label: "In the Claude app"
    value: "How many articles are still drafts?"
  - label: "On my Mac"
    value: "Norn counts the articles marked as drafts."
  - label: "Back on my phone"
    value: "You have seven drafts."
---

## What I can approve

Today, an approval covers one service, like Norn. I’m working on letting each client have its own list of tools and an expiration date.

The seventh draft is [the article Norn found with no status](/projects/norn/).
