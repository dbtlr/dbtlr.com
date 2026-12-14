import { recordings, type Recording } from './recordings';

type Step = { label: string; note: string } & (
  | { rows: [string, string][] }
  | { image: string; width: number; height: number; alt: string; crop?: boolean; paired?: boolean }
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
    label: 'Another full disk?',
    steps: [
      {
        label: 'Machines',
        image: 'heimdall-machines', width: 1040, height: 400, paired: true,
        alt: 'The disk on build-01 is 96% full. The disk on studio is 51% full.',
        note: 'All six services on build-01 are up. The disk is 96% full. This is when I want to hear about it.',
      },
      {
        label: 'Fleet check',
        rows: [
          ['I ask my fleet agent', 'Which machines need attention?'],
          ['My agent checks Heimdall', 'There’s a low disk warning on build-01. No active alerts on studio.'],
        ],
        note: 'The agent can check both machines before logging in to either one.',
      },
      {
        label: 'Agent runs',
        image: 'heimdall-spend', width: 1040, height: 552,
        alt: 'Heimdall shows an estimated $20.55 today and active sessions on Aurora and Beacon.',
        note: 'Today’s estimate is $20.55 at API list prices. I can open a session to see which models did the work.',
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
