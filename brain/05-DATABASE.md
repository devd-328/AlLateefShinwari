---
file: 05-DATABASE.md
last_updated: 2026-12-16
updated_by: claude-session-021
status: DRAFT
---

# Database (Supabase Postgres)

Status (session 015): a first migration exists, `supabase/migrations/20261129000000_admin_dashboard.sql` (D045). It is the source of truth for what is built: categories (+ image_url), menu_items, menu_item_variants, profiles, orders, order_items, functions `is_staff`, `place_order` (returns `{id, token}`), `order_status` (public, by secret token, D046), `save_menu_item`, `sales_report`, `orders.track_token`, RLS, and the `images` bucket. Setup steps: `supabase/README.md`. The rest of this file is the earlier full design; tables not in the migration are not built.

Session 021 (D060): second migration `supabase/migrations/20261216000000_online_payment.sql`. `orders.receipt` (text, null = cash, unique), new status `verifying` before `new`, private bucket `receipts` (5 MB, jpg/png/webp; anyone can add under a random uuid name, only staff can read, nobody can change or delete). `place_order` takes `customer.receipt` and checks the file exists, `order_status` also returns `online`, `sales_report` leaves out `verifying` orders.

Earlier status: DESIGN ONLY, awaiting owner approval. Note (session 006): the public menu UI already reads `categories -> menu_items -> menu_item_variants` exactly as designed below (`lib/menu.ts`), assuming the proposed answers to Q2 (integer rupees), Q3 (spice 0 to 3) and Q4 (unavailable items shown). If those answers change, update `lib/menu.ts` and `MenuCard.tsx` too. No SQL or migrations exist yet (rule 8). Table list and columns requested by the owner on 2026-11-20 [CONFIRMED]. Types, constraints, defaults and policies below are proposals [ASSUMED] unless tagged otherwise. Items marked **Q1..Q10** need an answer before migrations (see bottom).

## Conventions [ASSUMED]
- Schema `public`. Primary keys `id uuid default gen_random_uuid()` except where noted.
- Every table has `created_at timestamptz not null default now()`; mutable tables also have `updated_at` maintained by a trigger.
- Allowed values use `text` + `check` constraints instead of Postgres enums (easier to change later).
- Money: whole Pakistani rupees as `integer` (Q2).
- Time zone: timestamps stored as `timestamptz` (UTC). Reservation `date` and `time` are local restaurant time, Asia/Karachi [ASSUMED].
- Helper functions are `security definer`, `stable`, with `set search_path = ''`.

## Tables

### categories
| Column | Type | Constraints / default |
|---|---|---|
| id | uuid | PK |
| name | text | not null, unique, 1 to 60 chars |
| slug | text | not null, unique, `^[a-z0-9]+(-[a-z0-9]+)*$` |
| sort_order | integer | not null, default 0 |
| is_active | boolean | not null, default true |
| created_at, updated_at | timestamptz | |

The 13 owner-confirmed category names are in 15-CONTENT.md. They are loaded by the CSV seed, not hardcoded in migrations.

### menu_items
| Column | Type | Constraints / default |
|---|---|---|
| id | uuid | PK |
| category_id | uuid | not null, FK categories.id on delete restrict |
| name | text | not null, 1 to 80 chars |
| description | text | null, max 500 chars |
| image_url | text | null (public URL in bucket `images`) |
| model_url | text | null (public URL in bucket `models`) |
| spice_level | smallint | not null, default 0, check 0 to 3 (Q3) |
| is_veg | boolean | not null, default false |
| is_available | boolean | not null, default true |
| is_featured | boolean | not null, default false |
| sort_order | integer | not null, default 0 |
| created_at, updated_at | timestamptz | |

Unique `(category_id, name)` so the seed can upsert safely. Index on `category_id`.

### menu_item_variants
| Column | Type | Constraints / default |
|---|---|---|
| id | uuid | PK |
| menu_item_id | uuid | not null, FK menu_items.id on delete cascade |
| label | text | not null, 1 to 30 chars (e.g. Half, Full, Regular) |
| price_pkr | integer | not null, check >= 0 |
| sort_order | integer | not null, default 0 |
| created_at, updated_at | timestamptz | |

Unique `(menu_item_id, label)`. Every item has at least one variant; single-price items use one variant (label `Regular` [ASSUMED]). Enforced by the seed and admin forms, not by the database.

### specials
| Column | Type | Constraints / default |
|---|---|---|
| id | uuid | PK |
| menu_item_id | uuid | not null, FK menu_items.id on delete cascade |
| type | text | not null, check in (`todays_special`, `chefs_pick`) |
| starts_at | timestamptz | not null, default now() |
| ends_at | timestamptz | null = open ended; check `ends_at > starts_at` |
| created_at, updated_at | timestamptz | |

