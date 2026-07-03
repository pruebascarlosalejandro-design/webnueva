import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateDailyBriefing } from "@/lib/anthropic";

export async function POST() {
  const now = new Date();
  const weekFromNow = new Date(now.getTime() + 7 * 86400000);

  const [tasks, emails] = await Promise.all([
    prisma.task.findMany({
      where: {
        status: { not: "DONE" },
        dueDate: { lte: weekFromNow },
      },
      include: { project: true },
      orderBy: { dueDate: "asc" },
    }),
    prisma.emailLog.findMany({
      include: { project: true, client: true },
      orderBy: { receivedAt: "desc" },
      take: 10,
    }),
  ]);

  const briefing = await generateDailyBriefing(
    tasks.map((t) => ({
      title: t.title,
      projectName: t.project.name,
      dueDate: t.dueDate ? t.dueDate.toISOString().split("T")[0] : null,
      priority: t.priority,
      status: t.status,
    })),
    emails.map((e) => ({
      subject: e.subject,
      summary: e.summary,
      projectName: e.project?.name ?? null,
      clientName: e.client?.name ?? null,
      receivedAt: e.receivedAt.toISOString().split("T")[0],
    }))
  );

  return NextResponse.json({ briefing, generatedAt: now.toISOString() });
}
