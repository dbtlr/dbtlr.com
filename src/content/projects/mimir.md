---
name: Mimir
icon: /illustrations/mimir.svg
blurb: "Plan with agents and keep the reasoning behind each decision."
description: |
  Say an agent spots a way to speed up my tests. It wants to skip the virtual machine. How does it find out we already tried that and why we went back?

  I use Mimir to plan ahead with agents. We break the work into phases and tasks. As we go, agents record the options we considered, what we chose and why, then link those decisions to the work.
short: Project memory
lang: TypeScript
status: active
order: 4
tagline: "Why did we decide that?"
links:
  github: https://github.com/dbtlr/mimir
facts:
  - label: Plan
    value: "Move Loom’s macOS checks onto my Mac"
  - label: Task
    value: "Choose where to run the tests"
  - label: Decision
    value: "Start a fresh VM for each run"
  - label: Why
    value: "The faster host run missed filesystem events under load."
demo: "How I’d record a Hugi decision"
---

## A little context at a time

That history becomes the project’s memory. A new agent starts with a short overview, follows a task to the relevant decision and opens the evidence if it needs more. That’s progressive disclosure. The rest of the project stays out of its context window.
