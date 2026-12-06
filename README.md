# 08-zustand

Homework 8 for the "React and client-side SPA architecture" course, the final
version of NoteHub. On top of homework 7 it adds SEO metadata and Open Graph
tags for every important page, the Roboto font, a separate page for creating a
note and a draft of that note that is saved as you type with Zustand.

Live demo: https://08-zustand-six-virid.vercel.app

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- TanStack Query (server prefetch + hydration, client queries and mutations)
- Zustand with the `persist` middleware for the note draft
- `axios`, Yup, `use-debounce`, `react-paginate`, `react-hot-toast`
- `next/font/google` (Roboto), CSS Modules, `modern-normalize`; ESLint and
  Prettier

## Running locally

The app needs a personal NoteHub token, which you can create in the backend
documentation: https://notehub-public.goit.study/api/docs

```bash
npm install
cp .env.example .env.local   # then put your token into NEXT_PUBLIC_NOTEHUB_TOKEN
npm run dev
```

Other scripts: `npm run build`, `npm start`, `npm run lint`, `npm run format`.

## What is new in homework 8

### SEO and Open Graph

| Page                          | How                                     | Title example             |
| ----------------------------- | --------------------------------------- | ------------------------- |
| every page (`app/layout.tsx`) | `metadata`                              | NoteHub                   |
| `app/not-found.tsx`           | `metadata`                              | Page not found \| NoteHub |
| `/notes/filter/[...slug]`     | `generateMetadata` from the filter      | Work notes \| NoteHub     |
| `/notes/[id]`                 | `generateMetadata` from the note itself | (note title) \| NoteHub   |
| `/notes/action/create`        | `metadata`                              | Create note \| NoteHub    |

Each one sets `title`, `description` and Open Graph `title`, `description`,
`url` and `images` (the course's NoteHub image). URLs are absolute: on Vercel
they use the production domain (`VERCEL_PROJECT_PRODUCTION_URL`), locally
`http://localhost:3000`. The note description is the beginning of the note's
content.

### Roboto

`app/layout.tsx` loads Roboto with `next/font/google` (`weight`, `variable:
"--font-roboto"`, `display: "swap"`, `subsets`), and `globals.css` uses it for
the whole app.

### Creating a note on its own page

"Create note +" in the notes list is now a link to `/notes/action/create`
(`CreateNote` page), so the create-note modal is gone. `NoteForm` keeps its
markup but no longer uses Formik: it is a plain HTML form submitted through a
React Form Action (`action={handleSubmit}`). Validation still uses Yup: the
title is 3 to 50 characters and required, the content at most 500 characters,
the tag one of Todo, Work, Personal, Meeting, Shopping.

### The draft

`lib/store/noteStore.ts` is a Zustand store with `draft` (`title`, `content`,
`tag`), `setDraft(note)` and `clearDraft()`; the initial draft is
`{ title: "", content: "", tag: "Todo" }`. It is persisted to `localStorage`
with the `persist` middleware.

- Every field writes to the draft on `onChange`, so nothing typed is lost.
- Opening `/notes/action/create` again, or reloading it, restores the draft.
- **Cancel** goes back to the previous page and keeps the draft.
- A note created successfully clears the draft and goes back to the previous
  page (or to the notes list if the form was opened directly).
- The store is rehydrated after the form mounts, so the server-rendered form
  and the first render in the browser match.

## Structure

```
app/
├── layout.tsx (metadata, Roboto, @modal), page.tsx, not-found.tsx, loading.tsx
├── @modal/(.)notes/[id]/   note preview modal (intercepting route)
└── notes/
    ├── action/create/       CreateNote page
    ├── filter/              @sidebar tag menu + [...slug] notes list and error.tsx
    └── [id]/                full note page (page.tsx, NoteDetails.client.tsx)
components/   Header, Footer, TanStackProvider, NoteList, NoteForm, Modal,
              Pagination, SearchBox
lib/store/    noteStore.ts
lib/          api.ts, constants.ts, formatDate.ts, seo.ts
types/        note.ts
```

The styles come from the course's
[react-notehub-styles](https://github.com/goitacademy/react-notehub-styles)
repository (branch `hw-08`).
