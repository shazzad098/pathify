import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
  const body = await req.json();
  const { pathId, lessonId, completed, lastPosition } = body;

  if (!pathId || !lessonId) return NextResponse.json({ error: "pathId & lessonId required" }, { status: 400 });

  const saved = await prisma.progress.upsert({
    where: { pathId_lessonId: { pathId, lessonId } },
    update: { completed: !!completed, lastPosition: Number(lastPosition ?? 0) },
    create: { pathId, lessonId, completed: !!completed, lastPosition: Number(lastPosition ?? 0) },
  });

  return NextResponse.json({ progress: saved });
}