"Active" = `starts_at <= now() and (ends_at is null or ends_at > now())`.

### reservations
| Column | Type | Constraints / default |
|---|---|---|
| id | uuid | PK |
| name | text | not null, 1 to 80 chars |
| phone | text | not null, 7 to 20 chars, `^[0-9+ ()-]+$` (exact format Q6) |
| guests | integer | not null, check 1 to 30 (max Q6) |
| date | date | not null |
| time | time | not null |
| notes | text | null, max 500 chars |
| status | text | not null, default `pending`, check in (`pending`, `confirmed`, `cancelled`) |
| created_at, updated_at | timestamptz | |

Index on `(date, time)` and `status`. "Must be in the future and within opening hours" is checked in the server action (hours are [TBD] and live in site_settings), not in the database.

### site_settings
| Column | Type | Constraints / default |
|---|---|---|
| key | text | PK, `^[a-z0-9_]+$` |
| value | jsonb | not null |
| updated_at | timestamptz | |

Expected keys [ASSUMED]: `hours`, `announcement` (`{ "enabled": bool, "text": string }`), `contact` (phone, whatsapp, email, address, socials). Value shapes are validated with Zod in the app. Public can read every row, so **never store secrets here**.

### gallery_images
| Column | Type | Constraints / default |
|---|---|---|
| id | uuid | PK |
| url | text | not null (public URL in bucket `images`) |
| caption | text | null, max 200 chars |
| sort_order | integer | not null, default 0 |
| created_at, updated_at | timestamptz | |

### profiles
| Column | Type | Constraints / default |
|---|---|---|
| id | uuid | PK, FK auth.users.id on delete cascade |
| role | text | not null, check in (`owner`, `staff`) |
| created_at, updated_at | timestamptz | |

A row here is what makes a user an admin. Auth users with no profile row have no write access anywhere. A trigger blocks deleting or demoting the **last owner**.

### audit_log
| Column | Type | Constraints / default |
|---|---|---|
| id | bigint | PK, generated always as identity |
| user_id | uuid | null (FK auth.users.id on delete set null; null for anonymous or system actions) |
| action | text | not null, check in (`insert`, `update`, `delete`) |
| table_name | text | not null |
| record_id | text | not null (text so it fits uuid and text keys) |
| created_at | timestamptz | not null, default now() (the requested timestamp) |

Written only by an `after insert/update/delete` trigger on every table above except audit_log itself, using `auth.uid()`. Nobody can insert, update or delete rows through the API. Whether to also store old/new row data is Q7.

## Helper functions [ASSUMED]
| Function | Returns | Purpose |
|---|---|---|
| `public.is_staff()` | boolean | true if `auth.uid()` has a profile with role owner or staff |
| `public.is_owner()` | boolean | true if `auth.uid()` has a profile with role owner |
| `public.set_updated_at()` | trigger | sets `updated_at = now()` |
| `public.write_audit_log()` | trigger | inserts the audit row (security definer) |
| `public.protect_last_owner()` | trigger | raises if the change would leave zero owners |

`is_staff`/`is_owner` are security definer so policies on `profiles` do not recurse.

## Row Level Security [CONFIRMED requirement, policies ASSUMED]
RLS is enabled on every table. No policy = no access. The `service_role` key bypasses RLS and is used only on the server (seed script, creating staff auth users).

| Table | anon (public) | staff | owner |
|---|---|---|---|
| categories | SELECT where `is_active` | all rows, full CRUD | full CRUD |
| menu_items | SELECT where parent category `is_active` (incl. unavailable items, so the site can show "unavailable") (Q4) | full CRUD | full CRUD |
| menu_item_variants | SELECT where parent item's category `is_active` | full CRUD | full CRUD |
| specials | SELECT where active now | full CRUD | full CRUD |
| reservations | INSERT only, `with check (status = 'pending')`. No SELECT. | SELECT, UPDATE. No DELETE (Q8) | SELECT, UPDATE, DELETE |
| site_settings | SELECT all | SELECT, INSERT, UPDATE | full CRUD |
| gallery_images | SELECT all | full CRUD | full CRUD |
| profiles | none | SELECT own row | full CRUD (manages staff); last owner protected |
| audit_log | none | none (Q7) | SELECT only |

Logged-in staff/owner also get the public SELECTs, so the admin can preview the live site.

