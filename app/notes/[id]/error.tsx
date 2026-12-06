"use client";

interface NoteDetailsErrorProps {
  error: unknown;
}

export default function NoteDetailsError({ error }: NoteDetailsErrorProps) {
  const message = error instanceof Error ? error.message : String(error);

  return <p>Could not fetch note details. {message}</p>;
}
