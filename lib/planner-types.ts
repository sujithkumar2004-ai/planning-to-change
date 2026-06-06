export const progressKeys = [
  "gymDone",
  "gateDone",
  "catDone",
  "daDone",
  "jamMaDone",
  "jamPhDone",
  "revisionDone",
  "mockDone",
  "backlogDone"
] as const;

export type ProgressKey = (typeof progressKeys)[number];

export type PlannerProgress = Record<ProgressKey, boolean> & {
  id: string;
  notes: string | null;
  dailyScore: number;
};

export type PlannerDayDto = {
  id: string;
  date: string;
  dayName: string;
  weekNumber: number;
  phase: string;
  gateTask: string;
  catTask: string | null;
  daTask: string | null;
  jamMaTask: string | null;
  jamPhTask: string | null;
  gymTask: string | null;
  revision: string | null;
  mockTask: string | null;
  backlogTask: string | null;
  progress: PlannerProgress | null;
};

export function calculateDailyScore(progress: Partial<Record<ProgressKey, boolean>>) {
  return progressKeys.reduce((total, key) => total + (progress[key] ? 1 : 0), 0);
}
