import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { toDateOnly } from "@/lib/date-utils";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const days = await prisma.plannerDay.findMany({
    include: { progress: true },
    orderBy: { date: "asc" }
  });

  return NextResponse.json({
    days: days.map((day) => ({
      ...day,
      date: toDateOnly(day.date),
      createdAt: undefined,
      updatedAt: undefined,
      progress: day.progress
        ? {
            ...day.progress,
            createdAt: undefined,
            updatedAt: undefined
          }
        : null
    }))
  });
}
