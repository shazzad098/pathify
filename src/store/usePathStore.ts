import { create } from "zustand";

type State = {
  selectedLessonId: string | null;
  selectLesson: (id: string) => void;
};

export const usePathStore = create<State>((set) => ({
  selectedLessonId: null,
  selectLesson: (id) => set({ selectedLessonId: id }),
}));
