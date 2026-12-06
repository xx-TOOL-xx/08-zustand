import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { NewNote } from "@/types/note";

export const initialDraft: NewNote = {
  title: "",
  content: "",
  tag: "Todo",
};

interface NoteDraftStore {
  draft: NewNote;
  setDraft: (note: Partial<NewNote>) => void;
  clearDraft: () => void;
}

/**
 * The note being written on /notes/action/create. Persisted to localStorage,
 * so the draft survives a page reload and a Cancel.
 */
export const useNoteStore = create<NoteDraftStore>()(
  persist(
    (set) => ({
      draft: initialDraft,
      setDraft: (note) =>
        set((state) => ({ draft: { ...state.draft, ...note } })),
      clearDraft: () => set({ draft: initialDraft }),
    }),
    {
      name: "notehub-note-draft",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ draft: state.draft }),
      // Rehydrated by NoteForm after mounting, so the server-rendered form and
      // the first client render agree (no hydration mismatch).
      skipHydration: true,
    },
  ),
);
