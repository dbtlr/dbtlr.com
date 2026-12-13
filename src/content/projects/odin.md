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
facts:
  - label: From me
    value: "“What should we tackle next across my Mimir boards?”"
  - label: From a coding agent
    value: "“Where is this service running? Can you deploy my change?”"
  - label: From another project
    value: "“Can you profile the production database and tell me why this query is slow?”"
demo: "Requests I’m designing Odin for"
---

## When Heimdall raises an alert

I want Odin to respond to Heimdall’s alerts in real time. If a service goes down during a rollout, Odin should check what changed, notify the agent handling the deploy and bring me any decision that needs my approval.
