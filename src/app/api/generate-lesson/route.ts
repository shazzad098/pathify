import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { GenerateLessonSchema } from "@/lib/validators";
import { callLLM } from "@/lib/ai/llm";
import { buildLessonPrompt } from "@/lib/ai/prompts";

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = GenerateLessonSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const { pathId, lessonId } = parsed.data;

  const path = await prisma.path.findUnique({
    where: { id: pathId },
    include: { video: true },
  });
  if (!path) return NextResponse.json({ error: "Path not found" }, { status: 404 });

  const transcript = path.video.transcript;
  const prompt = buildLessonPrompt({
    transcript,
    pathJson: path.modulesJson,
    lessonId,
    language: (path.language as any) ?? "en",
    difficulty: path.difficulty,
  });

  const raw = await callLLM(prompt);

  try {
    const lesson = JSON.parse(raw);
    return NextResponse.json({ lesson });
  } catch {
    return NextResponse.json({ error: "LLM output was not valid JSON." }, { status: 500 });
  }
}
