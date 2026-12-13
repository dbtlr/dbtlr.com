---
name: Hugi
icon: /illustrations/hugi.svg
blurb: "Run macOS checks on your own Mac and report results to GitHub."
description: |
  I tested one Loom commit five times. Three of ten macOS jobs never got a GitHub runner. One waited 25 minutes.

  So I built Hugi. It picks up new commits, runs the macOS jobs in fresh virtual machines on my Mac and posts the results to GitHub. Loom now requires those results for its Node and Bun checks on macOS.
short: macOS CI
lang: TypeScript
status: active
order: 5
tagline: "The Mac that never showed up"
links:
  github: https://github.com/dbtlr/hugi
facts: []
demo: "Time spent per macOS job"
---

## Why I kept the VM

In the local experiment, all 38 VM runs passed. Running directly on the host was faster, but one test missed filesystem events under load. The same test passed in every VM.
