"use client";

import { useEffect, useState } from "react";
import { usePathStore } from "@/store/usePathStore";

export default function LessonView({ pathId, modulesJson }: { pathId: string; modulesJson: any }) {
  const { selectedLessonId, selectLesson } = usePathStore();
  const [lesson, setLesson] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  // default first lesson
  useEffect(() => {
    if (!selectedLessonId) {
      const first = modulesJson?.modules?.[0]?.lessons?.[0]?.lessonId;
      if (first) selectLesson(first);
    }
  }, [modulesJson, selectedLessonId, selectLesson]);

  useEffect(() => {
    if (!selectedLessonId) return;

    (async () => {
      setLoading(true);
      setErr(null);
      try {
        const res = await fetch("/api/generate-lesson", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pathId, lessonId: selectedLessonId }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error ?? "Failed to load lesson");
        setLesson(data.lesson);
      } catch (e: any) {
        setErr(e?.message ?? "Error");
      } finally {
        setLoading(false);
      }
    })();
  }, [pathId, selectedLessonId]);

  if (!selectedLessonId) return <div>Select a lesson</div>;
  if (loading) return <div>Loading lesson...</div>;
  if (err) return <div className="text-red-600">{err}</div>;
  if (!lesson) return <div>No lesson</div>;

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold">{lesson.title}</h1>
      <p className="text-sm text-neutral-600 mt-1">
        {lesson.timestampStart}–{lesson.timestampEnd} • ~{lesson.estimatedTimeMinutes} min
      </p>

      <div className="mt-6 space-y-6">
        <section>
          <h3 className="font-semibold">Explanation</h3>
          <div className="mt-2 whitespace-pre-wrap leading-7">{lesson.explanation}</div>
        </section>

        <section>
          <h3 className="font-semibold">Example</h3>
          <div className="mt-2 rounded-xl border p-4 whitespace-pre-wrap">{lesson.example?.content}</div>
        </section>

        <section>
          <h3 className="font-semibold">Exercises</h3>
          <div className="mt-3 space-y-3">
            {(lesson.exercises ?? []).map((ex: any, i: number) => (
              <ExerciseCard key={i} ex={ex} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function ExerciseCard({ ex }: { ex: any }) {
  const [showHint, setShowHint] = useState(false);
  const [showSol, setShowSol] = useState(false);

  return (
    <div className="rounded-xl border p-4">
      <p className="text-xs uppercase tracking-wide text-neutral-500">{ex.level}</p>
      <p className="mt-2">{ex.question}</p>

      <div className="mt-3 flex gap-2">
        <button className="text-sm underline" onClick={() => setShowHint((s) => !s)}>
          {showHint ? "Hide hint" : "Show hint"}
        </button>
        <button className="text-sm underline" onClick={() => setShowSol((s) => !s)}>
          {showSol ? "Hide solution" : "Show solution"}
        </button>
      </div>

      {showHint && <div className="mt-3 text-sm text-neutral-700 whitespace-pre-wrap">{ex.hint}</div>}
      {showSol && <div className="mt-3 text-sm text-neutral-900 whitespace-pre-wrap">{ex.solution}</div>}
    </div>
  );
}
