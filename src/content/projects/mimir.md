---
name: Mimir
icon: /illustrations/mimir.svg
blurb: "Pick up a task in another agent and keep the evidence and decisions behind the fix."
description: |
  Claude Code reproduced a crash in Aurora, a fictional iOS app. I open a fresh Codex session to fix it. What does Codex need from the old conversation?

  Mimir is the project board I share with my agents. A note on the task gives Codex the test case. The crash happens with less than 200 MB free. The task says to fall back to an in-memory cache.
short: Project memory
lang: TypeScript
status: active
order: 4
tagline: "A bug changes hands"
links:
  github: https://github.com/dbtlr/mimir
facts: []
demo: "Mimir’s demo console and recorded output for a fictional project"
---

## When should the app try the disk again?

Suppose Codex proposes waiting until the next launch. That’s simple, but someone who frees up space would have to restart the app. Codex can link that decision to both the fix and its tests.

I can review it on my phone. If I overturn the decision and explain when to retry, Mimir adds my answer to both tasks. The next agent can open a task, then read the evidence if it needs more. That’s progressive disclosure.

[Mimir’s command line uses Loom](/projects/loomcli/) to give people and agents different views of the same work.
