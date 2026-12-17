---
name: Handspike
icon: /illustrations/handspike.svg
blurb: "Handspike plans a change for each machine and records which operations succeeded."
description: |
  I want the same shell settings on three laptops. One already has the right file. Another needs an update. The third is asleep.

  Handspike compares my configuration with each machine’s last report. The first needs no work. On the second, I can review the one proposed write to ~/.zshrc before I approve it.
short: Fleet configuration
lang: TypeScript
status: early
order: 2
tagline: "One file, three laptops"
links:
  github: https://github.com/dbtlr/handspike
facts: []
demo: "Handspike CLI with a local test hub and a simulated agent"
---

## When the third laptop wakes up

If I try to apply the change while the laptop is offline, the hub marks it as behind. When the laptop checks in, the hub can make a fresh plan from its new report. I can check the run record to see what actually changed.

I’m still testing Handspike on disposable virtual machines. [Heimdall](/projects/heimdall/) is where I check how the fleet is running.
