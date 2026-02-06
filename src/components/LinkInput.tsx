"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LinkInput() {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [language, setLanguage] = useState<"en" | "bn">("en");
  const [difficulty, setDifficulty] = useState<"beginner" | "intermediate" | "advanced">("beginner");
  const [transcript, setTranscript] = useState("");
  const [loading, setLoading] = useState(false);
  const [needsPaste, setNeedsPaste] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function checkTranscript() {
    setError(null);
    const res = await fetch("/api/transcript", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
    const data = await res.json();
    setNeedsPaste(!!data.needsPaste);
  }

  async function generatePath() {
    setLoading(true);
    setError(null);

    try {
      // quick check
      await checkTranscript();

      const res = await fetch("/api/generate-path", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url,
          language,
          difficulty,
          title: "YouTube Tutorial",
          transcript: transcript ? transcriptToJson(transcript) : null,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error ?? "Failed to generate path");
        setLoading(false);
        return;
      }

      router.push(`/path/${data.pathId}`);
    } catch (e: any) {
      setError(e?.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border p-5 space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium">YouTube Link</label>
        <input
          className="w-full rounded-xl border px-3 py-2"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://www.youtube.com/watch?v=..."
        />
      </div>

      <div className="flex gap-3">
        <select className="rounded-xl border px-3 py-2" value={language} onChange={(e) => setLanguage(e.target.value as any)}>
          <option value="en">English</option>
          <option value="bn">বাংলা</option>
        </select>
        <select className="rounded-xl border px-3 py-2" value={difficulty} onChange={(e) => setDifficulty(e.target.value as any)}>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
      </div>

      <div className="rounded-xl bg-neutral-50 p-4">
        <p className="text-sm text-neutral-700">
          Transcript provider এখনো wired না থাকলে, এখানে transcript paste করলেই MVP চলবে।
        </p>
        <textarea
          className="mt-3 w-full h-40 rounded-xl border p-3"
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          placeholder="Paste transcript text here (with or without timestamps)..."
        />
      </div>

      {error && <p className="text-sm text-red-600">{String(error)}</p>}

      <button
        className="w-full rounded-xl bg-black text-white py-2 disabled:opacity-50"
        onClick={generatePath}
        disabled={!url || loading}
      >
        {loading ? "Generating..." : "Generate Learning Path"}
      </button>

      {needsPaste && (
        <p className="text-xs text-amber-700">
          Transcript পাওয়া যায়নি—paste করলে generate হবে।
        </p>
      )}
    </div>
  );
}

// super-MVP: convert free text into a minimal JSON transcript array
function transcriptToJson(text: string) {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  return lines.map((t, i) => ({ start: i * 10, dur: 10, text: t }));
}
