"use client";

import { ChangeEvent, useMemo, useState } from "react";
import { isCatActive } from "@/lib/date-utils";
import { PlannerDayDto, ProgressKey, progressKeys } from "@/lib/planner-types";

type DayCardProps = {
  day: PlannerDayDto;
  isToday: boolean;
  onProgressChange: (plannerDayId: string, field: ProgressKey, value: boolean) => Promise<void>;
  onNotesChange: (plannerDayId: string, notes: string) => Promise<void>;
};

const checkLabels: Record<ProgressKey, string> = {
  gymDone: "Gym",
  gateDone: "GATE ME",
  catDone: "CAT",
  daDone: "DA",
  jamMaDone: "JAM MA",
  jamPhDone: "JAM PH",
  revisionDone: "Revision",
  mockDone: "Mock/PYQ",
  backlogDone: "Backlog"
};

const taskMap: { title: string; key: keyof PlannerDayDto; field: ProgressKey }[] = [
  { title: "Gym", key: "gymTask", field: "gymDone" },
  { title: "GATE ME", key: "gateTask", field: "gateDone" },
  { title: "CAT", key: "catTask", field: "catDone" },
  { title: "DA", key: "daTask", field: "daDone" },
  { title: "JAM MA", key: "jamMaTask", field: "jamMaDone" },
  { title: "JAM PH", key: "jamPhTask", field: "jamPhDone" },
  { title: "Revision", key: "revision", field: "revisionDone" },
  { title: "Mock/PYQ", key: "mockTask", field: "mockDone" },
  { title: "Backlog", key: "backlogTask", field: "backlogDone" }
];

export function DayCard({ day, isToday, onProgressChange, onNotesChange }: DayCardProps) {
  const [notes, setNotes] = useState(day.progress?.notes ?? "");
  const [savingField, setSavingField] = useState<ProgressKey | null>(null);
  const score = day.progress?.dailyScore ?? 0;
  const isDone = score === progressKeys.length;

  const visibleTasks = useMemo(
    () =>
      taskMap.map((task) => ({
        ...task,
        value:
          task.key === "catTask" && !isCatActive(day.date)
            ? "CAT prep closed on 2026-11-20. Use this slot for GATE/JAM/DA recovery."
            : (day[task.key] as string | null)
      })),
    [day]
  );

  async function handleCheck(field: ProgressKey, event: ChangeEvent<HTMLInputElement>) {
    setSavingField(field);
    await onProgressChange(day.id, field, event.target.checked);
    setSavingField(null);
  }

  async function handleNotesBlur() {
    await onNotesChange(day.id, notes);
  }

  return (
    <article
      id={`day-${day.date}`}
      className={`grid gap-4 rounded-lg border bg-white p-3 shadow-sm transition md:grid-cols-[150px_1fr] md:p-4 ${
        isToday ? "border-amber-400 ring-4 ring-amber-100" : "border-slate-200"
      } ${isDone ? "bg-emerald-50/60" : ""}`}
    >
      <aside className="border border-slate-200 bg-slate-950 p-4 text-white md:sticky md:top-24 md:self-start">
        <p className="text-xs font-black uppercase text-slate-400">
          {day.dayName}
          {isToday ? " • Today" : ""}
        </p>
        <p className="mt-2 text-2xl font-black">{day.date.slice(5)}</p>
        <p className="mt-1 text-xs text-slate-400">Week {day.weekNumber}</p>
        <p className="mt-4 text-sm font-black">
          {score}/{progressKeys.length}
        </p>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-700">
          <div className="h-full rounded-full bg-emerald-500" style={{ width: `${(score / progressKeys.length) * 100}%` }} />
        </div>
      </aside>
      <div className="min-w-0">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-700">{day.phase}</span>
          {day.gymTask ? <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-800">Gym Day</span> : null}
          {day.mockTask ? <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-black text-rose-800">Mock</span> : null}
          {day.catTask ? <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-800">CAT Active</span> : null}
        </div>
        <div className="mt-4 grid gap-3 lg:grid-cols-3">
          {visibleTasks.map((task) => (
            <section
              key={task.field}
              className={`border p-3 ${
                day.progress?.[task.field] ? "border-emerald-300 bg-emerald-50" : "border-slate-200 bg-slate-50"
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  className="mt-1 h-4 w-4 accent-emerald-600"
                  type="checkbox"
                  checked={Boolean(day.progress?.[task.field])}
                  disabled={savingField === task.field}
                  onChange={(event) => void handleCheck(task.field, event)}
                />
                <div>
                  <h3 className="text-sm font-black text-slate-950">{task.title}</h3>
                  <p className="mt-1 text-sm leading-5 text-slate-600">{task.value || "Recovery / optional support block."}</p>
                </div>
              </div>
            </section>
          ))}
        </div>
        <div className="mt-4 grid gap-2">
          <label className="text-xs font-black uppercase text-slate-500" htmlFor={`notes-${day.id}`}>
            Daily notes
          </label>
          <textarea
            id={`notes-${day.id}`}
            className="min-h-24 resize-y rounded-lg border border-slate-300 bg-white p-3 text-sm outline-none ring-emerald-500 focus:ring-2"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            onBlur={handleNotesBlur}
            placeholder="Mistakes, backlog, mock score, formula gaps..."
          />
        </div>
      </div>
    </article>
  );
}

export { checkLabels };
