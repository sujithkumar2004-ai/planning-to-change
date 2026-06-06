-- CreateTable
CREATE TABLE "PlannerDay" (
    "id" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "dayName" TEXT NOT NULL,
    "weekNumber" INTEGER NOT NULL,
    "phase" TEXT NOT NULL,
    "gateTask" TEXT NOT NULL,
    "catTask" TEXT,
    "daTask" TEXT,
    "jamMaTask" TEXT,
    "jamPhTask" TEXT,
    "gymTask" TEXT,
    "revision" TEXT,
    "mockTask" TEXT,
    "backlogTask" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PlannerDay_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Progress" (
    "id" TEXT NOT NULL,
    "plannerDayId" TEXT NOT NULL,
    "gymDone" BOOLEAN NOT NULL DEFAULT false,
    "gateDone" BOOLEAN NOT NULL DEFAULT false,
    "catDone" BOOLEAN NOT NULL DEFAULT false,
    "daDone" BOOLEAN NOT NULL DEFAULT false,
    "jamMaDone" BOOLEAN NOT NULL DEFAULT false,
    "jamPhDone" BOOLEAN NOT NULL DEFAULT false,
    "revisionDone" BOOLEAN NOT NULL DEFAULT false,
    "mockDone" BOOLEAN NOT NULL DEFAULT false,
    "backlogDone" BOOLEAN NOT NULL DEFAULT false,
    "notes" TEXT,
    "dailyScore" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Progress_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PlannerDay_date_key" ON "PlannerDay"("date");

-- CreateIndex
CREATE UNIQUE INDEX "Progress_plannerDayId_key" ON "Progress"("plannerDayId");

-- AddForeignKey
ALTER TABLE "Progress" ADD CONSTRAINT "Progress_plannerDayId_fkey" FOREIGN KEY ("plannerDayId") REFERENCES "PlannerDay"("id") ON DELETE CASCADE ON UPDATE CASCADE;
