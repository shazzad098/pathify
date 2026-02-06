export function buildPathPrompt(args: {
  transcript: unknown;
  url: string;
  language: "en" | "bn";
  difficulty: "beginner" | "intermediate" | "advanced";
}) {
  return `
You are a learning experience designer.
Generate a learning path STRICT JSON.
Source of truth: transcript + timestamps.
Language: ${args.language}
Difficulty: ${args.difficulty}
YouTube URL: ${args.url}

TRANSCRIPT JSON:
${JSON.stringify(args.transcript).slice(0, 180000)}

Return ONLY JSON with keys: videoTitle,totalDuration,modules.
`;
}

export function buildLessonPrompt(args: {
  transcript: unknown;
  pathJson: unknown;
  lessonId: string;
  language: "en" | "bn";
  difficulty: string;
}) {
  return `
You are a tutor.
Create the requested lesson ONLY.
LessonId: ${args.lessonId}
Language: ${args.language}
Difficulty: ${args.difficulty}

PATH JSON:
${JSON.stringify(args.pathJson).slice(0, 120000)}

TRANSCRIPT JSON:
${JSON.stringify(args.transcript).slice(0, 120000)}

Return ONLY the lesson JSON object matching the schema.
`;
}
