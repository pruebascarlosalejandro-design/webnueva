import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Email logs are currently created manually (paste subject + body).
// FUTURE INTEGRATION PLACEHOLDER: a Gmail MCP-backed sync job will create
// these rows automatically — see the note in src/lib/anthropic.ts.

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const projectId = searchParams.get("projectId") || undefined;
  const clientId = searchParams.get("clientId") || undefined;

  const emails = await prisma.emailLog.findMany({
    where: {
      projectId: projectId || undefined,
      clientId: clientId || undefined,
    },
    include: { project: true, client: true },
    orderBy: { receivedAt: "desc" },
  });
  return NextResponse.json(emails);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const email = await prisma.emailLog.create({
    data: {
      projectId: body.projectId || null,
      clientId: body.clientId || null,
      subject: body.subject,
      body: body.body || null,
      summary: body.summary || null,
      receivedAt: body.receivedAt ? new Date(body.receivedAt) : new Date(),
      sourceAccount: body.sourceAccount || null,
    },
  });
  return NextResponse.json(email, { status: 201 });
}
