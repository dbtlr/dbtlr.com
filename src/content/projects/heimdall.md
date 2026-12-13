---
name: Heimdall
icon: /illustrations/heimdall.svg
blurb: "Monitor fleet health, available updates, alerts and agent spend by project."
description: |
  A service going down needs my attention now. An available update can wait. I built Heimdall so I can tell the difference across my whole fleet without checking each machine.

  Heimdall is the operations platform for my personal fleet. One dashboard shows system health, services, jobs and updates. I get real-time alerts when a service stays down or a disk runs low on space.
short: Fleet operations
lang: TypeScript
status: active
order: 3
tagline: "What’s down? What can wait?"
links:
  github: https://github.com/dbtlr/heimdall
facts:
  - label: Alert
    value: "Build service down"
  - label: Disk space
    value: "Only 4 GB free on the build machine"
  - label: Updates
    value: "Two services have newer versions"
  - label: Agent spend today at list prices
    value: "Loom $12.40 and Mimir $8.15"
demo: "Example fleet snapshot"
---

## What did the agent work cost?

The agent dashboard breaks down spend by project. If one project looks unusually expensive, I can follow the cost back to the sessions that drove it. Heimdall uses model list prices to estimate those costs.
