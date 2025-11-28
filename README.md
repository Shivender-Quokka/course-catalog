# Course Catalog

A small Next.js (App Router) project demonstrating a course listing/catalog UI with bookmarking and reviews.

## Overview

- Tech: `Next.js` (v16), `React` (v19), `TypeScript`, `Tailwind CSS`.
- Purpose: Example fullstack-ish frontend that reads course data from `data/courses.json`, exposes a local API route, and provides UI for listing courses, searching, filtering, bookmarking, and adding reviews.

## Key Features

- Course list with search and filter (`app/_components/ui/CourseSearch`, `CourseFilter`).
- Course cards and details (`app/_components/CourseCard.tsx`, `CourseDetailsDialog.tsx`).
- Add and display course reviews (`ReviewForm.tsx`, `ReviewList.tsx`, `CourseReview.tsx`).
- Bookmarking (client-side; localstorage) and a `my-bookmarks` page.
- Lightweight local API route: `api/courses/route.ts` serves courses data.
- Reusable UI primitives in `components/ui/` (button, card, dialog, input, textarea, etc.).

## Repo Structure (important files)

- `app/` – Next.js App Router pages and layouts.
  - `page.tsx` – Home / main catalog page.
  - `_components/` – App-specific UI components and small dialogs/forms.
  - `my-bookmarks/` – Bookmarked courses page.
- `components/ui/` – Shared UI primitives (buttons, card, dialog, inputs, star ratings).
- `api/courses/route.ts` – API route that returns the courses JSON.
- `data/courses.json` – Seed/sample course data used by the API and the app.
- `lib/utils.ts` – Small utility helpers.
- `store/index.tsx` – Client store for bookmarks (and possibly other client state).
- `__test__/` – Jest + Testing Library tests (example tests present).

## Scripts

Available scripts (from `package.json`):

- `npm run dev` – Run development server (`next dev`).
- `npm run build` – Build for production (`next build`).
- `npm run start` – Start the production server (`next start`).
- `npm run lint` – Run ESLint.
- `npm run test` – Run Jest tests.

## How to Run, Test & Deploy

1. Install dependencies:

```bash
npm install
```

2. Run the dev server (hot-reloads):

```bash
npm run dev
# open http://localhost:3000
```

3. Build for production:

```bash
npm run build
```

4. Start the production server (after `build`):

```bash
npm run start
```

5. Run tests:

```bash
npm run test
```

## Choices — Short Explanation

- **Why Next.js (App Router)**: Next.js provides first-class routing, page/layout composition, server components, and lightweight route handlers for building APIs. The App Router organizes UI into a file-based layout that maps directly to the app tree, simplifying development and improving performance.

- **Why Context API for state (bookmarks, simple client state)**: The React Context API is built-in, simple to use, and suitable for small/medium client-side state like bookmarks and filters. It avoids extra dependencies and is easy to test.