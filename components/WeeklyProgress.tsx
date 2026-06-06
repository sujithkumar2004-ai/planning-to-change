import { getWeekRange } from "@/lib/date-utils";
import { PlannerDayDto, progressKeys } from "@/lib/planner-types";

type WeeklyProgressProps = {
  days: PlannerDayDto[];
  todayIso: string;
};

export function WeeklyProgress({ days, todayIso }: WeeklyProgressProps) {
  const range = getWeekRange(todayIso);
  const weekDays = days.filter((day) => day.date >= range.start && day.date <= range.end);
  const total = weekDays.length * progressKeys.length;
  const done = weekDays.reduce((sum, day) => sum + (day.progress?.dailyScore ?? 0), 0);
  const percent = total ? Math.round((done / total) * 100) : 0;

  return (
    <section className="grid gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_auto]">
      <div>
        <p className="text-xs font-black uppercase text-slate-500">This week</p>
        <h2 className="mt-1 text-2xl font-black text-slate-950">{percent}% complete</h2>
        <p className="mt-1 text-sm text-slate-600">
          {range.start} to {range.end} • {done}/{total} checks done
        </p>
      </div>
      <div className="flex min-w-48 items-center gap-3">
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-emerald-500" style={{ width: `${percent}%` }} />
        </div>
      </div>
    </section>
  );
}
