import { CAT_END_DATE, PLANNER_END_DATE, PLANNER_START_DATE } from "@/lib/planner-data";
import { PlannerDayDto, progressKeys } from "@/lib/planner-types";

type PlannerHeaderProps = {
  days: PlannerDayDto[];
  todayIso: string;
  onSeed: () => void;
  onPrint: () => void;
};

export function PlannerHeader({ days, todayIso, onSeed, onPrint }: PlannerHeaderProps) {
  const total = days.length * progressKeys.length;
  const done = days.reduce((sum, day) => sum + (day.progress?.dailyScore ?? 0), 0);
  const today = days.find((day) => day.date === todayIso) ?? days[0];
  const percent = total ? Math.round((done / total) * 100) : 0;

  return (
    <header className="overflow-hidden rounded-lg border border-white/10 bg-[#111827] text-white shadow-2xl">
      <div className="grid gap-8 p-6 md:grid-cols-[1fr_auto] md:p-8">
        <div>
          <p className="text-xs font-black uppercase tracking-normal text-amber-300">
            Exam Planner • {PLANNER_START_DATE} to {PLANNER_END_DATE}
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black leading-none tracking-normal md:text-6xl">
            GATE ME + CAT + DA/JAM execution dashboard
          </h1>
          <p className="mt-4 max-w-4xl text-sm leading-6 text-slate-300 md:text-base">
            PostgreSQL-backed daily tasks, checkboxes, notes, weekly progress, and a CAT finish lock on{" "}
            <span className="font-black text-emerald-300">{CAT_END_DATE}</span>.
          </p>
        </div>
        <div className="grid min-w-64 gap-3 rounded-lg border border-white/10 bg-white/5 p-4">
          <div>
            <p className="text-xs font-bold uppercase text-slate-400">Overall</p>
            <p className="text-4xl font-black">{percent}%</p>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full rounded-full bg-emerald-400" style={{ width: `${percent}%` }} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-md bg-white/5 p-3">
              <p className="text-slate-400">Today</p>
              <p className="font-black">{today?.date ?? "Seed DB"}</p>
            </div>
            <div className="rounded-md bg-white/5 p-3">
              <p className="text-slate-400">Checks</p>
              <p className="font-black">
                {done}/{total}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button className="rounded-md bg-white px-3 py-3 text-sm font-black text-slate-950" onClick={onSeed}>
              Seed
            </button>
            <button className="rounded-md border border-white/15 px-3 py-3 text-sm font-black" onClick={onPrint}>
              Print/PDF
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
