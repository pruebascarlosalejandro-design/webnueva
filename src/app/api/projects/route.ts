import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const projects = await prisma.project.findMany({
    include: {
      client: true,
      tasks: true,
      budgetEntries: true,
    },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(projects);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const project = await prisma.project.create({
    data: {
      name: body.name,
      clientId: body.clientId,
      status: body.status || "ACTIVE",
      startDate: body.startDate ? new Date(body.startDate) : null,
      endDate: body.endDate ? new Date(body.endDate) : null,
      description: body.description || null,
      totalBudget: body.totalBudget != null ? Number(body.totalBudget) : null,
      currency: body.currency || "USD",
    },
  });
  return NextResponse.json(project, { status: 201 });
}
