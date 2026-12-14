---
name: Loom
icon: /illustrations/loomcli.svg
blurb: "A style guide I wrote for Norn grew into a framework for building command-line tools with agents."
description: |
  Loom started with a CLI style guide.

  I wrote it for Norn, the command-line tool I use to search and edit my notes. Then I kept handing that same guide to the agents I worked with on other tools.
short: Agent-first CLIs
lang: TypeScript and Rust
status: active
order: 5
tagline: "One command at a time"
links:
  github: https://github.com/dbtlr/loomcli
facts: []
---

One of those tools was [Mimir](/projects/mimir/), my task tracker. I’m still amazed at how fast an agent can build a CLI. Ask it to add a command and it’ll have that working in no time.

Now do that a hundred times.

I’d ask for one thing at a time and the agent would take the shortest path to getting it done. Each command made sense on its own. But even with the guide, we’d end up solving the same problem ten different ways.

I could write down how a flag should work. That didn’t mean the next command would use the same code to handle it. Changing how a flag worked across the whole app could mean tracking down every one of those implementations.

## Agents have a higher tolerance for pain

I’d watch an agent try a command, get an error, look up the syntax and try again. A little later it would make the same mistake. It would keep trying. I’d have put the tool down by then and gone looking for a better one.

I wanted these tools to work well for both of us, so I’d start each new CLI with the same requests.

If I’ve passed a flag, don’t ask me the same question again. If there are two obvious ways to give you a list, take either one. If you can’t use what I gave you, tell me what to do next.

And I still hadn’t gotten to what the tool was supposed to do.

## How I start a CLI now

When I found myself facing a major refactor of Mimir’s CLI, I turned that style guide and the requests I kept repeating into Loom, a framework for command-line tools. Now I can start the conversation like this.

> “Use Loom to create a tool that tells me which tasks I can start today.”

Right away, we’re talking about what makes a task ready. If it depends on a change that’s still in review, can I start it?

Loom’s strong types and documentation give the agent a pattern to follow as it adds commands. Later I can say “Use Loom to add an MCP server.” We pick the commands to share and Loom generates the MCP tool schemas from the same definitions the CLI uses.

## What comes with it

<!-- mimir-preview -->

Mimir runs on Loom now. Say an agent wants to see dependencies and tags in `mimir list`. Should it pass `--col deps,tags` or `--col deps --col tags`?

Both work. When it’s that cheap to be forgiving, I’d rather save the agent a tool call.

If the agent asks for an output format Mimir doesn’t support, the error lists the ones it does. The agent can fix the call without opening the docs. Better yet, I can ship a skill with the CLI. I write down how I use the tool and Loom generates the command reference from the installed version.

That’s what “batteries included” means to me for agents.

I like a good help screen, too. Loom lays out the help to fit my terminal, with colors and glyphs that look good together. I can change the theme. I can also tie a prompt to a flag so the tool asks only when I leave the flag out.

## Back to Norn

I built Loom in TypeScript first. That left me with one small problem. I’d written [Norn](/projects/norn/), the tool that started all this, in Rust.

The Rust version of Loom is almost ready. I sometimes build CLIs in Python, so I plan to port Loom to Python next. Maybe Go after that.

Whatever language I’m working in, I want to say “Use Loom to create…” and spend the rest of the conversation on what the tool should do.
