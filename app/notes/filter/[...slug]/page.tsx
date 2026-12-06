import { notFound } from "next/navigation";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { fetchNotes } from "@/lib/api/notes";
import { ALL_NOTES_FILTER, NOTE_TAGS, NOTES_PER_PAGE } from "@/lib/constants";
import type { NoteTag } from "@/types/note";
import NotesClient from "./Notes.client";

// The list changes with every created or deleted note: render on each request.
export const dynamic = "force-dynamic";

const isNoteTag = (value: string): value is NoteTag =>
  (NOTE_TAGS as string[]).includes(value);

export default async function FilteredNotes({
  params,
}: PageProps<"/notes/filter/[...slug]">) {
  const { slug } = await params;
  const filter = slug[0];

  // Only /notes/filter/all and /notes/filter/<known tag> exist.
  if (slug.length > 1 || (filter !== ALL_NOTES_FILTER && !isNoteTag(filter))) {
    notFound();
  }

  // "all" is not a backend tag: leave the tag out to get every note.
  const tag = filter === ALL_NOTES_FILTER ? undefined : (filter as NoteTag);

  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey: ["notes", filter, 1, ""],
    queryFn: () =>
      fetchNotes({ page: 1, perPage: NOTES_PER_PAGE, search: "", tag }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient key={filter} tag={tag} />
    </HydrationBoundary>
  );
}
