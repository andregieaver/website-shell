# Agent Operating Manual

This repo is a website built with Next.js, Supabase, and Tailwind CSS in a Turborepo monorepo.

## Golden Rules

1. **Small diffs**: keep changes focused and reversible.
2. **Safety first**: migrations + RLS + backward compatibility by default.
3. **Evidence-based edits**: read the relevant code before writing new code.
4. **TypeScript strict**: no `any` unless absolutely necessary.

## Repo Structure

```
├── apps/web/          # Next.js application (App Router)
│   ├── app/           # Pages, layouts, API routes
│   └── lib/           # Server utilities
├── packages/db/       # Supabase client wrappers
├── packages/ui/       # Shared UI component library
└── supabase/          # Migrations and config
```

## Standard Change Procedure

1. State a plan in 3-7 bullets.
2. Identify impacted areas: UI, API, DB, RLS.
3. Implement smallest working slice.
4. Provide verification steps.

## Database / Supabase Checklist

For any new table:

- [ ] Migration created in `supabase/migrations/`
- [ ] RLS enabled
- [ ] Policies written (SELECT/INSERT/UPDATE/DELETE as needed)
- [ ] Indexes added for foreign keys and filters
- [ ] Foreign keys defined

## Code Conventions

- **Server components by default** -- use `'use client'` only when needed
- **CSS custom properties** for theming (see `globals.css`)
- **`@repo/ui`** for all shared components (Button, Card, Input, etc.)
- **`@repo/db`** for all Supabase client access
- **`lib/supabase-server.ts`** for server-side Supabase client creation
- **API routes** in `apps/web/app/api/`
- **Zod** for request validation

## UI Components Available

`Button`, `Card`, `CardHeader`, `CardTitle`, `CardContent`, `CardFooter`,
`Badge`, `Input`, `Label`, `Textarea`, `Table`, `TableHeader`, `TableBody`,
`TableRow`, `TableHead`, `TableCell`, `Toaster`, `useToast`

Import from `@repo/ui`.

## Do Not

- Do not cleanup unrelated files
- Do not reformat entire files
- Do not change package managers or tooling configs unless asked
- Do not add heavy dependencies without strong reason
- Do not expose secret keys to the client
