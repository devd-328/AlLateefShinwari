---
file: 03-TECH-STACK.md
last_updated: 2026-11-29
updated_by: claude-session-010
status: DRAFT
---

# Tech Stack

Stack approved by the owner on 2026-11-20 by instructing the scaffold [CONFIRMED]. Versions below are read from installed `package.json` files and pinned exactly (no `^`/`~`). Always check this table and the installed package before using an API (rule 5).

## Runtime
| Item | Version | Tag |
|---|---|---|
| Node.js | 24.11.1 (`.nvmrc`, `engines: >=24.11.1 <25`) | [CONFIRMED] |
| Package manager | npm 11.6.2 (`package-lock.json`) | [CONFIRMED] |

## Dependencies
| Area | Package | Pinned | Why | Tag |
|---|---|---|---|---|
| Framework | next | 16.4.6 | App Router, SSR/SSG, Vercel native | [CONFIRMED] |
| UI runtime | react, react-dom | 19.3.0 | Version chosen by create-next-app 16.4.6 | [CONFIRMED] |
| UI motion | framer-motion | 14.14.0 | DOM component motion only (D004) | [CONFIRMED] |
| Scroll animation | gsap | 3.15.1 | Scroll and 3D timelines; ScrollTrigger ships inside `gsap` | [CONFIRMED] |
| Smooth scroll | lenis | 1.3.27 | Not used since D049 (smooth scroll removed); package still installed, removal needs owner approval (K034) | [CONFIRMED] |
| Backend client | @supabase/supabase-js | 2.119.2 | DB, auth, storage client | [CONFIRMED] |
| Backend SSR | @supabase/ssr | 0.12.7 | Cookie auth for App Router (approved 2026-11-20) | [CONFIRMED] |
| Validation | zod | 4.6.7 | Shared schemas | [CONFIRMED] |
| Forms | react-hook-form | 7.92.0 | Forms | [CONFIRMED] |
| Forms + Zod | @hookform/resolvers | 7.0.7 | Zod resolver for RHF (approved 2026-11-20) | [CONFIRMED] |
| Tables | @tanstack/react-table | 9.3.1 | Admin lists | [CONFIRMED] |
| Admin UI | shadcn (CLI + `shadcn/tailwind.css`) | 4.23.0 | shadcn/ui; runtime dep because globals.css imports its CSS (approved 2026-11-20) | [CONFIRMED] |
| UI primitives | @base-ui/react | 1.9.0 | Primitives behind shadcn style `base-nova` (approved 2026-11-20) | [CONFIRMED] |
| Class merge | cn | 0.5.2 | shadcn's replacement for clsx + tailwind-merge (approved 2026-11-20) | [CONFIRMED] |
| Variants | class-variance-authority | 0.7.1 | shadcn component variants | [CONFIRMED] |
| Icons | lucide-react | 1.76.0 | shadcn icon library | [CONFIRMED] |

## Dev dependencies
| Package | Pinned | Why | Tag |
|---|---|---|---|
| typescript | 5.9.3 | Range chosen by create-next-app (TS 7.0.2 is latest but not used by Next 16.4.6 scaffold) | [CONFIRMED] |
| tailwindcss | 4.3.3 | Token-driven styling | [CONFIRMED] |
| @tailwindcss/turbopack | 4.3.3 | Tailwind loader for Turbopack (Next 16.4 default, no PostCSS config) | [CONFIRMED] |
| tw-animate-css | 1.4.0 | shadcn animation utilities | [CONFIRMED] |
| eslint | 9.39.5 | Range chosen by create-next-app (ESLint 10 is latest) | [CONFIRMED] |
| eslint-config-next | 16.4.6 | Next rules | [CONFIRMED] |
| eslint-config-prettier | 10.1.8 | Turns off rules that fight Prettier | [CONFIRMED] |
| prettier | 3.10.1 | Formatting | [CONFIRMED] |
| prettier-plugin-tailwindcss | 0.8.1 | Class sorting | [CONFIRMED] |
| @playwright/test | 1.65.1 | E2E smoke tests | [CONFIRMED] |
| @types/node | 20.19.43 | Set by create-next-app | [CONFIRMED] |
| @types/react, @types/react-dom | 19.3.0 | Set by create-next-app | [CONFIRMED] |

Removed during scaffold: clsx, tailwind-merge (replaced by `cn`).

## Not yet decided [TBD]
- GLB compression tooling (gltf-transform, Draco, Meshopt, KTX2)
- Unit test runner (Vitest?) per 16-TESTING.md
- Hosting accounts (Vercel, Supabase owners)

## Animation split [ASSUMED] (D004)
GSAP for scroll and 3D timelines, Framer Motion for DOM UI only.


Removed 2026-11-29 (session 010, D033): three, @react-three/fiber, @react-three/drei, @types/three. Owner asked to delete the unused 3D code.
