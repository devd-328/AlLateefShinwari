---
file: 12-ROADMAP.md
last_updated: 2026-12-24
updated_by: claude-session-032
status: DRAFT
---

# Roadmap (priority order)

| # | Task | Blocked by |
|---|---|---|
| 0 | **Owner request 2026-12-08 (session 017), foodpanda-style UX.** Do in this order: | |
| 0a | ~~Menu grid shows 2 items per row while browsing~~ DONE 2026-12-08 (D048) [ASSUMED: "2 items" means a 2-column grid on phones; confirm] | |
| 0b | ~~Tapping a menu item opens an item sheet~~ DONE 2026-12-08 (D048) except add-ons. Item sheet (bottom sheet on phone, dialog on desktop): photo, name, price, Half/Full choice (from existing variants), quantity stepper, optional add-ons, "Add to cart" with live total. Background must not scroll (lock-scroll rule). Add-ons list is [TBD] | Add-ons content [TBD] |
| 0c | Replace the home hero biryani photo (`public/images/hero-biryani.webp`, `components/site/hero/HeroStage.tsx`) with a platter photo DONE 2026-12-08: owner malai platter photo, round and turning (D051). Open: photo source and license, larger original (K044) |
| 0d | 3D animations and motion. Note: all WebGL 3D was removed on owner instruction (D033). Default plan is CSS/GSAP 3D-feel motion (tilt, depth, card flip/lift, sheet spring) with no new dependency; real WebGL needs owner approval and must follow rule 13 DONE 2026-12-08 (D049). Next: try on a real low-end phone (K043) |
| 0e | **Next:** owner review of the new home page (D054 to D058) on a real phone | Owner |
| 0e1 | Owner to try the new order tracker and item photos (D064) with one real order on the live site | Owner |
| 0e2 | Owner to name the real best sellers for Popular Items (`PICKS` in `components/site/menu/Popular.tsx`), or let it read the monthly report once real orders exist | Owner |
| 0e3 | Owner to check the 71 dish descriptions (brain/15), above all ingredients such as egg, cheese and mayo | Owner |
| 0e4 | Owner to give the JazzCash account title (K049) | Owner |
| 0e5 | **Handover:** session 032 is live (2026-12-24). Clear all orders and receipts (`supabase/README.md`, "Fresh start"), then place one test order and check it is 0001 | Owner / developer |
| 0f | Real dish photos. Several dishes share one stock photo (three karahis look identical next to each other), which is now the weakest part of the page (K029) | Owner photos |
| 0g | Deals or offers section, like the reference sites. Needs real deals: what is included and the price | Owner deals [TBD] |
| 1 | Approve proposed design system in 07 (palette, fonts, tokens) | Owner approval |
| 2 | ~~Scaffold Next.js app and pin versions~~ DONE 2026-11-20 | |
| 3 | Collect remaining content: menu items and prices, hours, delivery, photos, Instagram, Maps link, language (15) | Owner answers |
| 4 | Approve DB schema (05, answer Q1 to Q10), then write migrations, seed script, generated types. The menu UI is already built and waiting for it (K018) | Owner approval |
| 5 | Owner review of the new look (D025, D029, D030, light theme D038) and the transcribed menu (15); per-item photos (K029); biryani license (K025). 3D removed (D033) | Owner |
| 6 | ~~Hero, scroll journey, menu section, footer~~ DONE 2026-11-20 (placeholders). Next: real-device check of mobile LCP (K017), journey copy (K019) | 3 |
| 6b | Owner review of the cart and checkout (D034, D035), delivery charges (K032), checkout copy (15) | Owner |
| 6c | ~~Store orders, admin auth, menu editor, monthly report~~ BUILT 2026-11-29 (D045), untested on a real database (K036) | |
| 6d | Owner review of the order tracking page and My orders (D046, D047) | Owner |
| 7 | ~~Create the Supabase project and run the setup~~ DONE 2026-12-17 (owner). Admin screens viewed on the live site (session 024). **Next:** owner tries a menu edit with a photo (K036). Public sign-ups turned off 2026-12-17 | Owner |
| 7b | AI dish photos are live (D063, 2026-12-17). **Next:** Shapater Platter contents [TBD] and photo, delete the unused stock photos in `public/images/menu/items` (keep bbq-platter) | Owner for the platter |
| 7c | ~~Policy pages~~ Owner approved going live 2026-12-17. Optional: a lawyer reads them (K059) | Owner |
| 7d | ~~Contact page with developer details~~ LIVE 2026-12-17 | |
| 8 | Remaining site sections and admin screens | above |
| 9 | Performance and device testing per 16 | build |
| 10 | ~~Deploy to Vercel~~ DONE 2026-12-17: https://allateefshinwari.vercel.app | |

## Vercel deploy checklist (session 012)
1. ~~Create a git repo~~ DONE 2026-11-29 (`main`, first commit f21ccfa). Pushed to https://github.com/devd-328/AlLateefShinwari (`main`). `.env*` files are ignored; none exist.
2. Vercel: Add New Project, import the repo. Framework preset Next.js is detected; build command `next build`; Node 24.x comes from `engines` in package.json.
3. Environment variables: **leave Supabase variables unset** until the database exists (05). With them unset the site shows the owner's printed menu (D028). Setting them before the tables exist makes the menu show "Menu coming soon".
4. After the first deploy: place a real test order from a phone and confirm the WhatsApp number receives it; check `/admin` is only the placeholder (K007).
5. Optional: custom domain in Vercel, then set `NEXT_PUBLIC_SITE_URL`.
