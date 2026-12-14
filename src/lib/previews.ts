import { recordings, type Recording } from './recordings';

type Step = { label: string; note: string } & (
  | { rows: [string, string][] }
  | { image: string; width: number; height: number; alt: string; crop?: boolean }
  | { chart: 'hugi' }
);

export interface Preview {
  label: string;
  wide?: boolean;
  initial?: number;
  steps: (Step | Recording)[];
}

export const previews: Record<string, Preview | undefined> = {
  heimdall: {
    label: 'Why was the build slow?',
    steps: [
      {
        label: 'History',
        rows: [
          ['10:02 · Build starts', 'Build-01 is using 18% of its CPU.'],
          ['10:04 · CPU reaches 97%', 'The compiler holds 8 GB of memory. Two Aurora sessions are running.'],
          ['10:12 · Build finishes', 'CPU usage drops to 12%.'],
        ],
        note: 'The overlap tells me which sessions to investigate. It doesn’t prove what slowed the build.',
      },
      {
        label: 'Machines',
        image: 'heimdall-machines', width: 1040, height: 400,
        alt: 'Build-01 has an alert at 96% disk usage. Studio is healthy at 51%.',
        note: 'The build machine is almost out of space. Both machines have all their services up.',
      },
      {
        label: 'Agent spend',
        image: 'heimdall-spend', width: 1040, height: 552,
        alt: 'Heimdall shows $20.55 today and active sessions on Aurora and Beacon.',
        note: 'Today’s estimated spend is above the usual $15. Two sessions are still running.',
      },
    ],
  },
  handspike: {
    label: 'Which laptop needs an update?',
    steps: [recordings.plan, recordings.apply, recordings.verify],
  },
  odin: {
    label: 'What would unblock both projects?',
    steps: [
      {
        label: 'Two projects',
        rows: [
          ['Me · On my laptop', 'Read both reports and the build log. What should I fix first?'],
          ['Odin', 'Start with the Mac runner. Both projects are waiting for build-01.'],
        ],
        note: 'I attached the three files to the same thread.',
      },
      {
        label: 'On my phone',
        rows: [
          ['Me · In the same thread', 'Did either project actually run its tests?'],
          ['Odin', 'No. Both jobs timed out waiting for build-01 to pick them up.'],
        ],
        note: 'The files are still in the conversation when I come back on my phone.',
      },
      {
        label: 'Planned',
        rows: [
          ['Heimdall alert', 'The runner on build-01 is down.'],
          ['Odin · Planned response', 'This blocks two releases. Should I ask the fleet agent to restart the runner?'],
        ],
        note: 'I want Odin to spot this automatically and bring me the decision.',
      },
    ],
  },
  mimir: {
    label: 'How do I reproduce the crash?',
    wide: true,
    steps: [
      {
        label: 'Project',
        image: 'mimir-project', width: 1440, height: 900, crop: true,
        alt: 'The Aurora demo board lists AUR-25, Fix crash on cold start, under Now.',
        note: 'Open Task, then Evidence, to see what the last agent learned about the crash in AUR-25.',
      },
      recordings.task,
      recordings.evidence,
      {
        label: 'Decision',
        image: 'mimir-decision', width: 716, height: 840,
        alt: 'Needs you shows one Aurora decision across two tasks. The crash fix is in progress.',
        note: 'One decision on my phone covers both the fix and its tests.',
      },
    ],
  },
  loomcli: {
    label: 'Who’s reading the output?',
    steps: [recordings.table, recordings.records, recordings.help, recordings.overview, recordings.pipe],
  },
  hugi: {
    label: 'How long did I spend waiting?',
    steps: [
      {
        label: 'Hosted jobs',
        chart: 'hugi',
        note: 'Five attempts at the same commit. Three jobs never got a runner.',
      },
      {
        label: 'Local run',
        rows: [
          ['Clone the image', '0.1 seconds'],
          ['Boot macOS', '16.7 seconds'],
          ['Run the Node checks', '136 seconds'],
          ['Result', 'Passed'],
        ],
        note: 'One measured Loom run in a fresh four-core VM on an Apple M4.',
      },
    ],
  },
  muninn: {
    label: 'Can I still open the first sketch?',
    wide: true,
    steps: [
      {
        label: 'Gallery',
        image: 'muninn-gallery', width: 2200, height: 838,
        alt: 'Muninn gallery showing the Brooklyn homepage, Hugi story and illustrated shelf.',
        note: 'Three early designs for this site, together in one collection.',
      },
      {
        label: 'Home',
        image: 'muninn-home', width: 1960, height: 1758,
        alt: 'The Brooklyn introduction with the original three project rows.',
        note: 'The rooftop illustration became the homepage.',
      },
      {
        label: 'Story',
        image: 'muninn-story', width: 1960, height: 1662,
        alt: 'An early Hugi story showing the timing chart.',
        note: 'The Hugi experiment became the model for project stories.',
      },
      {
        label: 'Shelf',
        image: 'muninn-shelf', width: 1960, height: 1674,
        alt: 'The first illustrated tool shelf with Mimir, Hugi and Loom.',
        note: 'The original three illustrations grew into a shelf of ten tools.',
      },
    ],
  },
  norn: {
    label: 'How many drafts do I have?',
    initial: 1,
    steps: [recordings.articles, recordings.missing, recordings.repair],
  },
  skald: {
    label: 'Why did I change the test?',
    steps: [recordings.git, recordings.sk, recordings.why, recordings.pr],
  },
};
