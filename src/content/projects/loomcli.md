---
name: Loom
icon: /illustrations/loomcli.svg
blurb: "I built Loom to give the command-line tools I share with agents a consistent way to handle flags, prompts and errors."
description: |
  I’m still amazed at how fast an agent can build a command-line tool. Ask it to add a command and it’ll have that done in no time, too.

  Now do that a hundred times.
short: Agent-first CLIs
lang: TypeScript and Rust
status: active
order: 5
tagline: "One command at a time"
links:
  github: https://github.com/dbtlr/loomcli
facts: []
---

[Mimir](/projects/mimir/), my task tracker, was one of several CLIs I’d built with agents before Loom. By the time I was facing a refactor of Mimir’s command line, I had a pretty good idea how I’d ended up with spaghetti.

I’d ask for one thing at a time. The agent would take the shortest path to getting it working. Somewhere along the way we’d solved the same problem ten different ways. Getting two commands to behave alike could mean pulling apart half the app.

## Agents have a higher tolerance for pain

I’d watch an agent try a command, get an error, look up the syntax and try again. A little later I’d watch it make the same mistake. It would keep at it until it got an answer. I’d have put the tool down and gone looking for a better one.

And every time I started a new CLI, I’d spend the first part of the conversation explaining how I wanted it to work for both of us.

If I’ve passed a flag, don’t ask me the same question again. If there are two obvious ways to give you a list, take either one. If you can’t use what I gave you, tell me what to do next.

I hadn’t even gotten to what the tool was supposed to do.

## How I start a CLI now

I took the things I kept asking for and built them into Loom, a framework for building command-line tools. Now I can get straight to the part I’m interested in.

> “Use Loom to create a tool that tells me which tasks I can start today.”

Now we’re talking about what makes a task ready. If it depends on a change that’s still in review, can I start it?

Loom’s strong types and documentation give the agent a pattern to follow as it adds commands. Later I can say “Use Loom to add an MCP server.” We pick the commands to share and Loom builds the tool schemas from those same definitions.

## What comes with it

Mimir runs on Loom now. Try `--col deps,tags` or `--col deps --col tags`. Both work. When it’s that cheap to be forgiving, I’d rather save the tool call.

Ask for an output format Mimir doesn’t support and the error lists the ones it does. The agent can fix the call without opening the docs. Better yet, I can ship a skill with the CLI. I write down how I use it and Loom generates the command reference from the installed version.

That’s what “batteries included” means to me for agents.

I like a good help screen, too. Loom gives me help that fits my terminal, colors and glyphs that look good together, and a theme I can change. I can link a prompt to a flag so it asks me only when I leave the flag out.

I especially like that last one. I’ve already answered the question once.
