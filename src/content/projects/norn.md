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
order: 7
tagline: "How many drafts do I have?"
links:
  github: https://github.com/dbtlr/norn-next
facts:
  - label: Query
    value: "norn count --vault notes --by status --eq type:article"
    mono: true
  - label: Draft
    value: "6 articles"
  - label: Published
    value: "12 articles"
  - label: Missing status
    value: "1 article to check"
demo: "An example article collection"
---

## A missing field is an answer too

The new version of Norn groups articles with a missing status separately. I can spot a gap in the data before I trust the count. This rewrite is still in development.
