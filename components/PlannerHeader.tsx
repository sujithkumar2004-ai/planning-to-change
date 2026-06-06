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
    <header className="overflow-hidden rounded-lg border border-slate-800 bg-slate-950 text-white shadow-2xl">
      <div className="grid gap-8 p-5 md:grid-cols-[1fr_340px] md:p-8">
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
          <div className="mt-6 grid max-w-3xl gap-2 sm:grid-cols-3">
            <div className="border-l-4 border-emerald-400 bg-white/5 p-3">
              <p className="text-xs font-bold text-slate-400">Planner days</p>
              <p className="text-2xl font-black">{days.length || 246}</p>
            </div>
            <div className="border-l-4 border-amber-300 bg-white/5 p-3">
              <p className="text-xs font-bold text-slate-400">Today lock</p>
              <p className="text-2xl font-black">{today?.date ?? "Seed DB"}</p>
            </div>
            <div className="border-l-4 border-sky-300 bg-white/5 p-3">
              <p className="text-xs font-bold text-slate-400">Daily checks</p>
              <p className="text-2xl font-black">{progressKeys.length}</p>
            </div>
          </div>
        </div>
        <div className="grid gap-3 rounded-lg border border-white/10 bg-white p-4 text-slate-950">
          <div>
            <p className="text-xs font-bold uppercase text-slate-500">Overall completion</p>
            <p className="text-4xl font-black">{percent}%</p>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full rounded-full bg-emerald-500" style={{ width: `${percent}%` }} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="border border-slate-200 bg-slate-50 p-3">
              <p className="text-slate-500">Today</p>
              <p className="font-black">{today?.date ?? "Seed DB"}</p>
            </div>
            <div className="border border-slate-200 bg-slate-50 p-3">
              <p className="text-slate-500">Checks</p>
              <p className="font-black">
                {done}/{total}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button className="rounded-md bg-slate-950 px-3 py-3 text-sm font-black text-white" onClick={onSeed}>
              Seed
            </button>
            <button className="rounded-md border border-slate-300 px-3 py-3 text-sm font-black" onClick={onPrint}>
              Print/PDF
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
