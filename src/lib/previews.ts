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
    label: 'Dashboard view',
    steps: [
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
    label: 'Plan and apply a change',
    steps: [recordings.plan, recordings.apply, recordings.verify],
  },
  odin: {
    label: 'Requests for Odin',
    steps: [
      {
        label: 'Deploy',
        rows: [
          ['Coding agent', 'The new build is ready. Can you deploy it?'],
          ['Odin', 'The test runner is down. I’ll check the alert before I ask for approval.'],
        ],
        note: 'A deployment request meets a live signal from Heimdall.',
      },
      {
        label: 'Investigate',
        rows: [
          ['Coding agent', 'Can you profile the production database? This query got slower.'],
          ['Odin', 'Which query and time window? I’ll ask for approval before I run the profile.'],
        ],
        note: 'Odin would gather context and bring the decision to me.',
      },
      {
        label: 'Plan',
        rows: [
          ['Drew', 'What should we tackle next across my Mimir boards?'],
          ['Odin', 'Two releases are waiting on the same test runner. I’d start there.'],
        ],
        note: 'One dependency can change the order of work across projects.',
      },
    ],
  },
  mimir: {
    label: 'Explore the sample project',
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
    ],
  },
  loomcli: {
    label: 'Loom in the terminal',
    initial: 1,
    steps: [recordings.table, recordings.help, recordings.overview, recordings.pipe],
  },
  hugi: {
    label: 'Compare CI runs',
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
    label: 'Design collection',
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
        note: 'The original three illustrations grew into a shelf of nine tools.',
      },
    ],
  },
  norn: {
    label: 'Count documents',
    initial: 1,
    steps: [recordings.all, recordings.articles],
  },
  skald: {
    label: 'Preview a commit',
    steps: [recordings.git, recordings.sk, recordings.why],
  },
};
