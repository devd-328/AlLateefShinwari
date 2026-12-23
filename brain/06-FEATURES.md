---
file: 06-FEATURES.md
last_updated: 2026-12-24
updated_by: claude-session-032
status: DRAFT
---

# Features

Status: PLANNED / IN_PROGRESS / DONE / BLOCKED

| # | Feature | Area | Status | Tag | Notes |
|---|---|---|---|---|---|
| F01 | Project brain | Docs | DONE | [CONFIRMED] | This folder |
| F02 | Hero (red scene, turning platter, 3 tappable side plates, search, mountains, buttons; D054) | Site | DONE | [CONFIRMED] | Session 007 (D025): owner biryani photo replaced the 3D karahi. 3D code deleted session 010 (D033) |
| F03 | Popular Items under the hero (1 big and 4 small dishes, tap opens the popup; D056, D058) | Site | DONE (picks [ASSUMED]) | [CONFIRMED] | Session 019b |
| F04 | Menu section: sticky category chips, red mountain bands, dish cards with descriptions (D058), dish popup with size, drinks, sides, special instructions, quantity (D057) | Site | DONE | [CONFIRMED] | Sessions 008, 011, 017, 019b. Shows the printed menu until Supabase is connected |
| F18 | Navbar (fixed, solid on scroll, Signature / Menu / Contact, cart button with count) | Site | DONE | [CONFIRMED] | Session 008 (D029) |
| F19 | CSS depth effects (tilt, scroll reveal, arch frames, ornaments) | Site | DONE | [ASSUMED] | Session 008 (D030) |
| F05 | Mobile fallbacks for all 3D | Site | CANCELLED | [CONFIRMED] | No 3D on the site since D033 |
| F06 | Reduced-motion support | Site | IN_PROGRESS | [CONFIRMED] | Rule 13 |
| F07 | Admin auth | Admin | DONE (local test) | [CONFIRMED] | Session 015: email + password, `proxy.ts` refresh, `requireStaff()`, admins = rows in `profiles`. Tested on local Supabase (K036) |
| F08 | Menu CRUD | Admin | DONE (local test) | [CONFIRMED] | Session 015 (D045): add/edit/delete dish, Half/Full prices, photo upload (shrunk to 1200 px WebP), Available/Out of stock switch, search, add category. No category rename/delete/reorder yet |
| F09 | Specials toggle | Admin | PLANNED | [CONFIRMED] | |
| F10 | Site content editor | Admin | PLANNED | [CONFIRMED] | |
| F11 | Gallery manager | Admin | PLANNED | [CONFIRMED] | |
| F12 | Reservations (public form + admin list) | Site + Admin | PLANNED | [CONFIRMED] | Flow details [TBD] |
| F13 | Admin dashboard: monthly report | Admin | DONE (local test) | [CONFIRMED] | Session 015: sales, orders, average, cancelled, sales per day, best sellers, any past month. Sales only, no profit (owner choice) |
| F14 | Footer: address, contact, map link | Site | DONE | [CONFIRMED] | Session 006. Hours hidden until confirmed; map link is a search for the address |
| F15 | WhatsApp / social links | Site | IN_PROGRESS | [ASSUMED] | WhatsApp and Facebook known; Instagram [TBD] |
| F16 | Ambient spices + film grain | Site | PLANNED | [ASSUMED] | Spec in 08 S4 |
| F20 | Cart (add, quantity stepper, saved in the browser, sticky "View cart" bar, "Complete your meal" suggestions) | Site | DONE | [CONFIRMED] | Session 011 (D034, D035) |
| F21 | COD checkout on its own page `/checkout` (name, mobile, alternate mobile, address, landmark, instructions) sending the full order to the restaurant WhatsApp | Site | DONE | [CONFIRMED] | Session 011 (D034), separate page session 014 (D043). Orders are not stored anywhere yet (K031) |
| F23 | Per-item menu photos (AI, one per dish) | Site | DONE | [CONFIRMED] | Session 025 (D063), replaces the stock photos of D044. Shapater Platter keeps a stock photo (K029) |
| F22 | Orders in the admin panel | Admin | DONE (local test) | [CONFIRMED] | Session 015: checkout saves via `place_order` then opens WhatsApp with the order number; admin "To do"/"Finished" lists, New > Cooking > On the way > Delivered, cancel, call/WhatsApp buttons, refresh every 30 s. Session 028: compact tap-to-open rows (D066). Session 032: numbers from 0001, newest order on top (D068) |
| F25 | "My orders" page `/orders` (current orders with live steps, past orders) + navbar link | Site | DONE (local test) | [CONFIRMED] | Session 016c (D047). Navbar link always shown (016e). Remembers orders per phone/browser only (K042) |
| F24 | Customer order tracking page `/order/<secret>` (step, items, total, auto reload) | Site | DONE (local test) | [CONFIRMED] | Session 016 (D046). Link in the WhatsApp message and on "Order sent". Session 027: rider tracker and dish photos (D064), animated status scenes (D065) |
| F26 | Menu search on every page (navbar, hero, menu heading) | Site | DONE | [CONFIRMED] | Session 019 (D055) |
| F27 | Online payment with receipt: checkout choice, private receipt upload, admin "Check payment" step, customer "Verifying payment" step | Site + Admin | DONE (local test) | [CONFIRMED] | Session 021 (D060). Pays to JazzCash 0303 2866112; account title [TBD] (K049) |
| F28 | Policy pages (privacy, terms, refunds, cookies), linked from the footer and checkout | Site | DONE (text [ASSUMED]) | [CONFIRMED] | Session 026. Owner must approve the rules (K059) |
| F29 | Contact page `/contact`, linked from the navbar | Site | DONE | [CONFIRMED] | Session 026c |
| F30 | Link preview in chats and social apps: logo picture, name, tagline, phone, address | Site | DONE (not deployed) | [CONFIRMED] | Session 032b (D069) |
| F17 | Project scaffold (Next.js, tokens, route groups, lint, format, smoke tests) | Infra | DONE | [CONFIRMED] | Session 003 |
