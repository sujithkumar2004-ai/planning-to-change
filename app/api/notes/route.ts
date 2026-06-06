import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { calculateDailyScore } from "@/lib/planner-types";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function PATCH(request: Request) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as {
    plannerDayId?: string;
    notes?: string;
  };

  if (!body.plannerDayId) {
    return NextResponse.json({ error: "plannerDayId is required" }, { status: 400 });
  }

  const current = await prisma.progress.findUnique({
    where: { plannerDayId: body.plannerDayId }
  });

  const progress = await prisma.progress.upsert({
    where: { plannerDayId: body.plannerDayId },
    update: { notes: body.notes ?? "" },
    create: {
      plannerDayId: body.plannerDayId,
      notes: body.notes ?? "",
      dailyScore: current ? calculateDailyScore(current) : 0
    }
  });

  return NextResponse.json({ progress });
}
