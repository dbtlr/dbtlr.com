---
description: "Development, content authoring, and deployment workflow for dbtlr.com."
---

# dbtlr.com

Personal site for [dbtlr.com](https://dbtlr.com) — an illustrated portfolio, tool shelf and blog. Built as a fully static site with **Astro 6** and **Tailwind 4**,
deployed to **Cloudflare Workers** static assets.

The site uses vanilla JavaScript for search, code copying, switching examples
and exploring screenshots. Astro highlights fenced code with Shiki at build time.

## Search and navigation

Open search with the magnifying glass, `⌘K`, `Ctrl+K` or `/`. Use the arrow
keys to select a result, Enter to open it and Escape to close search. The
dialog uses the current page’s colors. It loads `/search.json` on first use.
The index includes published posts, current tools with their illustrations,
and links to Home, Tool shelf, Writing and About. A language match shows the
language alongside the tool’s purpose.

Writing stays available before the first post. Cloudflare serves the built
`404.html` with status 404 for unknown paths, including nested ones. The
legacy Artifacts URL still redirects to Muninn.

## Requirements

- **Node 24**
- **pnpm** (the package manager — never npm; pinned via `packageManager` in `package.json`)

## Development

```sh
pnpm install
pnpm dev        # local dev server with HMR
pnpm build      # static build to ./dist
pnpm preview    # serve the built ./dist locally
pnpm check      # astro check (type checking)
```

## Project stories

Each Markdown file under `src/content/projects/` supplies a project page. The
filename is its URL slug. The tool shelf, search results and next-story links
use the same `order` values. Set `status` to `retired` to keep a page accessible
by URL without listing it. Keep links to private repositories out of the content.

Use `blurb` for the shelf, `short` for search and `tagline` for the story heading.
Separate paragraphs in `description` with blank lines. The Markdown body closes
the story. Link to related stories in the body and keep the GitHub button
for the repository. Illustrations live under `public/illustrations/`.

Each current story has a decorative `public/scenes/<slug>.svg` with a
680 × 310 viewBox. Leave room for the name, square illustration and two
lines of live headline text at the upper left. On phones the scene anchors
at the bottom right and the left edge crops. Check the skyline against the
headline at both widths. The bridge adapts [Heimdall’s README artwork](https://github.com/dbtlr/heimdall/blob/7e7ecff/docs/heimdall.svg).

Export the scene, square illustration, tool name, caption and dbtlr.com
as a 1200 × 630 PNG in `public/share/<slug>.png`. The social metadata uses
the configured site origin. Keep the caption in `cardCaptions` in
`src/pages/projects/[slug].astro` when the image wording differs from
the story heading. Check the PNG at thumbnail size before committing.

The [icon guide](DESIGN.md) pairs each shelf illustration with the app mark
and favicons in `icons/<slug>/`. Keep app masters outside `public/`. The site
uses the Brooklyn water tower as its favicon on every page.

The examples in `src/lib/previews.ts` use local screenshots, recorded terminal
output, short exchanges and Hugi’s timing chart. The preview label is also the
opening question. Mimir’s decision image comes from the
[demo console](https://github.com/dbtlr/mimir/blob/8aa30ba/docs/assets/console-handoff.png).
The Norn examples follow its README. The chart and its text table
share one set of measurements. All steps are readable without JavaScript.
Use `demo` to credit the source or label simulated data. For a simple story
without a custom preview, `demo` captions the `facts` rows and `mono` marks
command examples. For a single-column essay, omit the opening preview and
`demo` and leave `facts` empty. Loom shows Norn’s color example after the
introduction. Keep one `<!-- mimir-preview -->` marker in its Markdown body
where the Mimir table, record and pipe examples belong.

Use fictional fixtures for captures. Check images for private details and strip
metadata before adding them to `public/previews/`. Record commands in an
isolated terminal with color enabled. In `src/lib/recordings.ts`, keep the
printed whitespace, glyphs and emphasis, including plain output from pipes.
The terminal renders escaped text. The site never executes these commands
or contacts a running service to display an example.

The homepage follows the order of the `highlights` entries in
`src/pages/index.astro`, independently of the shelf. Each highlighted slug
needs a current story. When either list changes, update its expected links
in `scripts/check-projects.mjs`.

## Writing sync

Blog posts are authored outside the repository and synced into Astro's generated
content collection. Configure the local source folder in an uncommitted `.env` file:

```sh
DBTLR_WRITING_SOURCE_DIR=/absolute/path/to/local/writing/folder
```

Source articles are Markdown files with frontmatter:

```yaml
title: "Article title"
blurb: "Short description for listings and RSS"
lede: "Optional article-page intro"
date: 2026-06-20
tag: "systems"
status: published
slug: optional-manual-slug
```

Only `status: published` files are synced; drafts, stubs, and missing statuses are
skipped. Files and directories whose names start with `_` are ignored entirely, so
vault-side templates, notes, and publishing process folders can live beside article
sources. The sync command writes generated Markdown to `src/content/writing/` and
tracks stable source-to-slug mappings in `src/content/writing/.sync-manifest.json`.

```sh
pnpm sync:writing -- --dry-run   # preview create/update/stale/delete candidates
pnpm sync:writing                # create/update published articles
pnpm sync:writing -- --prune     # remove generated articles whose source is gone or unpublished
```

Slugs are derived from `slug` when present, otherwise from `title` on first publish.
After that, the manifest preserves the published URL unless an explicit slug change
is synced with `--rename-slugs`.

## Workflow

Work happens on feature branches and lands through pull requests:

```
feature branch  →  PR to main  →  preview deploy  →  merge to main  →  production
```

- **PR previews** (`.github/workflows/preview.yml`): every PR against `main` runs
  `pnpm check`, `pnpm build`, and `pnpm check:projects`. Then
  `wrangler versions upload` publishes an ephemeral
  version of the `dbtlr-com` Worker **without** touching production. The preview URL is
  posted (and kept updated) as a comment on the PR.
- **Production** (`.github/workflows/deploy.yml`): pushing to `main` runs
  `pnpm check` and `pnpm build`. Then `wrangler deploy` publishes the
  `dbtlr-com` Worker that serves
  [dbtlr.com](https://dbtlr.com).

Both workflows use Node 24 + pnpm and require `CLOUDFLARE_API_TOKEN` and
`CLOUDFLARE_ACCOUNT_ID` repository secrets.

## Checks

Run before pushing:

```sh
pnpm check && pnpm build && pnpm check:projects
```

The project check inspects the icon masters, built pages and search. It verifies
the current roster, square illustrations, favicon sizes, illustrated search
entries, Writing links and empty state, 404 recovery links,
related stories, sharing images, selected examples, local media, About links, Hugi timings, story navigation and
the legacy Saga and Artifacts URLs.

## Project structure

```
astro.config.mjs        Astro config — Shiki theme + code-block chrome transformer
wrangler.jsonc          Cloudflare Worker (static assets from ./dist)
src/
  pages/                routes — home, about, projects, writing, feed.xml, search.json, 404
  layouts/Base.astro    shared page shell
  lib/                  project ordering, preview data, terminal captures and writing helpers
  components/           search, writing, previews, terminal output, images and Hugi timings
  content/              Markdown content collections (projects/ populated; writing/ pending)
  content.config.ts     collection schemas (zod) — writing + projects
  scripts/              vanilla JS — search.js (⌘K palette), copy.js (code copy)
  styles/global.css     Tailwind 4 theme tokens + component CSS
.github/workflows/      deploy.yml (production), preview.yml (PR previews)
```
