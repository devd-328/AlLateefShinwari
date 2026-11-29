# ALLateefShinwari

3D animated marketing website and admin panel for the restaurant ALLateefShinwari (displayed as "Al Lateef Shinwari").

**Start here:** [brain/00-INDEX.md](brain/00-INDEX.md). The `/brain` folder is the single source of truth.

## What is built

**Website**

- Home: hero, Signature Dishes scroll journey, full menu with tabs and photos, contact footer.
- Cart and `/checkout` (cash on delivery). The order is saved to the database and sent to the restaurant on WhatsApp.
- `/order/<token>`: live order tracking (received, cooking, on the way, delivered). The link is in the WhatsApp message.
- `/orders`: orders placed on this phone, current and past.
- Navbar highlights the section or page you are on.

**Admin** (`/admin`, staff sign in)

- Order board: move orders through each step.
- Menu editor: add, edit and delete dishes and categories, set prices, photos and availability.
- Monthly report: sales each day and best selling dishes.

Feature status: [brain/06-FEATURES.md](brain/06-FEATURES.md).

## Tech

Next.js 16, React 19, Tailwind CSS, Supabase (database and staff sign in), GSAP and Lenis for motion. Versions and reasons: [brain/03-TECH-STACK.md](brain/03-TECH-STACK.md).

## Setup

Requires Node 24.11.1 (see `.nvmrc`) and npm.

```bash
npm install
cp .env.example .env.local   # then fill in values
npx playwright install chromium   # once, for e2e tests
npm run dev
```

Without Supabase values the site still runs and shows the printed menu, but checkout, tracking and admin need the database.

## Database (Supabase)

One-time setup (create project, run the migration and seed, add the owner as admin): [supabase/README.md](supabase/README.md).

- `supabase/migrations/`: tables, row level security, order functions.
- `supabase/seed.sql`: the current menu. Rebuild it with `node scripts/menu-seed-sql.mjs`.

## Scripts

| Script                            | Does                                                                          |
| --------------------------------- | ----------------------------------------------------------------------------- |
| `npm run dev`                     | Dev server                                                                    |
| `npm run build`                   | Production build                                                              |
| `npm run start`                   | Serve the production build                                                    |
| `npm run lint`                    | ESLint (includes raw color ban)                                               |
| `npm run typecheck`               | Generate Next route types, then `tsc --noEmit`                                |
| `npm run format` / `format:check` | Prettier write / check                                                        |
| `npm run test:e2e`                | Build, start on port 3100 against a mock Supabase, run Playwright smoke tests |

## Design tokens

All colors, radius, shadows, fonts, type sizes and motion values live in `app/globals.css` (from `brain/07-DESIGN-SYSTEM.md`). Do not add raw colors anywhere else; lint will fail.

## Environment variables (names only, never commit values)

| Name                          | Scope           |
| ----------------------------- | --------------- |
| NEXT_PUBLIC_SUPABASE_URL      | client + server |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | client + server |
| SUPABASE_SERVICE_ROLE_KEY     | server only     |
| NEXT_PUBLIC_SITE_URL          | client + server |

## Deploy

[TBD] Planned: Vercel + Supabase.
