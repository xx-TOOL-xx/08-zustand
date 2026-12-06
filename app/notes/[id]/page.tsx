import type { Metadata } from "next";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { fetchNoteById } from "@/lib/api/notes";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";
import NoteDetailsClient from "../NoteDetails.client";

const DESCRIPTION_LENGTH = 160;

export async function generateMetadata({
  params,
}: PageProps<"/notes/[id]">): Promise<Metadata> {
  const { id } = await params;
  const url = `${SITE_URL}/notes/${id}`;

  let title = `Note not found | ${SITE_NAME}`;
  let description = "This note does not exist or could not be loaded.";
  try {
    const note = await fetchNoteById(id);
    title = `${note.title} | ${SITE_NAME}`;
    const text = note.content.trim() || `A ${note.tag} note in NoteHub.`;
    description =
      text.length > DESCRIPTION_LENGTH
        ? `${text.slice(0, DESCRIPTION_LENGTH - 1)}…`
        : text;
  } catch {
    // Keep the "not found" texts; the page itself shows the error.
  }

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      images: [OG_IMAGE],
      type: "article",
    },
  };
}

export default async function NoteDetails({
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
      <NoteDetailsClient />
    </HydrationBoundary>
  );
}
