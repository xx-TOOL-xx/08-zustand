"use client";

import { useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { fetchNoteById } from "@/lib/api/notes";
import { formatDate } from "@/lib/formatDate";
import Modal from "@/components/Modal/Modal";
import css from "./NotePreview.module.css";

export default function NotePreview() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const {
    data: note,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
    refetchOnMount: false,
    retry: (failureCount, error) =>
      !(isAxiosError(error) && (error.response?.status ?? 500) < 500) &&
      failureCount < 3,
  });

  // Closing goes back to the page the modal was opened from.
  const handleClose = useCallback(() => router.back(), [router]);

  return (
    <Modal onClose={handleClose}>
      {isLoading && <p>Loading, please wait...</p>}
      {!isLoading && (error || !note) && <p>Something went wrong.</p>}
      {note && (
        <div className={css.container}>
          <div className={css.item}>
            <div className={css.header}>
              <h2>{note.title}</h2>
            </div>
            <p className={css.tag}>{note.tag}</p>
            <p className={css.content}>{note.content}</p>
            <p className={css.date}>
              {note.updatedAt !== note.createdAt
                ? `Updated: ${formatDate(note.updatedAt)}`
                : `Created: ${formatDate(note.createdAt)}`}
            </p>
          </div>
          <button type="button" className={css.backBtn} onClick={handleClose}>
            ← Back
          </button>
        </div>
      )}
    </Modal>
  );
}
