---
file: 09-ADMIN-PANEL.md
last_updated: 2026-12-24
updated_by: claude-session-032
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

### Orders: online payment check (session 021, D060) [CONFIRMED]
- Online orders arrive as "Check payment" with the receipt picture and the amount. "Payment received" moves the order to New, then the normal steps. "Cancel order" if the money did not arrive.
- "Undo cancel" on an online order goes back to "Check payment", never straight to New.
- Receipts open through `/admin/receipt/<file>` (staff only, link expires in a minute).

### Orders: compact rows (session 028, D066)
- Each order is a short row; tap it to see items, receipt, address, note, call/WhatsApp and Cancel. The next step button is always visible under the row. "Check payment" orders open by themselves.

### Orders: numbers and sorting (session 032, D068)
- Order numbers show as 0001, 0002 and so on. "To do" and "Finished" both list the newest order first.
- The database id is the shown number plus 1000 (0001 is id 1001). Use the id in the SQL editor.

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
