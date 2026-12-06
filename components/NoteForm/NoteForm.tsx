"use client";

import { useEffect, useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { createNote } from "@/lib/api/notes";
import { ALL_NOTES_FILTER, NOTE_TAGS } from "@/lib/constants";
import { useNoteStore } from "@/lib/store/noteStore";
import type { NewNote, NoteTag } from "@/types/note";
import css from "./NoteForm.module.css";

const validationSchema = Yup.object({
  title: Yup.string()
    .trim()
    .min(3, "Title must be at least 3 characters")
    .max(50, "Title must be at most 50 characters")
    .required("Title is required"),
  content: Yup.string().max(500, "Content must be at most 500 characters"),
  tag: Yup.mixed<NoteTag>()
    .oneOf(NOTE_TAGS, "Choose one of the listed tags")
    .required("Tag is required"),
});

type FormErrors = Partial<Record<keyof NewNote, string>>;

type FieldElement = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

export default function NoteForm() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const draft = useNoteStore((state) => state.draft);
  const setDraft = useNoteStore((state) => state.setDraft);
  const clearDraft = useNoteStore((state) => state.clearDraft);
  const [errors, setErrors] = useState<FormErrors>({});

  // Load the saved draft (if any) from localStorage once the form is mounted.
  useEffect(() => {
    void useNoteStore.persist.rehydrate();
  }, []);

  // Back to the page the form was opened from; to the notes list if the form
  // was opened directly.
  const goBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push(`/notes/filter/${ALL_NOTES_FILTER}`);
    }
  };

  const { mutate, isPending } = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      clearDraft();
      goBack();
    },
    onError: () => {
      toast.error("Could not create the note, please try again.");
    },
  });

  // Every change goes straight into the draft.
  const handleChange = (event: ChangeEvent<FieldElement>) => {
    const { name, value } = event.target;
    setDraft({ [name]: value } as Partial<NewNote>);
  };

  // Form Action: React passes the submitted FormData.
  const handleSubmit = (formData: FormData) => {
    const values: NewNote = {
      title: String(formData.get("title") ?? "").trim(),
      content: String(formData.get("content") ?? ""),
      tag: String(formData.get("tag") ?? "") as NoteTag,
    };

    try {
      validationSchema.validateSync(values, { abortEarly: false });
    } catch (error) {
      if (error instanceof Yup.ValidationError) {
        setErrors(
          Object.fromEntries(
            error.inner.map((issue) => [issue.path, issue.message]),
          ),
        );
      }
      return;
    }

    setErrors({});
    mutate(values);
  };

  // Cancel keeps the draft for later.
  const handleCancel = () => {
    goBack();
  };

  return (
    <form className={css.form} action={handleSubmit}>
      <div className={css.formGroup}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          name="title"
          className={css.input}
          value={draft.title}
          onChange={handleChange}
        />
        <span className={css.error}>{errors.title}</span>
      </div>

      <div className={css.formGroup}>
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          name="content"
          rows={8}
          className={css.textarea}
          value={draft.content}
          onChange={handleChange}
        />
        <span className={css.error}>{errors.content}</span>
      </div>

      <div className={css.formGroup}>
        <label htmlFor="tag">Tag</label>
        <select
          id="tag"
          name="tag"
          className={css.select}
          value={draft.tag}
          onChange={handleChange}
        >
          {NOTE_TAGS.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
        <span className={css.error}>{errors.tag}</span>
      </div>

      <div className={css.actions}>
        <button
          type="button"
          className={css.cancelButton}
          onClick={handleCancel}
        >
          Cancel
        </button>
        <button type="submit" className={css.submitButton} disabled={isPending}>
          Create note
        </button>
      </div>
    </form>
  );
}
