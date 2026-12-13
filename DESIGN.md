# Tool identities

Each tool gets a shelf illustration and an app mark. Start with the tool’s name
and the job it does. Carry one recognizable detail between the two drawings.
The shelf has room to tell the story. A browser tab has room for the clue.

## Where the artwork lives

| Surface | SVG master | Use |
| --- | --- | --- |
| Home, tool shelf, search and project stories | `public/illustrations/<slug>.svg` | Use the project’s `icon` field. Keep it square and give it empty alt text beside the tool’s name. |
| App tile | `icons/<slug>/app.svg` | Use the full mark for launchers and app branding. |
| Small icons | `icons/<slug>/favicon-32.svg` and `favicon-16.svg` | Use the drawing for the target size. Keep a separate 16px export even when the geometry matches. |
| dbtlr.com browser tab | [Water tower](public/favicon.svg) | Keep the Brooklyn identity across the site, including project stories. |

The slug is the filename stem in [the project collection](src/content/projects).
Loom uses `loomcli`. Keep the masters here. Each app owns its local copies,
platform exports and manifest. Apps build independently of the website.

## App icons

Draw the app mark like a printer’s mark. Start with a distinct silhouette,
one dark ink and a small accent on warm cream (`#faf7e9`). Use flat shapes.
Where two inks have similar brightness, separate them with a strip of cream.
A color change alone won’t preserve Muninn’s folded page or Norn’s weave in
grayscale.

- Draw the large tile on a 160-unit square with a corner radius of 36.
  Match the apparent weight of the other marks. A tall lantern needs more
  space at the sides than a wide wing.
- Give both small tiles `viewBox="0 0 16 16"` and a corner radius of 3.
  Set `width="32" height="32"` on `favicon-32.svg` and
  `width="16" height="16"` on `favicon-16.svg` so each displays at its
  intended size when embedded without dimensions.
  Check the 32px and 16px results separately. Aim for a full pixel at
  important gaps at 16px. Remove details that fill in, such as the hole in
  Modgud’s handle. Norn’s crossings and Muninn’s page have their own 16px cuts.
- For a platform that supplies its own mask, extend the cream background
  to the edges and fit the mark within the platform’s safe area. Check the
  masked result before shipping. The rounded preview tile is for unmasked use.

## Shelf illustrations

Use a transparent 160-unit square. Ground the object near the bottom with
a soft sand oval (`#decfba`). Use rounded ink lines (`#222039`), generally
3.5 units on the silhouette, flat facets of color and a few short highlights.
Keep the four-point glints secondary. Let each object take its own angle and
leave room for projecting handles, feathers and threads.

## The family

The **32px** and **16px** columns show the small files at their intrinsic
sizes. View them at 100% zoom.

| Tool | Shelf | App | 32px | 16px | What carries across |
| --- | --- | --- | --- | --- | --- |
| Heimdall | <img src="public/illustrations/heimdall.svg" width="96" alt=""> | <img src="icons/heimdall/app.svg" width="74" alt=""> | ![Heimdall at 32px](icons/heimdall/favicon-32.svg) | ![Heimdall at 16px](icons/heimdall/favicon-16.svg) | Heimdall sounds his horn to warn the gods. The pulse on the horn and the flare above the H-shaped bridge both signal a change in fleet health. |
| Handspike | <img src="public/illustrations/handspike.svg" width="96" alt=""> | <img src="icons/handspike/app.svg" width="74" alt=""> | ![Handspike at 32px](icons/handspike/favicon-32.svg) | ![Handspike at 16px](icons/handspike/favicon-16.svg) | A crew turns a capstan with handspikes. The projecting handles and turns of rope stand for moving a fleet one auditable step at a time. |
| Odin | <img src="public/illustrations/odin.svg" width="96" alt=""> | <img src="icons/odin/app.svg" width="74" alt=""> | ![Odin at 32px](icons/odin/favicon-32.svg) | ![Odin at 16px](icons/odin/favicon-16.svg) | A reply peeks out from under the wandering god’s hat. The brim, single eye and speech tail identify the place to ask an agent about a project. |
| Mimir | <img src="public/illustrations/mimir.svg" width="96" alt=""> | <img src="icons/mimir/app.svg" width="74" alt=""> | ![Mimir at 32px](icons/mimir/favicon-32.svg) | ![Mimir at 16px](icons/mimir/favicon-16.svg) | The eye in Mímir’s well resurfaces above an open book. The ripples become pages of project history that explain a decision. |
| Loom | <img src="public/illustrations/loomcli.svg" width="96" alt=""> | <img src="icons/loomcli/app.svg" width="74" alt=""> | ![Loom at 32px](icons/loomcli/favicon-32.svg) | ![Loom at 16px](icons/loomcli/favicon-16.svg) | A shuttle weaves a terminal prompt into the cloth. Two crossing bands form the same prompt for the tools built with Loom. |
| Hugi | <img src="public/illustrations/hugi.svg" width="96" alt=""> | <img src="icons/hugi/app.svg" width="74" alt=""> | ![Hugi at 32px](icons/hugi/favicon-32.svg) | ![Hugi at 16px](icons/hugi/favicon-16.svg) | Hugi wins a footrace at the speed of thought. The wing on the runner’s boot carries a check back to GitHub from a Mac. |
| Muninn | <img src="public/illustrations/muninn.svg" width="96" alt=""> | <img src="icons/muninn/app.svg" width="74" alt=""> | ![Muninn at 32px](icons/muninn/favicon-32.svg) | ![Muninn at 16px](icons/muninn/favicon-16.svg) | Odin’s raven of memory carries a drawing. The folded page is the exact draft a link brings back, even after later revisions. |
| Norn | <img src="public/illustrations/norn.svg" width="96" alt=""> | <img src="icons/norn/app.svg" width="74" alt=""> | ![Norn at 32px](icons/norn/favicon-32.svg) | ![Norn at 16px](icons/norn/favicon-16.svg) | The Norns shape fate. Threads form a Markdown heading, with a red tie holding the pattern together as rules give notes structure. |
| Skald | <img src="public/illustrations/skald.svg" width="96" alt=""> | <img src="icons/skald/app.svg" width="74" alt=""> | ![Skald at 32px](icons/skald/favicon-32.svg) | ![Skald at 16px](icons/skald/favicon-16.svg) | A skald turns deeds into verse. A diff hangs on the lyre and its strings become a Git branch, the source of a draft commit message. |
| Modgud | <img src="public/illustrations/modgud.svg" width="96" alt=""> | <img src="icons/modgud/app.svg" width="74" alt=""> | ![Modgud at 32px](icons/modgud/favicon-32.svg) | ![Modgud at 16px](icons/modgud/favicon-16.svg) | Móðguðr questions a traveler at the river crossing. The keyhole in her lantern stands for approving a chat client’s connection to a local MCP tool. |

## Adding a tool

Check the new pair beside the whole family, then hide the names and compare
silhouettes. Inspect the illustration on the blue homepage, cream shelf and
plum story background. Check the app tile at desktop and phone sizes and the
small drawings at actual size on light and dark tabs, in color and grayscale.
Look for clipped outlines, filled gaps and marks that resemble another tool.

Add the four masters and their rationale to this table. Follow the
[project story conventions](README.md#project-stories) for ordering, search
and navigation.
