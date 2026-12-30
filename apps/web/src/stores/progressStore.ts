import { create } from 'zustand';
import { readStored, writeStored } from '@/stores/prefsStore';

/** Learning progress. Lives in this browser only and proves nothing beyond local activity. */
export type ProgressFlag =
  | 'orbit'
  | 'bep'
  | 'cavitation'
  | 'sync'
  | 'parity'
  | 'quiz'
  | 'blackStart'
  | 'sustainability'
  | 'insights';

interface Persisted {
  components: string[];
  stages: string[];
  scenarios: string[];
  drills: string[];
  challenges: string[];
  flags: ProgressFlag[];
}

type ListKey = Exclude<keyof Persisted, 'flags'>;

interface ProgressState extends Persisted {
  record: (list: ListKey, id: string) => void;
  award: (flag: ProgressFlag) => void;
  resetProgress: () => void;
}

const KEY = 'denryu-progress-v1';
const EMPTY: Persisted = { components: [], stages: [], scenarios: [], drills: [], challenges: [], flags: [] };

export const useProgressStore = create<ProgressState>((set, get) => {
  const save = (partial: Partial<Persisted>) => {
    set(partial);
    const { components, stages, scenarios, drills, challenges, flags } = get();
    writeStored(KEY, { components, stages, scenarios, drills, challenges, flags });
  };
  return {
    ...readStored(KEY, EMPTY),
    record: (list, id) => {
      if (!get()[list].includes(id)) save({ [list]: [...get()[list], id] });
    },
    award: (flag) => {
      if (!get().flags.includes(flag)) save({ flags: [...get().flags, flag] });
    },
    resetProgress: () => save(EMPTY),
  };
});

export interface BadgeDef {
  file: string;
  title: string;
  how: string;
  /** 0..1 completion. */
  progress: (s: Persisted) => number;
}

const flag = (f: ProgressFlag) => (s: Persisted) => (s.flags.includes(f) ? 1 : 0);

export const BADGES: BadgeDef[] = [
  { file: 'badge-01-first-orbit-explorer', title: 'First orbit', how: 'Turn the 3D plant yourself', progress: flag('orbit') },
  { file: 'badge-02-anatomy-36-complete', title: 'All 36 parts', how: 'Open every component in Plant Anatomy', progress: (s) => s.components.length / 36 },
  { file: 'badge-03-journey-9-stages', title: 'Energy Journey', how: 'Visit all 9 stages', progress: (s) => s.stages.length / 9 },
  { file: 'badge-04-bep-sweet-spot-master', title: 'Best efficiency point', how: 'Run the turbine above 91.9% on the operating curve', progress: flag('bep') },
  { file: 'badge-05-cavitation-avoider', title: 'Cavitation avoided', how: 'Clear a cavitation warning in the simulator', progress: flag('cavitation') },
  { file: 'badge-06-sync-250rpm-ace', title: 'Synchronised', how: 'Go from startup to a loaded unit in the simulator', progress: flag('sync') },
  { file: 'badge-07-scenario-a-to-f-veteran', title: 'Scenarios A to F', how: 'Load all six scenarios', progress: (s) => s.scenarios.length / 6 },
  { file: 'badge-08-parity-1e6-verifier', title: 'Parity check', how: 'Compare a challenge against its reference output', progress: flag('parity') },
  { file: 'badge-09-quiz-50-perfect-score', title: 'Quiz', how: 'Answer every quiz question correctly in the Learning Lab', progress: flag('quiz') },
  { file: 'badge-10-black-start-commander', title: 'Black start', how: 'Finish the black-start drill', progress: flag('blackStart') },
  { file: 'badge-11-clean-energy-advocate', title: 'Clean energy', how: 'Open the sustainability topics in the Technical Library', progress: flag('sustainability') },
  {
    file: 'badge-12-denryu-chief-engineer',
    title: 'Chief engineer',
    how: 'Collect the other eleven badges',
    progress: (s) => BADGES.slice(0, 11).filter((b) => b.progress(s) >= 1).length / 11,
  },
];

export const TRACKS: { id: string; title: string; how: string; progress: (s: Persisted) => number }[] = [
  { id: 'anatomy-master', title: 'Plant anatomy', how: 'All 36 components and all 9 journey stages', progress: (s) => (s.components.length / 36 + s.stages.length / 9) / 2 },
  { id: 'simulator-operator', title: 'Simulator operation', how: 'All six scenarios and two operating drills', progress: (s) => (s.scenarios.length / 6 + Math.min(1, s.drills.length / 2)) / 2 },
  { id: 'engineering-analyst', title: 'Engineering analysis', how: 'Six challenges, a parity check and the Insights page', progress: (s) => (Math.min(1, s.challenges.length / 6) + flag('parity')(s) + flag('insights')(s)) / 3 },
];
