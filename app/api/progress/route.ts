import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { calculateDailyScore, progressKeys, type ProgressKey } from "@/lib/planner-types";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function PATCH(request: Request) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as {
    plannerDayId?: string;
    field?: ProgressKey;
    value?: boolean;
  };

  if (!body.plannerDayId || !body.field || !progressKeys.includes(body.field)) {
    return NextResponse.json({ error: "Invalid progress payload" }, { status: 400 });
  }

  const current =
    (await prisma.progress.findUnique({
      where: { plannerDayId: body.plannerDayId }
    })) ??
    (await prisma.progress.create({
      data: { plannerDayId: body.plannerDayId }
    }));

  const nextProgress = {
    gymDone: current.gymDone,
    gateDone: current.gateDone,
    catDone: current.catDone,
    daDone: current.daDone,
    jamMaDone: current.jamMaDone,
    jamPhDone: current.jamPhDone,
    revisionDone: current.revisionDone,
    mockDone: current.mockDone,
    backlogDone: current.backlogDone,
    [body.field]: Boolean(body.value)
  };

  const progress = await prisma.progress.update({
    where: { plannerDayId: body.plannerDayId },
    data: {
      [body.field]: Boolean(body.value),
      dailyScore: calculateDailyScore(nextProgress)
    }
  });

  return NextResponse.json({ progress });
}
