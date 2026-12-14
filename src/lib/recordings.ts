// Captured terminal cells, rendered as escaped text. Only styled runs need a pair.
export interface Recording {
  label: string;
  command: string;
  output: (string | [style: string, text: string])[];
  note: string;
  aligned?: boolean;
  light?: boolean;
}

export const recordings = {
  table: {
    label: "Table",
    command: "textstat -tm words *.md",
    output: [
      ["dim", "COUNT  SOURCE"],
      "\n  543  README.md\n 8655  build.md\n 1971  changelog.md\n  920  docs.md\n 4211  init.md\n 4466  install.md\n  834  skills.md\n",
      ["highlight", "21600"], "  ", ["highlight", "total"],
    ],
    note: "Loom’s dark theme draws my eye to the total across seven files.",
  },
  records: {
    label: "Records",
    command: "jsonkit -f app.json",
    light: true,
    output: [
      ["dim", "ℹ"], "  object with 2 keys\n\n",
      ["dim", "key   "], ["highlight", "name"], "\n",
      ["dim", "kind  "], "string\n\n",
      ["dim", "key   "], ["highlight", "plugins"], "\n",
      ["dim", "kind  "], "array with 2 items\n\n",
      ["dim", "2 records"],
    ],
    note: "In a light terminal, the same theme highlights each key and dims the labels.",
  },
  help: {
    label: "Help",
    command: "textstat --help",
    output: [
      ["highlight bold", "textstat"],
      " ",
      ["dim", "·"],
      " Count bytes, words,\n           or lines across text\n           sources.\n\n  Textstat counts files and\n  piped text in order. Use - to\n  place stdin among the files.\n\n",
      ["dim", "USAGE"],
      "\n  ",
      ["highlight", "textstat"],
      " ",
      ["dim italic", "[files...]"],
      " ",
      ["dim italic", "[options]"],
      "\n  ",
      ["highlight", "textstat"],
      " ",
      ["dim italic", "<command>"],
      " ",
      ["dim italic", "[options]"],
    ],
    note: "The opening of textstat’s help page, rendered with Loom’s built-in theme.",
    aligned: true,
  },
  overview: {
    label: "Mimir",
    command: "mimir overview -s AUR",
    output: [
      ["bold", "AUR"],
      " · ",
      ["ansi6", "▶ in_progress"],
      " · in_progress:2, ready:1\n\ndirection\n  Finish onboarding and delivery-receipt review before widening the release. Offline work follows once the welcome flow is stable.",
    ],
    note: "Mimir uses Loom, too. Its project overview opens with the current status and direction.",
  },
  pipe: {
    label: "Pipe",
    command: "mimir overview -s AUR | jq -r '.next.tasks[].id'",
    output: [
      "AUR-11\nAUR-28",
    ],
    note: "Send that overview through a pipe and Mimir defaults to JSON. Here jq returns just the ready task IDs.",
  },
  task: {
    label: "Task",
    command: "mimir get AUR-25",
    output: [
      ["bold", "AUR-25"],
      "\n  type         task\n  status       ",
      ["ansi6", "▶ in_progress"],
      "\n  title        Fix crash on cold start\n  parent       AUR-24\n  description  Users on iOS 17 devices with low storage are hitting a crash during cold start when the asset cache directory can't be created; guard the mkdir call and fall back to in-memory caching.\n  lifecycle    in_progress\n  grooming     not_groomed\n  hold         none\n  annotations  1",
    ],
    note: "The task describes what to fix. Open Evidence to see how the problem was reproduced.",
  },
  evidence: {
    label: "Evidence",
    command: "mimir get AUR-25 -f json | jq -r '.title, .annotations[].content'",
    output: [
      "Fix crash on cold start\nReproduced locally by filling the simulator's disk to <200MB free — matches the crash signature from Crashlytics.",
    ],
    note: "One note gives the next agent the condition to test. The rest of the project stays out of context.",
  },
  plan: {
    label: "Plan",
    command: "handspike plan > plan.json",
    output: [
      "ℹ node-a: 1 change(s) to apply.\n    install files ~/.zshrc: base/files/.zshrc\n  Operations to send (1):\n    write ~/.zshrc",
    ],
    note: "The terminal shows the planned change. The full machine-readable plan goes to a file.",
  },
  apply: {
    label: "Apply",
    command: "handspike apply > apply.json",
    output: [
      "ℹ node-a: 1 change(s) to apply.\n    install files ~/.zshrc: base/files/.zshrc\n  Operations to send (1):\n    write ~/.zshrc\n",
      ["bold", "?"],
      " ",
      ["bold", "Push 1 operation(s) to node-a?"],
      " [y/N] ",
      ["inverse", " "],
    ],
    note: "Handspike asks for confirmation before sending the operation. The prompt is paused here.",
  },
  verify: {
    label: "Verify",
    command: "jq -r '.record.operations[].status' apply.json",
    output: [
      "completed",
    ],
    note: "The saved record confirms that the test agent reported the operation complete.",
  },
  articles: {
    label: "Count",
    command: "norn count --eq type:article --by status",
    output: [
      'status       Documents\n(absent)     1\n"draft"      6\n"published"  12',
    ],
    note: "Six drafts, twelve published articles and one article with no status.",
  },
  missing: {
    label: "Find",
    command: "norn find --eq type:article --missing status",
    output: ["Path\narticles/night-trains.md"],
    note: "The missing status belongs to Night trains.",
  },
  repair: {
    label: "Preview",
    command: "norn repair --rule articles --threshold declared --dry-run",
    output: [
      'Preview for notes. Nothing written.\n"repair-1"  "articles/night-trains.md"  Set "status" to "draft"',
    ],
    note: "My articles rule supplies the default. This preview shows the first proposed edit.",
  },
  git: {
    label: "Staged diff",
    command: "git diff --cached",
    output: [
      ["bold", "diff --git a/test.ts b/test.ts"],
      "\n",
      ["bold", "index d2dd900..5d820a4 100644"],
      "\n",
      ["bold", "--- a/test.ts"],
      "\n",
      ["bold", "+++ b/test.ts"],
      "\n",
      ["ansi6", "@@ -1 +1 @@"],
      "\n",
      ["ansi1", "-await runOnHost(job)"],
      "\n",
      ["ansi2", "+await runInFreshVM(job)"],
    ],
    note: "The diff shows what changed. It leaves out why the host run was unreliable.",
  },
  sk: {
    label: "Suggestions",
    command: "sk commit --dry-run -n 2",
    output: [
      ["ansi6", "◇"],
      "  Done\n",
      ["ansi2", "│"],
      "\nRun each job in a fresh VM\nIsolate test jobs from the host",
    ],
    note: "Two possible messages for the same change. Neither creates a commit.",
  },
  why: {
    label: "With context",
    command: "sk commit --dry-run -n 1 -c \"Host tests miss file events under load\"",
    output: [
      ["ansi6", "◇"],
      "  Done\n",
      ["ansi2", "│"],
      "\nRun tests in a VM to avoid missed file events under load",
    ],
    note: "Adding a reason makes the commit useful to someone reading it later.",
  },
  pr: {
    label: "Pull request",
    command: "sk pr --dry-run -n 1",
    output: [
      "Title: Run macOS tests in a fresh VM\n\nHost tests missed file events under load. Give each job its own VM so the test starts in a clean environment.",
    ],
    note: "An example title and description from the branch after I commit. The preview leaves the pull request unpublished.",
  },
} satisfies Record<string, Recording>;
