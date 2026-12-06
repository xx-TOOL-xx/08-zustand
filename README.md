# 07-routing-nextjs

Homework 7 for the "React and client-side SPA architecture" course: the
Next.js NoteHub app from homework 6 with advanced App Router routing — a
not-found page, filtering notes by tag through parallel routes and a note
preview in a modal through intercepting routes.

Live demo: VERCEL_URL

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- TanStack Query (server prefetch + hydration, client queries and mutations)
- `axios`, Formik + Yup, `use-debounce`, `react-paginate`, `react-hot-toast`
- CSS Modules and `modern-normalize`; ESLint and Prettier

## Running locally

The app needs a personal NoteHub token, which you can create in the backend
documentation: https://notehub-public.goit.study/api/docs

```bash
npm install
cp .env.example .env.local   # then put your token into NEXT_PUBLIC_NOTEHUB_TOKEN
npm run dev
```

Other scripts: `npm run build`, `npm start`, `npm run lint`, `npm run format`.

## Routing

| Route                 | What it shows                                                               |
| --------------------- | --------------------------------------------------------------------------- |
| `/`                   | about NoteHub                                                               |
| `/notes`              | redirects to `/notes/filter/all`                                            |
| `/notes/filter/all`   | all notes, with search, pagination and "Create note +"                      |
| `/notes/filter/{tag}` | the notes with one tag: `Todo`, `Work`, `Personal`, `Meeting`, `Shopping`   |
| `/notes/[id]`         | from a link inside the app: a preview modal; opened directly: the full page |
| anything else         | "404 - Page not found" (`app/not-found.tsx`)                                |

### Filtering by tag: parallel routes

`app/notes/filter/layout.tsx` renders two slots side by side: `@sidebar`
(the tag menu, `SidebarNotes`) and `children` (the notes). The notes come from
the catch-all route `app/notes/filter/[...slug]/page.tsx`. A click on a tag
changes the URL and only the notes slot; the menu and the rest of the page
stay as they are. The backend has no `all` tag and no endpoint for the list of
tags, so the list is defined in `lib/constants.ts` and the `all` filter simply
sends no `tag` parameter. An unknown tag shows the 404 page.

### Note preview: intercepting routes

The root layout has a `@modal` slot. During client-side navigation,
`app/@modal/(.)notes/[id]/page.tsx` intercepts `/notes/[id]`: it prefetches the
note on the server and shows `NotePreview` inside `Modal` over the current
list, which stays in the background. Closing the modal (a backdrop click,
Escape or "← Back") calls `router.back()`, so you return to the exact filter you
came from, e.g. `/notes/filter/Work`. Opening `/notes/[id]` directly (or
refreshing) renders the full note page instead. `@modal/default.tsx` and
`@modal/[...catchAll]` render nothing when no note is open.

## Structure

```
app/
├── layout.tsx (with @modal), page.tsx, not-found.tsx, loading.tsx
├── @modal/   default.tsx, [...catchAll]/, (.)notes/[id]/ (NotePreview)
└── notes/
    ├── page.tsx (redirect), error.tsx, NoteDetails.client.tsx, [id]/
    └── filter/
        ├── layout.tsx, LayoutNotes.module.css
        ├── @sidebar/  default.tsx, SidebarNotes.tsx
        └── [...slug]/ page.tsx, Notes.client.tsx
components/   Header, Footer, TanStackProvider, NoteList, NoteForm, Modal,
              Pagination, SearchBox
lib/api/      api.ts (axios instance), notes.ts (fetchNotes with tag,
              fetchNoteById, createNote, deleteNote)
lib/          constants.ts (tags, page size), formatDate.ts
types/        note.ts
```

The styles come from the course's
[react-notehub-styles](https://github.com/goitacademy/react-notehub-styles)
repository (branch `hw-07`).
