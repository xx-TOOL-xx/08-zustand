import { redirect } from "next/navigation";
import { ALL_NOTES_FILTER } from "@/lib/constants";

export default function NotesIndex() {
  redirect(`/notes/filter/${ALL_NOTES_FILTER}`);
}
