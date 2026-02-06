"use client";

import { usePathStore } from "@/store/usePathStore";

export default function PathSidebar({ pathId, modulesJson }: { pathId: string; modulesJson: any }) {
  const { selectedLessonId, selectLesson } = usePathStore();

  const modules = modulesJson?.modules ?? [];

  return (
    <div>
      <h2 className="font-semibold">{modulesJson?.videoTitle ?? "Learning Path"}</h2>

      <div className="mt-4 space-y-4">
        {modules.map((m: any, idx: number) => (
          <div key={idx}>
            <p className="text-sm font-medium text-neutral-700">{m.moduleTitle}</p>
            <div className="mt-2 space-y-1">
              {m.lessons.map((l: any) => (
                <button
                  key={l.lessonId}
                  onClick={() => selectLesson(l.lessonId)}
                  className={`w-full text-left rounded-lg px-2 py-1 text-sm ${
                    selectedLessonId === l.lessonId ? "bg-black text-white" : "hover:bg-neutral-100"
                  }`}
                >
                  {l.title}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
