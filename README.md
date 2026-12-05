# Body Sit

Body Sit is a linen ledger for minutes and a body word the person types. It does not count sittings. Each note stores a number of minutes, the word, and a short note.

The `BODY_NOTE` job files the minutes and the body word. If the note contains the whole word pain, it also files **Share this note with a clinician.** Painful and painless do not match. The job does not suggest treatment.

`noteEnabled` controls the job. When the flag is off, the job status becomes `skipped` and the stored lines stay unchanged. When the flag is on, the job writes the filing. A whole-word pain note also receives the share line.

The seeded member, Mara Ellison, has two notes:

- 3 December 2026: 8 minutes, shoulder, note "tight after the desk". No pain word, so no share line. Filing: `8 minutes, shoulder`.
- 4 December 2026: 6 minutes, knee, note "pain on the stair". The share line is present. Filing: `6 minutes, knee`.

The seed first runs those notes while `noteEnabled` is off, which records two skips, then turns the flag on and files both notes. `noteEnabled` is on when the seed finishes.

Staff can run the office. Staff cannot edit roles and cannot delete users. Those two actions stay with an admin, and the server actions refuse them for a staff session.

Website: https://imrandev.bd

## Features

- **Typed body word.** The person types the word. There is no region menu and no sitting counter.
- **Olive minute chip.** Minutes render as a chip on linen, in light and in dark.
- **BODY_NOTE.** The job files the minutes and the body word. A whole-word pain match also files the share line.
- **noteEnabled.** Off means the job status is skipped and stored lines stay put. On means the job writes.
- **Plain and share views.** Plain notes have a filing and no share line. The share view lists notes that carry the sentence.
- **CSV.** Download your rows, or, with permission, every row on the install.
- **Roles.** Admin, staff, and member. Staff cannot edit roles or delete users. The server actions refuse those requests.
- **Journal.** Published posts explain the chip, the whole word, and why the share line is not a plan.

## Stack

Next.js 15 App Router, TypeScript, Tailwind CSS, Prisma, SQLite at `prisma/dev.db`, bcryptjs, and jose (HS256 httpOnly JWT) with middleware. Roles are ADMIN, STAFF, and USER. The only job type is `BODY_NOTE`.

There is no Redis, email delivery, checkout, file upload, or live model call.

## Setup

```bash
cd apps/body-sit-agent
npm install
npx prisma migrate deploy
npm run db:seed
npm run build
npm run jobs
```

`npm run jobs` processes due `BODY_NOTE` rows from the command line. The office jobs page has a button that does the same work.

## Logins

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@bodysit.test | Admin12345! |
| Staff | staff@bodysit.test | Staff12345! |
| Member | user@bodysit.test | User12345! |

## Pages

Public: `/`, `/about`, `/how-it-works`, `/body-word`, `/minute-chip`, `/share-line`, `/features`, `/pricing`, `/blog`, `/blog/[slug]`, `/faq`, `/contact`, `/privacy`, `/terms`, `/disclaimer`, `/accessibility`, `/login`, `/register`, `/server-error`.

Desk: `/dashboard`, `/ledger`, `/ledger/new`, `/ledger/[id]`, `/ledger/[id]/edit`, `/chips`, `/words`, `/share`, `/plain`, `/week`, `/export`, `/guide`, `/notifications`, `/profile`, `/settings`.

Office: `/admin`, `/admin/notes`, `/admin/notes/new`, `/admin/notes/[id]`, `/admin/notes/[id]/edit`, `/admin/users`, `/admin/users/new`, `/admin/users/[id]`, `/admin/roles`, `/admin/roles/[id]`, `/admin/permissions`, `/admin/jobs`, `/admin/jobs/[id]`, `/admin/audit`, `/admin/settings`, `/admin/blog`, `/admin/blog/new`, `/admin/blog/[id]`, `/admin/contacts`, `/admin/contacts/[id]`, `/admin/notifications`, `/admin/testimonials`, `/admin/pricing`, `/admin/media`, `/admin/export`.

Also `/forbidden`, `error.tsx`, `global-error.tsx`, and CSV at `/api/notes/export`. The CSV columns are person, email, sat_on, minutes, body_word, note, filing, and share_line. There is no `/500` route.

## Contact
Imran Ahmed
Email: me@imrandev.bd
GitHub: https://github.com/imranbru99
