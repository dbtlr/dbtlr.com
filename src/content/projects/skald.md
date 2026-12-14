---
name: Skald
icon: /illustrations/skald.svg
blurb: "Draft commits and pull requests from Git without leaving the terminal."
description: |
  I’ve staged a change. I want a first draft of the commit message without leaving my terminal.

  Skald reads the staged diff and gives me a few messages to choose from. Here it spots that the tests moved into a virtual machine. I add one detail it couldn’t get from the code.
short: Git workflow
lang: Rust
status: active
order: 9
tagline: "What the diff leaves out"
links:
  github: https://github.com/dbtlr/skald
facts: []
demo: "Recorded Git and Skald output with sample replies and an illustrative pull request"
---

## From a commit to a pull request

The reason for the move came from [Hugi’s experiment](/projects/hugi/). A test missed filesystem events under load. That one sentence changes what the next person learns from the commit.

For a pull request, Skald reads the branch diff and commit history together. I can preview the title and description before I publish anything.
