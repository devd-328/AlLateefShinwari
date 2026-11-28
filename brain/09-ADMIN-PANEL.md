---
file: 09-ADMIN-PANEL.md
last_updated: 2026-11-19
updated_by: claude-session-001
status: DRAFT
---

# Admin Panel

## Roles [ASSUMED]
| Role | Permissions |
|---|---|
| owner | Everything, including managing admin users |
| staff | Menu, specials, reservations; no user management |
Actual roles and people [TBD].

## Screens
| Screen | Purpose | Tag |
|---|---|---|
| Login | Email/password via Supabase Auth ([TBD] method) | [CONFIRMED] screen |
| Dashboard | Overview (metrics [TBD]) | [CONFIRMED] |
| Menu | Categories + items CRUD, table view | [CONFIRMED] |
| Specials | Toggle items as specials | [CONFIRMED] |
| Site content | Edit hero text, hours, address, contact | [CONFIRMED] |
| Gallery | Upload, caption, reorder, hide | [CONFIRMED] |
| Reservations | List, confirm, cancel | [CONFIRMED] |
| Users | Manage admins | [ASSUMED] |

## Forms and validation [ASSUMED]
All validated with Zod on client and server.

| Form | Field | Rule |
|---|---|---|
| Menu item | name | required, 1 to 80 chars |
| | price | required, number > 0 ([TBD] currency, variants) |
| | category | required, existing category |
| | image | optional, jpg/png/webp, max size [TBD] |
| Category | name | required, unique |
| Gallery image | file | required, jpg/png/webp, max size [TBD] |
| Reservation (public) | name | required |
| | phone | required, format [TBD] |
| | party_size | integer, 1 to [TBD] |
| | reserved_for | future date/time within opening hours [TBD] |
