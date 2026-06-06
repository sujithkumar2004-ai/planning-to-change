import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { plannerDays } from "@/lib/planner-data";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function POST() {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const results = await prisma.$transaction(
    plannerDays.map((day) =>
      prisma.plannerDay.upsert({
        where: { date: new Date(`${day.date}T00:00:00.000Z`) },
        update: {
          dayName: day.dayName,
          weekNumber: day.weekNumber,
          phase: day.phase,
          gateTask: day.gateTask,
          catTask: day.catTask,
          daTask: day.daTask,
          jamMaTask: day.jamMaTask,
          jamPhTask: day.jamPhTask,
          gymTask: day.gymTask,
          revision: day.revision,
          mockTask: day.mockTask,
          backlogTask: day.backlogTask
        },
        create: {
          date: new Date(`${day.date}T00:00:00.000Z`),
          dayName: day.dayName,
          weekNumber: day.weekNumber,
          phase: day.phase,
          gateTask: day.gateTask,
          catTask: day.catTask,
          daTask: day.daTask,
          jamMaTask: day.jamMaTask,
          jamPhTask: day.jamPhTask,
          gymTask: day.gymTask,
          revision: day.revision,
          mockTask: day.mockTask,
          backlogTask: day.backlogTask,
          progress: { create: {} }
        }
      })
    )
  );

  await prisma.progress.createMany({
    data: results.map((day) => ({ plannerDayId: day.id })),
    skipDuplicates: true
  });

  return NextResponse.json({
    inserted: results.length,
    range: {
      start: plannerDays[0]?.date,
      end: plannerDays.at(-1)?.date
    }
  });
}
