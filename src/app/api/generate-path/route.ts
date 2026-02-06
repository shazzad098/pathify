import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { GeneratePathSchema } from "@/lib/validators";
import { callLLM } from "@/lib/ai/llm";
import { buildPathPrompt } from "@/lib/ai/prompts";

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = GeneratePathSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const { url, language, difficulty } = parsed.data;

  // MVP: accept pasted transcript from client if no provider
  const transcript = body.transcript ?? null;
  if (!transcript) {
    return NextResponse.json({ error: "Transcript missing. Paste transcript to continue." }, { status: 400 });
  }

  // upsert video
  const video = await prisma.video.upsert({
    where: { url },
    update: { transcript },
    create: { url, title: body.title ?? "Untitled video", transcript },
  });

  const prompt = buildPathPrompt({ transcript, url, language, difficulty });

  // If LLM not wired, this will throw: that's fine for now.
  const raw = await callLLM(prompt);

  let modulesJson: any;
  try {
    modulesJson = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "LLM output was not valid JSON." }, { status: 500 });
  }

  const path = await prisma.path.create({
    data: {
      videoId: video.id,
      language,
      difficulty,
      modulesJson,
    },
  });

  return NextResponse.json({ pathId: path.id, path: modulesJson });
}
