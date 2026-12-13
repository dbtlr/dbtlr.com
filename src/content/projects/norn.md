---
name: Norn
icon: /illustrations/norn.svg
blurb: "Query and check Markdown notes against rules you define."
description: |
  It sounds like a simple question. In a folder of Markdown files, the answer depends on which notes are articles, what counts as a draft and whether every file follows those rules.

  Norn lets me define the shape of my notes and query the collection from the command line. An agent can ask for a count by status without opening every file in the project.
short: Markdown vaults
lang: Rust
status: early
order: 8
tagline: "How many drafts do I have?"
links:
  github: https://github.com/dbtlr/norn-next
facts: []
demo: "Recorded from Norn using a temporary vault of 25 fictional notes"
---

## A missing field is an answer too

The new version of Norn groups articles with a missing status separately. I can spot a gap in the data before I trust the count. This rewrite is still in development.
