---
name: Handspike
icon: /illustrations/handspike.svg
blurb: "Plan a configuration change once and track it across machines."
description: |
  I want to change a setting across several machines. My laptop is closed. Do I have to remember to run the whole thing again when I open it?

  I’m building Handspike to keep track of that for me. It plans configuration changes, applies them to the machines it can reach and remembers which ones still need the change.
short: Configuration
lang: TypeScript
status: early
order: 4
tagline: "What if my laptop is asleep?"
facts:
  - label: Plan
    value: "Update a shared shell setting"
  - label: Desktop
    value: "Change applied"
  - label: Laptop
    value: "Offline when the change went out"
  - label: Next check-in
    value: "Laptop catches up"
demo: "An example configuration change"
---

## Catching up is part of the job

When a machine checks back in, it can catch up on what it missed. Handspike is still in development. I’m testing that a change reaches the right machines and that I can tell when a local edit has put one out of sync.
