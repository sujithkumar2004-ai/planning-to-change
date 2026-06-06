import { phases } from "@/lib/planner-data";
import { PlannerDayDto, progressKeys } from "@/lib/planner-types";

type PhaseDashboardProps = {
  days: PlannerDayDto[];
};

export function PhaseDashboard({ days }: PhaseDashboardProps) {
  return (
    <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {phases.map((phase) => {
        const phaseDays = days.filter((day) => day.phase === phase.name);
        const total = phaseDays.length * progressKeys.length;
        const done = phaseDays.reduce((sum, day) => sum + (day.progress?.dailyScore ?? 0), 0);
        const percent = total ? Math.round((done / total) * 100) : 0;

        return (
          <article key={phase.name} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-black uppercase text-slate-500">{phase.range}</p>
            <h2 className="mt-2 text-base font-black text-slate-950">{phase.name}</h2>
            <p className="mt-2 min-h-12 text-sm leading-5 text-slate-600">{phase.description}</p>
            <div className="mt-4 flex items-center gap-3">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-slate-950" style={{ width: `${percent}%` }} />
              </div>
              <span className="text-sm font-black text-slate-950">{percent}%</span>
            </div>
          </article>
        );
      })}
    </section>
  );
}
