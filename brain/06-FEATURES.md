---
file: 06-FEATURES.md
last_updated: 2026-11-29
updated_by: claude-session-014
status: DRAFT
---

# Features

Status: PLANNED / IN_PROGRESS / DONE / BLOCKED

| # | Feature | Area | Status | Tag | Notes |
|---|---|---|---|---|---|
| F01 | Project brain | Docs | DONE | [CONFIRMED] | This folder |
| F02 | Hero (biryani photo, mountains, buttons) | Site | DONE | [CONFIRMED] | Session 007 (D025): owner biryani photo replaced the 3D karahi. 3D code deleted session 010 (D033) |
| F03 | Signature dishes row (karahi, tikka, naan, kunafa; cards link to menu categories, D042) | Site | DONE (CC0 photos, [ASSUMED] copy) | [CONFIRMED] | Session 006, 08 S2; photos session 007 (D025, D026) |
| F04 | Menu section (app-style sticky category chips, scroll spy, Add to cart per price) | Site | DONE | [CONFIRMED] | Session 008 (D028, D029), cart buttons session 011 (D034). Shows the owner's printed menu until Supabase exists |
| F18 | Navbar (fixed, solid on scroll, Signature / Menu / Contact, cart button with count) | Site | DONE | [CONFIRMED] | Session 008 (D029) |
| F19 | CSS depth effects (tilt, scroll reveal, arch frames, ornaments) | Site | DONE | [ASSUMED] | Session 008 (D030) |
| F05 | Mobile fallbacks for all 3D | Site | CANCELLED | [CONFIRMED] | No 3D on the site since D033 |
| F06 | Reduced-motion support | Site | IN_PROGRESS | [CONFIRMED] | Rule 13 |
| F07 | Admin auth | Admin | PLANNED | [CONFIRMED] | |
| F08 | Menu CRUD | Admin | PLANNED | [CONFIRMED] | |
| F09 | Specials toggle | Admin | PLANNED | [CONFIRMED] | |
| F10 | Site content editor | Admin | PLANNED | [CONFIRMED] | |
| F11 | Gallery manager | Admin | PLANNED | [CONFIRMED] | |
| F12 | Reservations (public form + admin list) | Site + Admin | PLANNED | [CONFIRMED] | Flow details [TBD] |
| F13 | Admin dashboard | Admin | PLANNED | [CONFIRMED] | Metrics [TBD] |
| F14 | Footer: address, contact, map link | Site | DONE | [CONFIRMED] | Session 006. Hours hidden until confirmed; map link is a search for the address |
| F15 | WhatsApp / social links | Site | IN_PROGRESS | [ASSUMED] | WhatsApp and Facebook known; Instagram [TBD] |
| F16 | Ambient spices + film grain | Site | PLANNED | [ASSUMED] | Spec in 08 S4 |
| F20 | Cart (add, quantity stepper, saved in the browser, sticky "View cart" bar, "Complete your meal" suggestions) | Site | DONE | [CONFIRMED] | Session 011 (D034, D035) |
| F21 | COD checkout on its own page `/checkout` (name, mobile, alternate mobile, address, landmark, instructions) sending the full order to the restaurant WhatsApp | Site | DONE | [CONFIRMED] | Session 011 (D034), separate page session 014 (D043). Orders are not stored anywhere yet (K031) |
| F23 | Per-item menu photos (stock) | Site | DONE | [CONFIRMED] | Session 014h (D044). 1 item (disposable glass) without a photo (K029) |
| F22 | Orders in the admin panel | Admin | BLOCKED | [ASSUMED] | Needs the database (05) and an orders table |
| F17 | Project scaffold (Next.js, tokens, route groups, lint, format, smoke tests) | Infra | DONE | [CONFIRMED] | Session 003 |
