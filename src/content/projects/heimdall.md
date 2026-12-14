---
name: Heimdall
icon: /illustrations/heimdall.svg
blurb: "Heimdall shows me what my machines and coding agents were doing when a build slowed down."
description: |
  A build that usually takes two minutes took ten. By the time I check the machine, it’s idle again.

  I built Heimdall to monitor my fleet. I can go back to the slow part of the build, see when CPU usage jumped and check which processes held the most memory. I can also see which agent sessions were running at the time.
short: Fleet monitoring
lang: TypeScript
status: active
order: 1
tagline: "The spike I missed"
links:
  github: https://github.com/dbtlr/heimdall
facts: []
demo: "Illustrative timeline and Heimdall dashboard with fictional machines, sessions and costs"
---

## What did those sessions cost?

With transcript capture enabled, I can follow a project’s spending down to a single session, model or subagent. Heimdall estimates the cost from token counts at model list prices. My subscription bill can differ.

I also get alerts when a service stops or a disk fills up. I’d like [Odin](/projects/odin/) to connect those alerts to the projects they affect.
