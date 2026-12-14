---
name: Heimdall
icon: /illustrations/heimdall.svg
blurb: "I built Heimdall to monitor my machines, warn me when something’s wrong and show me what my coding agents are doing."
description: |
  Heimdall is a self-hosted operations dashboard I built so my agents and I can see what’s happening across my machines.

  Every so often I get a message on my phone telling me one of my development servers is out of disk space. I usually have a pretty good idea what I’m going to find.

  Worktrees. Lots of them.
short: Fleet health monitoring and agent activity
lang: TypeScript
status: active
order: 1
tagline: "The eyes and ears of my fleet"
links:
  github: https://github.com/dbtlr/heimdall
facts: []
demo: "Heimdall dashboard and example conversation with fictional machines, sessions and costs."
---

## What’s taking up all that space?

Each of my build agents gets its own working copy of the code, called a worktree. When an agent finishes a job, it sometimes leaves the whole thing behind, including everything it compiled.

Rust builds are the worst for this.

Before Heimdall, I’d find out when a service stopped working. I’d ask my fleet agent to investigate. It would log in and discover the disk was full. Now Heimdall can warn me while there’s still room to do something about it.

My fleet agent added checks and cleanup routines to the development servers. I changed the instructions I give my coding agents, too. Keep temporary files in a scratch directory inside the worktree so they go away with it. Clean up when you finish.

I’d like [Odin](/projects/odin/) to connect those alerts to the projects they affect.

## Where were my tokens going?

Once I could see what was happening on my machines, I got curious about how I was building software. Which projects used the most tokens? How much did I spend planning the work, writing code and reviewing it?

With transcript capture on, I can follow a project down to a single run and see which models and subagents did the work. Heimdall uses token counts and model list prices to estimate the API cost. My subscription bill can be quite different.

When my builds seemed to be taking longer, I added reviewer roles to Heimdall so I could see who was reviewing what. Then I asked Opus to read through the logs.

One reviewer, Sol, kept sending my Opus agents back for another round of fixes. Each round turned up something a little more obscure.

Now Sol gets the first round. Before anyone starts fixing things, I have another model judge which findings are worth acting on.
