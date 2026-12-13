---
name: Heimdall
icon: /illustrations/heimdall.svg
blurb: "Heimdall shows me how my fleet is running and alerts me when something needs attention."
description: |
  A build is slow. Is the machine running out of disk space? Did a service restart? Is the same thing happening on the other machines?

  Heimdall is where I look. I can see how my machines are doing, which services and jobs are running, and what needs an update. If a service goes down or a disk starts filling up, I get an alert.
short: Fleet monitoring
lang: TypeScript
status: active
order: 1
tagline: "How’s the fleet doing?"
links:
  github: https://github.com/dbtlr/heimdall
facts:
  - label: Health
    value: "One build machine low on disk"
  - label: Services
    value: "Test runner restarted"
  - label: Updates
    value: "Two machines one version behind"
  - label: Estimated agent spend today
    value: "Loom $12.40 and Mimir $8.15"
demo: "Example fleet snapshot"
---

## The work running on those machines

My agents are part of the picture, too. I can see what each project costs at model list prices, then open the sessions behind a spike in spending.
