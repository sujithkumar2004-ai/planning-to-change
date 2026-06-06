import { CAT_END_DATE, PLANNER_END_DATE, PLANNER_START_DATE } from "@/lib/planner-data";

const DAY_MS = 86_400_000;

export function toDateOnly(value: Date | string) {
  const date = typeof value === "string" ? new Date(`${value}T00:00:00.000Z`) : value;
  return date.toISOString().slice(0, 10);
}

export function getTodayIso() {
  return toDateOnly(new Date());
}

export function clampPlannerDate(value = getTodayIso()) {
  if (value < PLANNER_START_DATE) {
    return PLANNER_START_DATE;
  }

  if (value > PLANNER_END_DATE) {
    return PLANNER_END_DATE;
  }

  return value;
}

export function isCatActive(date: string) {
  return date <= CAT_END_DATE;
}

export function getWeekRange(date: string) {
  const active = new Date(`${clampPlannerDate(date)}T00:00:00.000Z`);
  const dayIndex = Math.floor(
    (active.getTime() - new Date(`${PLANNER_START_DATE}T00:00:00.000Z`).getTime()) / DAY_MS
  );
  const startIndex = Math.floor(dayIndex / 7) * 7;
  const start = new Date(new Date(`${PLANNER_START_DATE}T00:00:00.000Z`).getTime() + startIndex * DAY_MS);
  const end = new Date(Math.min(start.getTime() + 6 * DAY_MS, new Date(`${PLANNER_END_DATE}T00:00:00.000Z`).getTime()));

  return {
    start: toDateOnly(start),
    end: toDateOnly(end)
  };
}

export function formatPlannerDate(value: string | Date) {
  return new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC"
  }).format(typeof value === "string" ? new Date(`${value}T00:00:00.000Z`) : value);
}
