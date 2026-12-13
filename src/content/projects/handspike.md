---
name: Handspike
icon: /illustrations/handspike.svg
blurb: "My agents use Handspike to build and update the fleet. Every change starts with a plan and leaves an audit trail."
description: |
  I can ask an agent to set up a new machine or update a setting across the fleet. Either way, I want to know exactly what it’s going to change.

  My agents use Handspike to build and manage my fleet. Handspike turns each request into a deterministic plan. The same request against the same machine state produces the same steps. It records the outcome of each one, so I can audit what happened later.
short: Fleet configuration
lang: TypeScript
status: early
order: 2
tagline: "One request, a plan for each machine"
facts:
  - label: Request
    value: "Update the shared shell settings"
  - label: Desktop
    value: "Applied and verified"
  - label: Build machine
    value: "Already up to date"
  - label: Laptop
    value: "Applied at the next check-in"
demo: "Example change record"
---

## Keeping the fleet in sync

An offline laptop can catch up when it checks back in. If someone edits a managed file by hand, Handspike can flag the difference. That gives my agents a way to keep machines up to date without guessing what the last agent did.
