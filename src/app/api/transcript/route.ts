import { NextResponse } from "next/server";
import { YouTubeUrlSchema } from "@/lib/validators";
import { getTranscript } from "@/lib/youtube/transcript";

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = YouTubeUrlSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const transcript = await getTranscript(parsed.data.url);

  return NextResponse.json({
    transcript,
    needsPaste: transcript === null,
  });
}
