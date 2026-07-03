import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const projectId = searchParams.get("projectId") || undefined;

  const entries = await prisma.budgetEntry.findMany({
    where: { projectId: projectId || undefined },
    include: { project: { include: { client: true } } },
    orderBy: { date: "desc" },
  });
  return NextResponse.json(entries);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const entry = await prisma.budgetEntry.create({
    data: {
      projectId: body.projectId,
      concept: body.concept,
      amount: Number(body.amount),
      type: body.type,
      date: new Date(body.date),
      notes: body.notes || null,
    },
  });
  return NextResponse.json(entry, { status: 201 });
}
