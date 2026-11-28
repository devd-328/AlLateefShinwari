# ALLateefShinwari

3D animated marketing website and admin panel for the restaurant ALLateefShinwari (displayed as "Al Lateef Shinwari").

**Start here:** [brain/00-INDEX.md](brain/00-INDEX.md). The `/brain` folder is the single source of truth.

## Status

Scaffold only: Next.js app, design tokens, route groups, tooling. No 3D scenes or admin screens yet.

## Setup

Requires Node 24.11.1 (see `.nvmrc`) and npm.

```bash
npm install
cp .env.example .env.local   # then fill in values
npx playwright install chromium   # once, for e2e tests
npm run dev
```

## Scripts

| Script                            | Does                                                  |
| --------------------------------- | ----------------------------------------------------- |
| `npm run dev`                     | Dev server                                            |
| `npm run build`                   | Production build                                      |
| `npm run start`                   | Serve the production build                            |
| `npm run lint`                    | ESLint (includes raw color ban)                       |
| `npm run typecheck`               | Generate Next route types, then `tsc --noEmit`        |
| `npm run format` / `format:check` | Prettier write / check                                |
| `npm run test:e2e`                | Build, start on port 3100, run Playwright smoke tests |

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
