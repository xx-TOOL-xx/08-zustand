import Link from "next/link";
import { ALL_NOTES_FILTER, NOTE_TAGS } from "@/lib/constants";
import css from "./SidebarNotes.module.css";

export default function SidebarNotes() {
  return (
    <ul className={css.menuList}>
      <li className={css.menuItem}>
        <Link
          href={`/notes/filter/${ALL_NOTES_FILTER}`}
          className={css.menuLink}
        >
          All notes
        </Link>
      </li>
      {NOTE_TAGS.map((tag) => (
        <li key={tag} className={css.menuItem}>
          <Link href={`/notes/filter/${tag}`} className={css.menuLink}>
            {tag}
          </Link>
        </li>
      ))}
    </ul>
  );
}
