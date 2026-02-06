import { z } from "zod";

export const YouTubeUrlSchema = z.object({
  url: z.string().url().refine((u) => u.includes("youtube.com") || u.includes("youtu.be"), {
    message: "Provide a valid YouTube link",
  }),
});

export const GeneratePathSchema = z.object({
  url: z.string().url(),
  language: z.enum(["en", "bn"]).default("en"),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]).default("beginner"),
});

export const GenerateLessonSchema = z.object({
  pathId: z.string(),
  lessonId: z.string(),
});
