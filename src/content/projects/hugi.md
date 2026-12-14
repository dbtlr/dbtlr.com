---
name: Hugi
icon: /illustrations/hugi.svg
blurb: "Run macOS checks on your own Mac and report results to GitHub."
description: |
  I tested one Loom commit five times. Three of ten macOS jobs never got a GitHub runner. One waited 25 minutes and 22 seconds before it was canceled. It never ran a test.

  Hugi watches GitHub for new commits. It reads the jobs I choose from the workflow, runs each in a fresh virtual machine on my Mac and posts the results on the pull request.
short: macOS CI
lang: TypeScript
status: active
order: 6
tagline: "The Mac that never came"
links:
  github: https://github.com/dbtlr/hugi
facts: []
demo: "Time spent per macOS job"
---

## Why I kept the VM

In the local experiment, all 38 VM runs passed. Running directly on the host was faster, but one test missed filesystem events under load. The same test passed in every VM.

[Loom](/projects/loomcli/) now requires Hugi’s Node and Bun checks on macOS before a pull request can merge.
