import css from "./LayoutNotes.module.css";

/**
 * Two parallel slots: the tag menu (@sidebar) and the notes (children). A
 * click on a tag changes only the notes slot, the menu stays in place.
 */
export default function NotesFilterLayout({
  children,
  sidebar,
}: LayoutProps<"/notes/filter">) {
  return (
    <section className={css.container}>
      <aside className={css.sidebar}>{sidebar}</aside>
      <div className={css.notesWrapper}>{children}</div>
    </section>
  );
}
