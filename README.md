# Website Shell

A production-ready website template using the following stack:

- **Next.js 16** (App Router, Turbopack)
- **React 19**
- **TypeScript 5** (strict mode)
- **Tailwind CSS 4** (CSS-first config, custom theme tokens)
- **Supabase** (Auth, Database, RLS)
- **Turborepo** (monorepo orchestration)

## Structure

```
├── apps/
│   └── web/             # Next.js application
│       ├── app/         # App Router pages and layouts
│       └── lib/         # Server utilities (Supabase client, etc.)
├── packages/
│   ├── db/              # Supabase client wrappers (browser, server, service)
│   └── ui/              # Shared UI component library
├── supabase/
│   ├── config.toml      # Supabase project config
│   └── migrations/      # SQL migrations
├── turbo.json           # Turborepo config
└── package.json         # Root workspace config
```

## Getting Started

1. **Clone and install:**

   ```bash
   git clone <this-repo>
   cd <repo-name>
   npm install
   ```

2. **Set up environment:**

   ```bash
   cp .env.example .env
   # Fill in your Supabase project URL, anon key, and service role key
   ```

3. **Run development server:**

   ```bash
   npm run dev
   ```

4. **Build for production:**

   ```bash
   npm run build
   ```

## Supabase Setup

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Copy the project URL and keys into `.env`
3. Run migrations: `npx supabase db push`

## Deployment

This template is optimized for **Vercel**:

1. Connect the repo to Vercel
2. Set the root directory to `apps/web`
3. Add environment variables
4. Deploy

## Conventions

- **TypeScript first** — no `any` unless explicitly required
- **Server components by default** — use `'use client'` only when needed
- **CSS custom properties** for theming — light/dark mode via `.dark` class
- **RLS mandatory** — every table gets Row Level Security policies
- **Small, focused components** — business logic in `lib/`, UI in `packages/ui`
