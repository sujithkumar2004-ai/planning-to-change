"use client";

import { useEffect, useMemo, useState } from "react";
import { DayCard } from "@/components/DayCard";
import { Filters, type PlannerFilter } from "@/components/Filters";
import { PhaseDashboard } from "@/components/PhaseDashboard";
import { PlannerHeader } from "@/components/PlannerHeader";
import { WeeklyProgress } from "@/components/WeeklyProgress";
import { clampPlannerDate, getTodayIso, getWeekRange } from "@/lib/date-utils";
import { PlannerDayDto, ProgressKey, progressKeys } from "@/lib/planner-types";

export function DashboardApp() {
  const [days, setDays] = useState<PlannerDayDto[]>([]);
  const [filter, setFilter] = useState<PlannerFilter>("all");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("Loading planner...");
  const todayIso = clampPlannerDate(getTodayIso());

  async function loadDays() {
    const response = await fetch("/api/days", { cache: "no-store" });
    const payload = (await response.json()) as { days?: PlannerDayDto[]; error?: string };

    if (!response.ok) {
      throw new Error(payload.error || "Unable to load planner");
    }

    setDays(payload.days ?? []);
    setStatus("");
  }

  useEffect(() => {
    void loadDays().catch((error) => {
      setStatus(error instanceof Error ? error.message : "Unable to load planner");
    });
  }, []);

  useEffect(() => {
    if (!days.length) {
      return;
    }

    window.setTimeout(() => {
      document.getElementById(`day-${todayIso}`)?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 250);
  }, [days.length, todayIso]);

  const visibleDays = useMemo(() => {
    const query = search.trim().toLowerCase();
    const range = getWeekRange(todayIso);

    return days.filter((day) => {
      const searchable = JSON.stringify(day).toLowerCase();
      if (query && !searchable.includes(query)) {
        return false;
      }

      if (filter === "today") {
        return day.date === todayIso;
      }

      if (filter === "thisWeek") {
        return day.date >= range.start && day.date <= range.end;
      }

      if (filter === "cat") {
        return Boolean(day.catTask);
      }

      if (filter === "gate") {
        return Boolean(day.gateTask);
      }

      if (filter === "mocks") {
        return Boolean(day.mockTask) || day.gateTask.toLowerCase().includes("mock");
      }

      if (filter === "backlog") {
        return Boolean(day.backlogTask) && !day.progress?.backlogDone;
      }

      return true;
    });
  }, [days, filter, search, todayIso]);

  async function handleSeed() {
    setStatus("Seeding planner...");
    const response = await fetch("/api/seed", { method: "POST" });
    const payload = (await response.json()) as { error?: string };
    if (!response.ok) {
      setStatus(payload.error || "Seed failed");
      return;
    }
    await loadDays();
    setStatus("Planner seeded.");
  }

  async function handleProgressChange(plannerDayId: string, field: ProgressKey, value: boolean) {
    setDays((current) =>
      current.map((day) => {
        if (day.id !== plannerDayId) {
          return day;
        }

        const currentProgress = day.progress ?? {
          id: "",
          notes: "",
          dailyScore: 0,
          gymDone: false,
          gateDone: false,
          catDone: false,
          daDone: false,
          jamMaDone: false,
          jamPhDone: false,
          revisionDone: false,
          mockDone: false,
          backlogDone: false
        };
        const nextProgress = { ...currentProgress, [field]: value };

        return {
          ...day,
          progress: {
            ...nextProgress,
            dailyScore: progressKeys.reduce((sum, key) => sum + (nextProgress[key] ? 1 : 0), 0)
          }
        };
      })
    );

    const response = await fetch("/api/progress", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plannerDayId, field, value })
    });

    if (!response.ok) {
      await loadDays();
    }
  }

  async function handleNotesChange(plannerDayId: string, notes: string) {
    setDays((current) =>
      current.map((day) =>
        day.id === plannerDayId && day.progress ? { ...day, progress: { ...day.progress, notes } } : day
      )
    );

    await fetch("/api/notes", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plannerDayId, notes })
    });
  }

  return (
    <main className="mx-auto grid max-w-7xl gap-5 px-4 py-5 md:px-6 lg:px-8">
      <PlannerHeader days={days} todayIso={todayIso} onSeed={handleSeed} onPrint={() => window.print()} />
      {status ? <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm font-bold text-amber-900">{status}</p> : null}
      <WeeklyProgress days={days} todayIso={todayIso} />
      <PhaseDashboard days={days} />
      <Filters active={filter} search={search} onFilterChange={setFilter} onSearchChange={setSearch} />
      <section className="grid gap-4">
        {visibleDays.length ? (
          visibleDays.map((day) => (
            <DayCard
              key={day.id}
              day={day}
              isToday={day.date === todayIso}
              onProgressChange={handleProgressChange}
              onNotesChange={handleNotesChange}
            />
          ))
        ) : (
          <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
            No planner days match this filter.
          </div>
        )}
      </section>
    </main>
  );
}
