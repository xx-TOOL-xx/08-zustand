"use client";

import { useState } from "react";
import Link from "next/link";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useDebouncedCallback } from "use-debounce";
import { Toaster } from "react-hot-toast";
import { fetchNotes } from "@/lib/api/notes";
import { ALL_NOTES_FILTER, NOTES_PER_PAGE } from "@/lib/constants";
import type { NoteTag } from "@/types/note";
import SearchBox from "@/components/SearchBox/SearchBox";
import Pagination from "@/components/Pagination/Pagination";
import NoteList from "@/components/NoteList/NoteList";
import css from "./NotesPage.module.css";

const SEARCH_DELAY_MS = 400;

interface NotesClientProps {
  /** The tag to show; undefined shows the notes of every tag. */
  tag?: NoteTag;
}

export default function NotesClient({ tag }: NotesClientProps) {
  const [page, setPage] = useState(1);
  // What the user is typing, and the search actually sent to the backend.
  const [searchText, setSearchText] = useState("");
  const [search, setSearch] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["notes", tag ?? ALL_NOTES_FILTER, page, search],
    queryFn: () => fetchNotes({ page, perPage: NOTES_PER_PAGE, search, tag }),
    // Keep the current page on screen while the next one loads.
    placeholderData: keepPreviousData,
    // A failed request is shown by the route's error.tsx.
    throwOnError: true,
  });

  const notes = data?.notes ?? [];
  const totalPages = data?.totalPages ?? 0;

  const updateSearch = useDebouncedCallback((value: string) => {
    setSearch(value.trim());
    setPage(1);
  }, SEARCH_DELAY_MS);

  const handleSearchChange = (value: string) => {
    setSearchText(value);
    updateSearch(value);
  };

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox value={searchText} onChange={handleSearchChange} />
        {totalPages > 1 && (
          <Pagination
            pageCount={totalPages}
            currentPage={page}
            onPageChange={setPage}
          />
        )}
        <Link href="/notes/action/create" className={css.button}>
          Create note +
        </Link>
      </header>
      {isLoading && <p>Loading, please wait...</p>}
      {notes.length > 0 && <NoteList notes={notes} />}
      <Toaster position="top-center" />
    </div>
  );
}
