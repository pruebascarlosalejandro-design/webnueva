import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const projectId = searchParams.get("projectId") || undefined;
  const status = searchParams.get("status") || undefined;
  const priority = searchParams.get("priority") || undefined;

  const tasks = await prisma.task.findMany({
    where: {
      projectId: projectId || undefined,
      status: (status as never) || undefined,
      priority: (priority as never) || undefined,
    },
    include: { project: { include: { client: true } } },
    orderBy: { dueDate: "asc" },
  });
  return NextResponse.json(tasks);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const task = await prisma.task.create({
    data: {
      title: body.title,
      projectId: body.projectId,
      assignedTo: body.assignedTo || null,
      status: body.status || "TODO",
      dueDate: body.dueDate ? new Date(body.dueDate) : null,
      priority: body.priority || "MEDIUM",
      notes: body.notes || null,
    },
  });
  return NextResponse.json(task, { status: 201 });
}
