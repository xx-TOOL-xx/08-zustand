import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { fetchNoteById } from "@/lib/api/notes";
import NotePreview from "./NotePreview.client";

/**
 * Intercepts /notes/[id] during client-side navigation: the note opens in a
 * modal over the current list instead of replacing the page.
 */
export default async function NotePreviewModal({
  params,
}: PageProps<"/notes/[id]">) {
  const { id } = await params;
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotePreview />
    </HydrationBoundary>
  );
}