Note for app code: anon cannot SELECT reservations, so a public insert must not ask for the row back (`.insert(...)` without `.select()`). Reservation submit goes through a Next.js server action with Zod validation (and spam protection, Q9).

## Storage buckets [CONFIRMED requirement, details ASSUMED]
| Bucket | Public read | Write (insert/update/delete) | Size limit | Allowed MIME types |
|---|---|---|---|---|
| images | yes (public bucket) | `is_staff()` (Q1) | 5 MB per file (Q5) | image/jpeg, image/png, image/webp, image/avif |
| models | yes (public bucket) | `is_staff()` (Q1) | 3 MB per file (rule 13) | model/gltf-binary, application/octet-stream |

Path convention [ASSUMED]: `images/menu/<item-id>/<file>`, `images/gallery/<file>`, `models/<item-id>.glb`. Deleting a DB row does not delete its file; cleanup is an admin action.

## Auth [ASSUMED]
- Email + password login (09). **Public sign-up disabled** in the Supabase dashboard, so only users the owner creates can log in.
- Owner creates staff via a server action that uses the service role key (Supabase admin API) then inserts the profile row.
- First owner is bootstrapped once by hand: create the user in the dashboard, then insert their profile row with role `owner` in the SQL editor.

## Menu CSV seed [CONFIRMED requirement, behavior ASSUMED]
Template: `supabase/seed/menu.template.csv` (header row only, no data). The owner fills it; no menu data or prices are invented (rule 2).

Columns, one row **per variant**:
| Column | Required | Format | Example form (not real data) |
|---|---|---|---|
| category | yes | Must be a category name; created if missing | one of the 15-CONTENT categories |
| item | yes | 1 to 80 chars | |
| description | no | max 500 chars; must be the same on every row of the same item | |
| variant_label | yes | e.g. Half, Full, Regular | |
| price_pkr | yes | whole number >= 0, no commas or "Rs" | |
| veg | yes | `yes`/`no` (also accepts true/false, 1/0) | |
| spice_level | yes | 0 to 3 | |
| available | yes | `yes`/`no` (also accepts true/false, 1/0) | |

Seed script `scripts/seed-menu.ts` (runs with `node`, Node 24 strips TS types; uses `@supabase/supabase-js` with `SUPABASE_SERVICE_ROLE_KEY`):
1. Parse the CSV (RFC 4180 quoting, UTF-8, handles Urdu text). No new dependency.
2. Validate every row with Zod. If any row fails, print every error with its line number and write nothing.
3. Upsert categories by name (slug generated, sort_order = first appearance order).
4. Upsert items by (category, item); sort_order = first appearance order within the category.
5. Upsert variants by (item, variant_label); sort_order = row order.
6. Never deletes rows that are not in the CSV. Prints a summary (created/updated counts).
7. Has a `--dry-run` flag that validates and prints the summary without writing.

## Migrations [ASSUMED]
- Tool: Supabase CLI (`supabase` npm package, latest 3.2.0) as a pinned dev dependency (Q10). Files in `supabase/migrations/<timestamp>_<name>.sql`.
- Planned files: `init_schema` (tables, constraints, indexes), `functions_triggers`, `rls_policies`, `storage`.
- Generated TypeScript types to `lib/supabase/database.types.ts` via `supabase gen types`.
- Local Supabase (`supabase start`) needs Docker; whether that is available is [TBD].

## Changes from the earlier draft
Replaced the session-001 draft: `menu_categories` became `categories`; `price` moved to `menu_item_variants.price_pkr`; `is_special` replaced by `specials`; `site_content` became `site_settings`; `reservations.party_size/reserved_for` became `guests/date/time`; added `audit_log`.

## Open questions before migrations (Q1 to Q10)
1. **Storage write:** you asked for "authenticated write". Proposed: owner/staff only (`is_staff()`), so a stray logged-in user cannot upload. OK?
2. **Prices:** whole rupees as integer (no paisa). OK?
3. **Spice level:** range 0 (none) to 3 (hot)?
4. **Unavailable items:** public sees them marked "unavailable" (proposed), or hides them?
5. **Image size limit:** 5 MB per image?
6. **Reservations:** max guests (proposed 30), phone format (Pakistani mobile only, or any)?
7. **Audit log:** store old/new row data too (more useful, more storage)? Can staff read it, or owner only (proposed)?
8. **Reservations delete:** staff can confirm/cancel but not delete (proposed). OK?
9. **Spam protection** on the public reservation form: honeypot field plus basic rate limit in the server action (no new dependency)?
10. **Supabase CLI** as a pinned dev dependency for migrations and type generation? Is Docker available for local Supabase, or do we apply migrations straight to a hosted project?
