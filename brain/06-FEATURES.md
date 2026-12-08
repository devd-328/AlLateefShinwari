---
file: 06-FEATURES.md
last_updated: 2026-12-08
updated_by: claude-session-017
status: DRAFT
---

# Features

Status: PLANNED / IN_PROGRESS / DONE / BLOCKED

| # | Feature | Area | Status | Tag | Notes |
|---|---|---|---|---|---|
| F01 | Project brain | Docs | DONE | [CONFIRMED] | This folder |
| F02 | Hero (biryani photo, mountains, buttons) | Site | DONE | [CONFIRMED] | Session 007 (D025): owner biryani photo replaced the 3D karahi. 3D code deleted session 010 (D033) |
| F03 | Signature dishes as round turning plates (karahi, tikka, naan, kunafa; plates link to menu categories, D042, D052) | Site | DONE (CC0 photos, [ASSUMED] copy) | [CONFIRMED] | Session 006, 08 S2; photos session 007 (D025, D026) |
| F04 | Menu section (app-style sticky category chips, scroll spy, 2 cards per row on phones, tap a card to open the item sheet: size, quantity, Add to cart) | Site | DONE | [CONFIRMED] | Session 008 (D028, D029), cart buttons session 011 (D034), item sheet session 017 (D048). Shows the owner's printed menu until Supabase exists |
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
| F23 | Per-item menu photos (stock) | Site | DONE | [CONFIRMED] | Session 014h (D044). 1 item (disposable glass) without a photo (K029) |
| F22 | Orders in the admin panel | Admin | DONE (local test) | [CONFIRMED] | Session 015: checkout saves via `place_order` then opens WhatsApp with the order number; admin "To do"/"Finished" lists, New > Cooking > On the way > Delivered, cancel, call/WhatsApp buttons, refresh every 30 s |
| F25 | "My orders" page `/orders` (current orders with live steps, past orders) + navbar link | Site | DONE (local test) | [CONFIRMED] | Session 016c (D047). Navbar link always shown (016e). Remembers orders per phone/browser only (K042) |
| F24 | Customer order tracking page `/order/<secret>` (step, items, total, auto reload) | Site | DONE (local test) | [CONFIRMED] | Session 016 (D046). Link in the WhatsApp message and on "Order sent" |
| F17 | Project scaffold (Next.js, tokens, route groups, lint, format, smoke tests) | Infra | DONE | [CONFIRMED] | Session 003 |
