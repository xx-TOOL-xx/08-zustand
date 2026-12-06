"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { fetchNoteById } from "@/lib/api/notes";
import { formatDate } from "@/lib/formatDate";
import { ALL_NOTES_FILTER } from "@/lib/constants";
import css from "./NoteDetails.module.css";

export default function NoteDetailsClient() {
  const { id } = useParams<{ id: string }>();

  const {
    data: note,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
    // The server already prefetched this note.
    refetchOnMount: false,
    // A missing note (4xx) will not appear on a retry; network and server
    // errors are retried as usual.
    retry: (failureCount, error) =>
      !(isAxiosError(error) && (error.response?.status ?? 500) < 500) &&
      failureCount < 3,
  });

  if (isLoading) {
    return <p>Loading, please wait...</p>;
  }

  if (error || !note) {
    return <p>Something went wrong.</p>;
  }

  const wasEdited = note.updatedAt !== note.createdAt;

  return (
    <main className={css.main}>
      <div className={css.container}>
        <div className={css.item}>
          <div className={css.header}>
            <h2>{note.title}</h2>
          </div>
          <p className={css.tag}>{note.tag}</p>
          <p className={css.content}>{note.content}</p>
          <p className={css.date}>
            {wasEdited
              ? `Updated: ${formatDate(note.updatedAt)}`
              : `Created: ${formatDate(note.createdAt)}`}
          </p>
        </div>
        <Link
          href={`/notes/filter/${ALL_NOTES_FILTER}`}
          className={css.backBtn}
        >
          ← Back to notes
        </Link>
      </div>
    </main>
  );
}
