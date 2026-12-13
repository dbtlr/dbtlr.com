---
name: Skald
icon: /illustrations/skald.svg
blurb: "Draft commits and pull requests from Git without leaving the terminal."
description: |
  Sometimes I’m just working in a terminal. I’ve staged the change, I’m ready to commit, and I want a first draft without starting a chat with an agent.

  Skald reads the staged diff and suggests commit messages I can flip through. For a pull request it uses the changes across the branch and the commit history to draft a title and description.
short: Git workflow
lang: Rust
status: active
order: 9
tagline: "Start with the diff"
links:
  github: https://github.com/dbtlr/skald
facts:
  - label: Commit message
    value: "sk commit --dry-run"
    mono: true
  - label: Pull request
    value: "sk pr --dry-run"
    mono: true
demo: "Preview a draft"
---

## The part Git can’t tell you

A diff can show that a test moved into a virtual machine. It can’t tell you that the test missed filesystem events under load. I can add that context to the request and preview the result before I publish anything.
