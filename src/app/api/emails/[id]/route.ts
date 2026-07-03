import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const data: Record<string, unknown> = {};
  if (body.projectId !== undefined) data.projectId = body.projectId || null;
  if (body.clientId !== undefined) data.clientId = body.clientId || null;
  if (body.summary !== undefined) data.summary = body.summary;

  const email = await prisma.emailLog.update({ where: { id }, data });
  return NextResponse.json(email);
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await prisma.emailLog.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
