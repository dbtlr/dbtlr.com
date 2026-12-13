---
name: Odin
icon: /illustrations/odin.svg
blurb: "I’m building Odin as my chief of staff. It’ll help me plan across Mimir boards and field fleet requests from other agents."
description: |
  A coding agent has a change ready to deploy. It knows the code. It needs to know what’s running, whether the service is healthy and who else is working on it.

  Odin is my new self-hosted agent harness. I’m building its first agent to be my chief of staff. It’ll help me plan across projects in Mimir and give other agents someone to call about the fleet.
short: Agent harness
lang: TypeScript
status: early
order: 3
tagline: "Who do my agents ask?"
links:
  github: https://github.com/dbtlr/odin
facts: []
demo: "Illustrative conversations for a planned workflow"
---

## When Heimdall raises an alert

I want Odin to respond to Heimdall’s alerts in real time. If a service goes down during a rollout, Odin should check what changed, notify the agent handling the deploy and bring me any decision that needs my approval.
