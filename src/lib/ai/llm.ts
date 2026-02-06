import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("Missing GEMINI_API_KEY in environment variables.");
}

const ai = new GoogleGenAI({ apiKey });

function stripCodeFences(s: string) {
  // sometimes models return ```json ... ```
  return s
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/```$/i, "")
    .trim();
}

function tryJsonRepair(s: string) {
  // best-effort cleanup: remove leading text before first { or [
  const trimmed = stripCodeFences(s);

  const firstObj = trimmed.indexOf("{");
  const firstArr = trimmed.indexOf("[");
  const start =
    firstObj === -1 ? firstArr : firstArr === -1 ? firstObj : Math.min(firstObj, firstArr);

  if (start > 0) return trimmed.slice(start).trim();
  return trimmed;
}

export async function callLLM(prompt: string): Promise<string> {
  // Model choice: fast + cheap for JSON generation
  // You can switch to "gemini-2.5-flash" if enabled in your key/account.
  const model = process.env.GEMINI_MODEL ?? "gemini-2.0-flash";

  // We force JSON mime type so responses are *more likely* to be valid JSON.
  // This is supported in the GenAI SDK examples/docs. :contentReference[oaicite:1]{index=1}
  const res = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      temperature: 0.2,
      maxOutputTokens: 8192,
    },
  });

  const text = (res as any)?.text ?? (res as any)?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
  const cleaned = tryJsonRepair(text);

  // validate quickly (throw if invalid so API routes can handle)
  JSON.parse(cleaned);

  return cleaned;
}
