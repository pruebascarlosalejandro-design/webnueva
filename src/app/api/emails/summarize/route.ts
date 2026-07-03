import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { summarizeEmail } from "@/lib/anthropic";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { subject, emailBody } = body;

  if (!subject || !emailBody) {
    return NextResponse.json({ error: "subject and emailBody are required" }, { status: 400 });
  }

  const [clients, projects] = await Promise.all([
    prisma.client.findMany({ select: { id: true, name: true } }),
    prisma.project.findMany({ select: { id: true, name: true, clientId: true } }),
  ]);

  const result = await summarizeEmail(subject, emailBody, { clients, projects });
  return NextResponse.json(result);
}
