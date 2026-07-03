import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const accounts = await prisma.monitoredEmailAccount.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(accounts);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const account = await prisma.monitoredEmailAccount.create({
    data: { label: body.label, email: body.email },
  });
  return NextResponse.json(account, { status: 201 });
}
