import type { NoteTag } from "@/types/note";

/** Notes per page; the server prefetch and the client query must agree. */
export const NOTES_PER_PAGE = 12;

/** The backend has no endpoint for tags, so the list lives here. */
export const NOTE_TAGS: NoteTag[] = [
  "Todo",
  "Work",
  "Personal",
  "Meeting",
  "Shopping",
];

/** The filter segment that means "no tag filter". */
export const ALL_NOTES_FILTER = "all";
