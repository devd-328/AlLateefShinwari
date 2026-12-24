---
file: 11-CHANGELOG.md
last_updated: 2026-12-24
updated_by: claude-session-032
status: CONFIRMED
---

# Changelog (newest first)

## 2026-12-24 | claude-session-032c
- **What changed:** The dish popup no longer shows a thin sideways scrollbar on computers. The mountain line on the photo is 1 px wider than its box on purpose; the popup now hides anything past its sides. (Clipping the photo box itself, as the menu cards do, left a faint line under the mountains.)
- **Files touched:** `components/site/menu/ItemSheet.tsx`; brain `06`, `11`, `12` (also marks session 032 as live).
- **Why:** Found while checking the live site; owner asked to fix it.
- **Verified:** lint, format; Playwright 26/26; popup content measured in the dev browser at phone and desktop width, nothing wider than the popup.
- **Unfinished:** Nothing. Goes live when its pull request is merged.

## 2026-12-24 | claude-session-032b
- **What changed:** (1) Links shared on WhatsApp, Facebook and similar now show the logo, name, tagline, phone and address (D069, fixes K035). (2) `supabase/README.md` has a "Fresh start" step that clears all orders and receipts before handover; the next order is then 0001.
- **Files touched:** new `app/opengraph-image.jpg`, `app/opengraph-image.alt.txt`; `app/layout.tsx`, `supabase/README.md`, `tests/smoke.spec.ts`; brain `06`, `10`, `11`, `12`, `13`, `14`.
- **Why:** Owner is taking over the site and wants people to recognise it when a link is shared.
- **Verified:** lint, format; Playwright 26/26 against a production build, including a new check of the preview tags and picture.
- **Unfinished:** Live since 2026-12-24 (pull request 7); preview tags and picture checked on the live site, not seen in WhatsApp itself. Orders are NOT cleared yet: the SQL must be run by hand in Supabase and was not tried on a database here (Docker was off).

## 2026-12-24 | claude-session-032
- **What changed:** Order numbers now start from 0001 instead of 1001, in the admin, tracking page, My orders and WhatsApp messages. Existing orders change too (1001 shows as 0001). The admin "To do" list shows the newest order on top (D068).
- **Files touched:** `lib/orders.ts` (`orderNumber`), `lib/cart.ts`, `app/(admin)/admin/page.tsx`, `components/admin/OrderBoard.tsx`, `app/(site)/order/[token]/page.tsx`, `components/site/order/MyOrders.tsx`, `components/site/order/OrderSteps.tsx`, `tests/smoke.spec.ts`; brain `06`, `09`, `10`, `11`, `13`.
- **Why:** Owner request.
- **Verified:** typecheck, lint, format; Playwright 25/25 against a production build with the mock database; the admin query asks the database for newest first on both lists.
- **Unfinished:** Live since 2026-12-24. Admin page not viewed with real orders (login needed). WhatsApp messages already sent keep their old numbers.

## 2026-12-22 | claude-session-031
- **What changed:** Saved carts now take the current menu price as well as the photo when a page opens, so the cart, checkout total and WhatsApp message match the price the database charges. `refreshPhotos` is now `refreshLines`. Fixes K062.
- **Files touched:** `lib/cart.ts`, `components/site/cart/CartSheet.tsx`, `tests/smoke.spec.ts`; brain `11`, `13`.
- **Why:** After a price change, a customer with an older saved cart was told to pay the old amount while the admin showed the new one.
- **Verified:** typecheck, lint, format; Playwright 25/25 against a production build with the mock database, including a new check that old saved prices are replaced.
- **Unfinished:** Not deployed yet. A page left open during a price change shows the old price until it is reloaded.

## 2026-12-22 | claude-session-030
- **What changed:** Carts saved on a phone before 2026-12-20 now get their dish photos in the cart popup and at checkout, without adding the dishes again. When a page opens, each saved line takes the current menu photo of its dish (matched by size id). Fixes K060.
- **Files touched:** `lib/cart.ts` (`refreshPhotos`), `components/site/cart/CartSheet.tsx`, `components/site/menu/MenuOverlays.tsx`, `tests/smoke.spec.ts`, `tests/mock-supabase.mjs`; brain `11`, `13`.
- **Why:** Owner saw plate icons instead of photos in the cart on a real phone.
- **Verified:** typecheck, lint; Playwright 23/25 on the full run, the other 2 looked for the old "Place order on WhatsApp" button name, were corrected and pass on a rerun. In the dev browser at 375 px with the live menu and the owner's same three dishes saved without photos: all photos load.
- **Unfinished:** Not deployed yet. Not checked on the owner's phone.

## 2026-12-20 | claude-session-029
- **What changed:** Contact page `/contact`: the developer card is now a small plain card under a "Website by" label: 44 px round photo, name, role and a Portfolio link. The dark code editor window, the code lines and the Email button are removed. On desktop the card sits at the top of the right column instead of centred. Removed the now unused `font-mono` token (D067).
- **Files touched:** `app/(site)/contact/page.tsx`, `app/globals.css`, `tests/smoke.spec.ts`; brain `07`, `10`, `11`.
- **Why:** Owner wanted the developer details short and small with a small round photo, so they take less space. Approved a mockup first.
- **Verified:** typecheck, lint, Playwright contact tests 2/2; in the dev browser at 375 px and 1280x800: card is 95 px tall, no sideways scroll.
- **Unfinished:** Not deployed yet.

## 2026-12-20 | claude-session-028
- **What changed:** Admin orders page: each order is now a short row (number, name, status, time, item count, total, cash/online, note icon) that opens on tap to show items, receipt, address, note, call/WhatsApp and Cancel. The next step button stays visible under each row. "Check payment" orders open by themselves. About 4 to 5 orders fit on a phone screen instead of less than one (D066).
- **Files touched:** `components/admin/OrderBoard.tsx`; brain `06`, `09`, `10`, `11`.
- **Why:** Owner said the orders page on a phone showed one order with big details and felt suffocated.
- **Verified:** typecheck, lint; at 375 px in the dev browser with sample orders on a temporary page (deleted): no sideways scroll, rows open and close on tap.
- **Unfinished:** Not seen with real orders (admin login needed). Rows are closed on desktop too.
- **Then (desktop):** (1) Customer `/orders` and `/order/<secret>`: the drawing column now stays pinned while the orders scroll. It was set to stick but was taller than a laptop screen, so it scrolled away; the arch now shrinks to fit the screen height. The "My orders" title spans both columns so the order card and drawing start level. Phone layout unchanged. (2) Admin board: opening one order no longer stretches the other cards in its row. Files: `components/site/order/OrderAside.tsx`, `components/site/order/MyOrders.tsx`, `components/admin/OrderBoard.tsx`. Verified at 1366x768, 1870x868 and 375 px on a temporary page with sample orders (deleted): drawing column fully on screen after scrolling, no sideways scroll.

## 2026-12-20 | claude-session-027b
- **What changed:** The photo beside the order tracker (`/order/<secret>` and `/orders`) is replaced by a drawn, moving scene for each status, in the same arch frame with the logo mountains behind: payment being checked with a magnifier, order slip printing in the kitchen, karahi on the flame with steam, rider on a moving road, house with the food bag and a tick, and an empty plate for cancelled or no order (D065).
- **Files touched:** new `components/site/order/StatusScene.tsx`; `components/site/order/OrderAside.tsx` (photos removed), `components/site/order/OrderSteps.tsx` (rider drawing shared as `RiderArt`), `app/globals.css` (`.scene-*` animations); brain `06`, `10`, `11`.
- **Why:** Owner did not like the naan photo and asked for something creative on the tracking page.
- **Verified:** typecheck, lint; all six scenes viewed in the dev browser on a temporary page (deleted) and their animations confirmed running.
- **Unfinished:** Not seen with a real order on the live site. Drawings are [ASSUMED] until the owner approves them.

## 2026-12-20 | claude-session-027
- **What changed:** (1) Order tracking (`/order/<secret>` and `/orders`) now shows a delivery-app style tracker: big status title and line, a road with the steps, and a drawn rider on a bike that stands at the current step (bobs while the order is live, wheels turn when "On the way"; still under reduced motion) (D064). (2) Dish photos everywhere an order is listed: cart popup, "Complete your meal" suggestions, checkout summary and the tracking pages. (3) Checkout button reads "Place order" instead of "Place order on WhatsApp"; the flow is unchanged (still saves the order and opens WhatsApp).
- **Files touched:** new `components/site/cart/DishThumb.tsx`; `lib/cart.ts` (optional `image` on cart lines), `components/site/menu/ItemSheet.tsx`, `components/site/menu/MenuOverlays.tsx`, `components/site/cart/CartLineRow.tsx`, `components/site/cart/CartSheet.tsx`, `components/site/cart/Checkout.tsx`, `components/site/order/OrderSteps.tsx`, `app/(site)/order/actions.ts`, `app/globals.css`; brain `06`, `10`, `11`, `12`, `13`.
- **Why:** Owner request.
- **Verified:** typecheck, lint; in the dev browser: cart popup, suggestions and checkout show photos after adding a dish; tracker viewed for every status at desktop and 375px with sample data on a temporary page (deleted). No real order was placed (live database).
- **Unfinished:** Not checked against a real order end to end. Carts saved before this change show a plate icon until the dish is added again (K060). Tracking photos come from the menu by dish name (K061). Status lines are [ASSUMED].

## 2026-12-17 | claude-session-026c
- **What changed:** Contact page `/contact`: phone, WhatsApp, email, address, Google Maps link. The navbar "Contact" link opens it instead of jumping to the footer.
- **Files touched:** new `app/(site)/contact/page.tsx`; `components/site/Navbar.tsx`, `tests/smoke.spec.ts`; brain `04`, `06`, `11`, `12`, `15`.
- **Why:** Owner request.
- **Verified:** typecheck, lint, Playwright 25/25; no sideways scroll at 1366, 390 and 320px. Map is a link, not embedded, because an embedded Google map sets cookies (Cookie Policy).
- **Then:** Added the "Website developer" section: Dev Das, devdas.tech, devdas.tech10@gmail.com, and the developer's own photo cropped to head and shoulders (`public/images/dev-das.webp`).
- **Then:** Owner asked to drop the arch food photo, then rejected a truck-art petal ring around the developer photo and asked for something that suits a developer. Now a small code editor window: round photo, details written as code, Portfolio and Email buttons. New `font-mono` token in `app/globals.css`.
- **Unfinished:** None. Live since 2026-12-17 (checked on the live site).

## 2026-12-17 | claude-session-026b
- **What changed:** Refund page rewritten to the owner's rules: online payments only, cancelled within 10 minutes or not arrived after 3 hours.
- **Files touched:** `app/(site)/(legal)/refunds/page.tsx`; brain `11`, `13`, `15`.
- **Why:** Owner instruction.
- **Verified:** typecheck, lint, formatting, Playwright 24/24.
- **Unfinished:** None. Owner confirmed 3 hours and approved going live 2026-12-17.

## 2026-12-17 | claude-session-026
- **What changed:** Four policy pages: `/privacy`, `/terms`, `/refunds`, `/cookies`. Linked in the footer of every page. Checkout has one line linking to the terms, refund and privacy pages (opens a new tab so typed details are kept).
- **Files touched:** new `app/(site)/(legal)/` (layout and four pages); `components/site/Footer.tsx`, `components/site/cart/Checkout.tsx`, `tests/smoke.spec.ts`; brain `04`, `06`, `11`, `12`, `13`, `15`.
- **Why:** Owner request.
- **Verified:** typecheck, lint, Playwright 24/24; no sideways scroll at 1366, 390 and 320px; home, checkout and policy pages set no cookies and load nothing from other sites.
- **Unfinished:** The refund rules and other promises are [ASSUMED] (15); see 026b for the owner's changes and approval (K059). `.next` holds a test build (K021).

## 2026-12-17 | claude-session-025h
- **What changed:** Disposable Glass has a photo, so every dish now has one: the owner's picture of the cup, background removed, placed on the same wooden table as the other drinks. `update-photos.sql` now also fills dishes that have no photo.
- **Files touched:** new `menu/disposable-glass-source.png`, `public/images/menu/dishes/disposable-glass.webp`; `lib/menu-static.ts`, `scripts/menu-seed-sql.mjs`, `supabase/seed.sql`, `supabase/update-photos.sql`, `tests/smoke.spec.ts`, `menu/photo-prompts.md`; brain `06`, `11`, `12`, `13`, `14`.
- **Why:** Owner request.
- **Verified:** typecheck, lint, Playwright 23/23 (the test now checks that every dish has a photo file); card viewed at 1366px and 390px. Live database read: only this dish differs.
- **Unfinished:** None for this photo: the owner set it in the live database and it shows on the live site (checked 2026-12-17). Source and license of the cup picture [TBD].

## 2026-12-17 | claude-session-025g
- **What changed:** The category buttons and the category list in search show the category's first dish photo, the same as the category band, instead of the small pictures cut from the printed menu (now only a fallback).
- **Files touched:** `lib/menu-types.ts` (`categoryPhoto`), `components/site/menu/MenuTabs.tsx`; brain `11`, `14`.
- **Why:** Owner asked for the new photos on the buttons too.
- **Verified:** typecheck, lint, Playwright 23/23; all 14 buttons viewed at 1366px and 390px.
- **Unfinished:** Al Lateef Special and Handi show the same photo, because both start with Reshmi Paneer Handi.

## 2026-12-17 | claude-session-025f
- **What changed:** Owner ran `supabase/update-photos.sql`; the new photos are on the live site. No code.
- **Files touched:** brain `06`, `11`, `12`, `14`.
- **Verified:** Live database: 69 of 71 dishes use the new photos, as expected. Live site at 1366px and 390px: 71 cards, no broken photos, no console errors.
- **Unfinished:** Disposable Glass photo; Shapater Platter contents [TBD]; the unused stock photos in `public/images/menu/items` (all but bbq-platter) can be deleted; category chips still use the small menu sheet pictures.

## 2026-12-17 | claude-session-025e
- **What changed:** Tapping a far menu category shows its dishes in about 1 second instead of 3 to 5 (K058). Committed and pushed with sessions 025 to 025d on owner request.
- **Files touched:** `components/site/menu/MenuTabs.tsx`; brain `11`, `12`, `13`.
- **Why:** Cards that were jumped over played their entrance first and delayed the ones in view.
- **Verified:** typecheck, lint, Playwright 23/23; jump to Broast and Beverages timed at 1366px and 390px, by chip and by direct link. No automatic test: the test menu is too short to show the delay.
- **Unfinished:** Owner runs `supabase/update-photos.sql`; until then the live menu keeps the old photos. Disposable Glass photo; Shapater Platter contents [TBD].

## 2026-12-17 | claude-session-025d
- **What changed:** Five new drink photos in the same style (Small Water, Large Water, 1 Liter, 1.5 Liter and 345 ml), plain bottles without a brand. `update-photos.sql` now switches 69 dishes.
- **Files touched:** `public/images/menu/dishes/` (5 new files), `lib/menu-static.ts`, `supabase/seed.sql`, `supabase/update-photos.sql`, `menu/photo-prompts.md`; brain `06`, `10`, `11`, `12`, `13`, `14`.
- **Why:** Owner asked for good drink pictures before going live.
- **Verified:** typecheck, lint, Playwright 23/23; Beverages viewed at 1366px and 390px; the 69 dishes match the live database (read only).
- **Unfinished:** Disposable Glass has no photo yet (Gemini limit until 9:52 PM). Found a delay when jumping to a far category (K058), not fixed. Not committed or deployed.

## 2026-12-17 | claude-session-025c
- **What changed:** The 58 AI dish photos are on the site (D063). Each dish finds its photo by its own name; only exceptions are listed. New `update-photos.sql` switches the 64 matching dishes in the live database. Line under the menu: "Photos are for illustration. Your dish may look different."
- **Files touched:** new `public/images/menu/dishes/*.webp` (58, moved from `menu/ai-samples`), `menu/ai-photos.jpg` (overview, moved and renamed), `supabase/update-photos.sql`; `lib/menu-static.ts`, `components/site/menu/MenuSection.tsx`, `scripts/menu-seed-sql.mjs`, `supabase/seed.sql` (regenerated), `tests/smoke.spec.ts`; brain `06`, `10`, `11`, `12`, `13`, `14`, `15`.
- **Why:** Owner approved the photos.
- **Verified:** typecheck, lint, Playwright 23/23. Production build of the printed menu at 1366px and 390px: all 70 photos load, no console errors, no sideways scroll. Live database read (not changed): all 64 dishes match the SQL.
- **Unfinished:** Not committed or deployed. After the deploy, run `supabase/update-photos.sql`; until then the live site keeps the old photos. Then the unused files in `public/images/menu/items` can go. Category chips still use the small pictures cut from the menu sheets.

## 2026-12-17 | claude-session-025b
- **What changed:** Owner approved the sample look; the other 54 AI dish photos were made in Gemini, so every food dish except Shapater Platter has its own matching photo (58 files; dishes with two names share one). No site change.
- **Files touched:** `menu/ai-samples/` (54 new WebP files and `all-photos.jpg`, a labelled overview), `menu/photo-prompts.md`; brain `11`, `12`, `14`.
- **Why:** 71 dishes share 36 stock photos that do not match each other (K029).
- **Verified:** All 58 viewed with their file names; Chest Tikka and Chest Broast were redone because the first ones showed the wrong cut. No visible AI mark in the corners.
- **Unfinished:** Owner check against the real food; what is on the Shapater Platter [TBD]; putting the photos on the site and in the live database. Drinks and water keep their stock photos.

## 2026-12-17 | claude-session-025
- **What changed:** Owner approved 4 sample AI dish photos (Gemini app, Google AI Plus plan) to judge the look before replacing the stock photos. Prompts written for Chicken Shinwari Karahi, Malai Boti, Zinger Burger and Creamy Kunafa. No site change.
- **Files touched:** new `menu/photo-prompts.md`, new `menu/ai-samples/*.webp` (4 files); brain `11`, `14`.
- **Why:** 71 dishes share 36 stock photos that do not match each other (K029).
- **Verified:** The 4 photos were generated in one Gemini chat (2304x1728, no visible mark), share the same table and light, and were converted to 1200x900 WebP (119 to 145 KB).
- **Unfinished:** Owner review of the look; then the other food dishes (up to 61). Not shown on the site yet.

## 2026-12-17 | claude-session-024j
- **What changed:** Owner turned off public sign-ups in the hosted Supabase project. No code.
- **Files touched:** brain `11`, `12`.
- **Why:** Only people the owner adds should have an account.
- **Verified:** The project's public auth settings report sign-ups disabled and email login still on.
- **Unfinished:** None. The owner says the admin password was changed the same day (not checked).

## 2026-12-17 | claude-session-024i
- **What changed:** Committed the dish description files left over from session 020: `menu-seed-sql.mjs` also writes `supabase/add-descriptions.sql`, which fills only empty descriptions in a database that already has the menu.
- **Files touched:** `scripts/menu-seed-sql.mjs`, new `supabase/add-descriptions.sql`; brain `11`.
- **Why:** Owner request.
- **Verified:** The script runs and gives the same `seed.sql` and `add-descriptions.sql`. The live site already shows all 71 descriptions, so the SQL is not needed there.
- **Unfinished:** `add-descriptions.sql` was read but never run on a database.

## 2026-12-17 | claude-session-024h
- **What changed:** The "My orders" link moved into the Navbar file, which removes the only circular import (K057). No visible change.
- **Files touched:** `components/site/Navbar.tsx`, deleted `components/site/order/MyOrdersLink.tsx`; brain `11`, `13`.
- **Why:** Owner approved.
- **Verified:** typecheck, lint, Playwright 22/22, production build, madge finds no circular imports.
- **Unfinished:** None.

## 2026-12-17 | claude-session-024g
- **What changed:** Import check with madge 8.0.0 (through npx, not installed), report only: 63 files, one circular import (K057), no unused files.
- **Files touched:** brain `11`, `13`.
- **Why:** Owner asked about the madge output.
- **Verified:** Both files read by hand.
- **Unfinished:** K057 not changed.

## 2026-12-17 | claude-session-024f
- **What changed:** The cart drops dishes saved with printed-menu ids once Supabase is connected, so every order can be saved. The customer adds them again.
- **Files touched:** `lib/cart.ts`, `tests/smoke.spec.ts` (new test); brain `11`, `13`.
- **Why:** Owner approved the fix for K056.
- **Verified:** typecheck, lint, Playwright 22/22, production build, and a real old cart on localhost.
- **Unfinished:** No message tells the customer that old dishes were dropped.

## 2026-12-17 | claude-session-024e
- **What changed:** Cart popup no longer says "Cash on delivery." (online payment is also offered). The Veg tag in the dish popup uses the same text color as on the menu card. Cart popup and checkout share one cart line component.
- **Files touched:** new `components/site/cart/CartLineRow.tsx`; `components/site/cart/{CartSheet,Checkout}.tsx`, `components/site/menu/ItemSheet.tsx`; brain `11`, `13`.
- **Why:** Owner approved the fixes for K055.
- **Verified:** typecheck, lint, Playwright 21/21, production build. Cart popup and checkout viewed on localhost.
- **Unfinished:** None.

## 2026-12-17 | claude-session-024d
- **What changed:** Duplicate code check with jscpd 4.3.0 (through npx, not installed), report only. Version 5 is blocked by Windows Smart App Control on the owner's PC.
- **Files touched:** brain `11`, `13`.
- **Why:** Owner request.
- **Verified:** 6 small duplicates, 0.5% of lines, each read by hand. Findings in K055.
- **Unfinished:** Nothing fixed yet.

## 2026-12-17 | claude-session-024c
- **What changed:** No code. Checked the live admin after the cleanup; the owner signed in, nothing was changed.
- **Files touched:** brain `11` to `13`.
- **Why:** Owner request (K036).
- **Verified:** Orders (with receipt photo), Menu (71 dishes, all photos load, edit form opens) and Report on the live site; Orders and Menu also at 1366px. No console errors.
- **Unfinished:** Saving a dish and confirming a payment were not tried. The owner then cancelled test order #1001; the report shows 1 cancelled and Rs 0 sales.

## 2026-12-17 | claude-session-024b
- **What changed:** Removed the unused `components/ui/tabs.tsx` and nine unused packages (D062), and ran `npm audit fix` (cross-spawn 7.0.6 to 7.1.2, minimatch 11.0.9 to 11.0.13).
- **Files touched:** deleted `components/ui/tabs.tsx`; `app/globals.css` (shadcn import), `package.json`, `package-lock.json`, `README.md`; brain `03`, `04`, `10`, `11`, `13`.
- **Why:** Owner approved the cleanup (K034, K006, K054).
- **Verified:** typecheck, lint, Playwright 21/21, production build with the real settings, `npm audit` 0 warnings.
- **Unfinished:** Admin screens not opened with the owner's login. `scripts/screenshot-site.mjs` is still broken (K053).

## 2026-12-17 | claude-session-024
- **What changed:** Unused code check, report only; no code changed. Findings in K034, K053 and K054.
- **Files touched:** brain `11`, `13`.
- **Why:** Owner request. knip cannot run on the owner's PC (Windows Smart App Control blocks its unsigned parser), so a one-time TypeScript reference scan was used.
- **Verified:** Every import, export, package and public image was checked for references; candidates confirmed by text search.
- **Unfinished:** Nothing removed; waiting for owner approval.

## 2026-12-17 | claude-session-023b
- **What changed:** A failed click in the admin shows a message instead of crashing the page, for dishes, categories and orders. The Available switch and order buttons used to ignore database errors; they now report them.
- **Files touched:** new `components/admin/try-action.ts`; `components/admin/{MenuEditor,OrderBoard}.tsx`, `app/(admin)/admin/actions.ts`; brain `11`, `13`.
- **Why:** Owner got "An unexpected response was received from the server" in Admin > Menu on localhost (K052).
- **Verified:** typecheck, lint, Playwright 21/21. Production build against a fake database: normal save, refused request, database error, expired login (still goes to the login page).
- **Unfinished:** What refused the owner's request is not confirmed (K052).

## 2026-12-17 | claude-session-023
- **What changed:** Admin navigation moved from the top to a left sidebar on laptops; phones and tablets keep the top bar (D061).
- **Files touched:** `components/admin/AdminNav.tsx`, `app/(admin)/admin/layout.tsx`; brain `10`, `11`.
- **Why:** Owner request.
- **Verified:** typecheck, lint, Playwright. Orders and Menu screens with made-up data on a temporary page (removed) at 375, 768, 1024, 1280 and 1900px: no sideways scroll, sidebar stays while scrolling; all three links open and highlight.
- **Unfinished:** Not seen with the owner's real login.

## 2026-12-17 | claude-session-022
- **What changed:** The hosted Supabase project is live: both migrations, the menu (14 categories, 71 dishes, 89 prices) and the owner's admin login. `.env.local` now points at it instead of the local database.
- **Files touched:** brain `11` to `13`. A one-time `supabase/setup-once.sql` (both migrations + seed + admin row in one transaction) was made, run by the owner, then deleted; `supabase/README.md` still lists the same steps file by file.
- **Why:** Owner connected Supabase.
- **Verified:** On the hosted project: menu counts, visitors cannot read orders, order items, admins or the report, cannot edit the menu or open a receipt; one online test order (#1001, "TEST ORDER please cancel") reached "Verifying payment"; every admin page sends a visitor to the login.
- **Unfinished:** Admin screens need the owner's own login. Live at https://allateefshinwari.vercel.app with the database connected; menu, online payment option and admin login checked there (no order placed on the live site).

## 2026-12-16 | claude-session-021b
- **What changed:** Online payments go to the restaurant's number 0303 2866112 as JazzCash (default in `lib/site.ts`); account title is optional.
- **Files touched:** `lib/site.ts`, `components/site/cart/Checkout.tsx`, `.env.example`, `supabase/README.md`, `tests/smoke.spec.ts`; brain `04`, `06`, `11` to `13`.
- **Why:** Owner instruction.
- **Verified:** typecheck, lint, Playwright.
- **Unfinished:** Account title [TBD] (K049).

## 2026-12-16 | claude-session-021
- **What changed:** Online payment with a receipt that staff verify (D060). Checkout offers cash or online; the customer sees "Verifying payment" until staff tap "Payment received".
- **Files touched:** new `supabase/migrations/20261216000000_online_payment.sql`, `app/(admin)/admin/receipt/[file]/route.ts`, `lib/shrink-photo.ts` (moved out of MenuEditor); `app/(admin)/admin/page.tsx`, `app/(site)/checkout/actions.ts`, `app/(site)/order/actions.ts`, `components/admin/{MenuEditor,OrderBoard}.tsx`, `components/site/cart/Checkout.tsx`, `components/site/order/{OrderAside,OrderSteps}.tsx`, `lib/{cart,orders,site}.ts`, `.env.example`, `playwright.config.ts`, `tests/`, `supabase/README.md`; brain `04` to `06`, `09` to `13`, `15`.
- **Why:** Owner request, plan approved.
- **Verified:** typecheck, lint, Playwright 20/20. Full flow on the local Supabase: pay, verify, cancel, undo, report. Visitors cannot open, list or replace receipts; a reused or made-up receipt is refused.
- **Unfinished:** Account details [TBD] (K049). Not run on a hosted project or a real phone. Dish photo upload in the admin was not retried after its shrink helper moved.

## 2026-12-16 | claude-session-020
- **What changed:** Wider layout on big laptop screens, content limit 1920px (D059).
- **Files touched:** `app/globals.css`, `app/(site)/checkout/page.tsx`, `components/site/hero/{Hero,HeroStage}.tsx`, `components/site/menu/{MenuCard,MenuTabs}.tsx`; brain `07`, `10`, `11`, `13`.
- **Why:** Owner: the sides look too big on big laptops.
- **Verified:** typecheck, lint, Playwright 19/19. Home, checkout and orders at 375, 768, 1366, 1600, 1920 and 2560px: no sideways scroll, no console errors.
- **Unfinished:** `supabase/add-descriptions.sql` (fills empty descriptions in a database that already has the menu) and its generator change in `scripts/menu-seed-sql.mjs` are untested, so they stay out of this commit.

## 2026-12-15 | claude-session-019d
- **What changed:** Hero buttons (Order Now, Call) centered under the search bar. Sessions 019 to 019d committed and pushed together.
- **Files touched:** `components/site/hero/Hero.tsx`; brain `11`.
- **Why:** Owner request.
- **Verified:** typecheck, lint and Playwright, plus screenshots at 375 and 1280px.
- **Unfinished:** Nothing new.

## 2026-12-15 | claude-session-019c
- **What changed:** Own mountain design for menu cards, category bands, Popular Items and popup; a description for every printed dish (D058).
- **Files touched:** `components/site/Depth.tsx` (`Ridge`), `components/site/menu/{MenuCard,MenuTabs,Popular,ItemSheet}.tsx`, `lib/menu-static.ts`, `scripts/menu-seed-sql.mjs`, `supabase/seed.sql` (regenerated), `app/globals.css`, `tests/smoke.spec.ts`; deleted `public/images/mandala.svg`; brain `06`, `07`, `10` to `13`, `15`.
- **Why:** Owner: empty cards, describe the dishes, and make our own design instead of the alsyedbiryani.com.pk look.
- **Verified:** typecheck, lint clean; Playwright 19/19 (new: every dish has a description). Screenshots at 375 and 1280px: no sideways scroll, no console errors.
- **Unfinished:** Owner has not confirmed the descriptions. Not tried on a real phone. Not committed.

## 2026-12-15 | claude-session-019b
- **What changed:** Red plate tiles, red category banners, new menu cards, Popular Items in place of Signature Dishes (D056); dish popup with drinks, sides and special instructions (D057). Cart lines can carry a note. Checkout now cuts combined notes at 500 characters, because the database rejects the whole order above that.
- **Files touched:** new `components/site/menu/Popular.tsx`, `public/images/mandala.svg`; deleted `components/site/journey/Journey.tsx`, `lib/journey.ts` (the `journey-*.jpg` photos stay, OrderAside uses them); changed `components/site/menu/{MenuCard,MenuTabs,ItemSheet,MenuOverlays}.tsx`, `components/site/cart/{CartSheet,Checkout}.tsx`, `components/site/Navbar.tsx`, `lib/cart.ts`, `app/(site)/page.tsx`, `app/globals.css`, `tests/smoke.spec.ts`; brain `04`, `06`, `10` to `13`, `15`.
- **Why:** Owner sent alsyedbiryani.com.pk screenshots and asked for that menu style, popup and popular items, and to remove the arch band.
- **Verified:** typecheck, lint clean; Playwright 18/18 (extras and note reach the WhatsApp message and the total; note limit; Popular Items). Screenshots at 375 and 1280px on the printed menu: no sideways scroll, no console errors; karahi Half + 345 ml drink + garlic naan = Rs 1,370.
- **Unfinished:** Notes in the admin not seen on a real database (Docker was off). Not tried on a real phone. Not committed.

## 2026-12-15 | claude-session-019
- **What changed:** Home page redesign and menu search (D054, D055). Fixed on the way: (a) menu cards already on screen could stay hidden until the next scroll on short laptop screens, which left the page blank (card reveal now starts 140px earlier); (b) "View cart" on `/orders` did nothing, because the cart panel existed only on the home page; (c) "Browse the menu" in an empty cart now goes to the menu from any page. "My orders" in the navbar shows its text from 1024px instead of 640px to make room for search; "Signature" is hidden on phones.
- **Files touched:** new `components/site/menu/{MenuSearch,MenuOverlays}.tsx`, `components/site/hero/HeroDish.tsx`, `lib/menu-ui.ts`; changed `app/(site)/layout.tsx`, `app/globals.css`, `components/site/{Depth,Footer,Navbar}.tsx`, `components/site/hero/{Hero,HeroStage}.tsx`, `components/site/journey/Journey.tsx`, `components/site/menu/{ItemSheet,MenuCard,MenuSection,MenuTabs}.tsx`, `components/site/cart/CartSheet.tsx`, `components/site/order/MyOrdersLink.tsx`, `lib/{menu,menu-types}.ts`, `tests/smoke.spec.ts`, `.claude/launch.json` (`dev-printed-menu`: runs the site without Docker); brain `04`, `06`, `07`, `10` to `13`, `15`.
- **Why:** Owner: the site seemed empty and unstructured, had no search, and must stand out from other restaurants.
- **Verified:** typecheck and lint clean; Playwright 17/17 (3 new: search matching, search from `/orders` into the cart with scroll lock, hero width at 320px). Screenshots on the printed menu at 320, 375, 768, 1024, 1280x590 and 1440px: no sideways scroll, no console errors. Hero plate: Chicken Makhni Handi, Full, added to the cart at Rs 3,000. Search category link from `/orders` lands on Desserts; chip arrows scroll.
- **Unfinished:** Owner review. Not tried on a real phone or against the real database (Docker was off). Not committed.

## 2026-12-08 | claude-session-018h
- **What changed:** Committed all session 018 work (018b to 018g: D049 to D053) to `main` as b30b85a on owner request and pushed to GitHub (c3bd58d..b30b85a, which also pushed the unpushed 017b commit 0cbf508). The source photo `menu/malai-platter-v2.jpg` is committed with it.
- **Files touched:** brain `11`.
- **Why:** Owner: "push and commit changes to github".
- **Verified:** no `.env` or secret-like strings in the diff; 14/14 Playwright pass before the commit; push accepted by GitHub.
- **Unfinished:** Real-phone check of the motion (K043, D053); hero photo license (K044).

## 2026-12-08 | claude-session-018g
- **What changed:** Mobile motion (D053): fly-to-cart from the item sheet into the cart bar (or navbar cart), cart bounce, count badge pop; press-in tap feedback on every button and link (global `:active` rule) with an iOS touchstart fix in Navbar.
- **Files touched:** `components/site/menu/ItemSheet.tsx`, `components/site/cart/CartBar.tsx`, `components/site/Navbar.tsx`, `app/globals.css`; brain `10`, `11`.
- **Why:** Owner wanted more animation on phones and picked these two options.
- **Verified:** typecheck, lint clean; Playwright 14/14. Browser pane at 375 px: Add to cart took the count from 4 to 5 and the badge got the pop animation; the flying copy, stepped by hand because the pane was not rendering frames in real time, starts as a 164 px circle on the dish photo, is 53 px halfway and ends 36 px on the cart bar center (188, 768), is then removed, and the bar bounce runs. Not seen moving in real time; tap feedback not tried with a real finger.
- **Unfinished:** Check both on a real phone (Android and iPhone). Not committed.

## 2026-12-08 | claude-session-018f
- **What changed:** Signature Dishes redesigned as round plates (D052): four round dish photos with a gold ring, 2x2 on phones, 4 across on desktop, no sideways scroll; each photo turns with scroll through a CSS scroll-driven animation (no JS). Gap between Signature Dishes and the menu cut from 160 px to 64 px (Signature has no bottom padding, the menu top padding is 64 px instead of 96 px). Plates use `overflow-clip` because `overflow-hidden` makes a scroll container that captures the `view()` timeline (the turn was stuck at 0 degrees).
- **Files touched:** `components/site/journey/Journey.tsx`, `components/site/menu/MenuSection.tsx`, `app/globals.css`; brain `06`, `10`, `11`.
- **Why:** Owner: the side scroll did not look good, and there was empty space between Signature Dishes and the menu.
- **Verified:** typecheck, lint, prettier clean; browser pane at 375 px: two columns inside the width (16 to 359 px), plate turns -18 degrees below, 2 degrees mid, 20 degrees above; gap 64 px. At 1280 px: 4 columns, 224 px plates, gap 64 px. Playwright 14/14 pass.
- **Unfinished:** Not committed.

## 2026-12-08 | claude-session-018e
- **What changed:** Hero malai platter is round and turns again (D051): cropped to the largest circle inside the photo (`public/images/hero-malai-platter-round.webp`, 434 px, transparent outside), slow 90 s turn, gold ring and shadow on the still wrapper, capped at 434 px wide. The 4:3 `hero-malai-platter.webp` from 018d is deleted (never committed).
- **Files touched:** `components/site/hero/HeroStage.tsx`, `public/images/hero-malai-platter-round.webp` (new), `public/images/hero-malai-platter.webp` (deleted); brain `10`, `11`, `12`, `13`, `14`.
- **Why:** Owner: "round it and make it moving".
- **Verified:** typecheck, lint clean; browser pane: at 375 px the circle is 343 px and ends at 736 px of 812 with the spin animation running; at 1280 px it is 434 px and ends at 649 px of 800. Playwright 14/14 pass.
- **Unfinished:** Photo license unknown; plate smaller on desktop than before because the source is small (K044). Not committed.

## 2026-12-08 | claude-session-018d
- **What changed:** Hero uses the owner's malai platter photo (`menu/malai-platter-v2.jpg`, converted to `public/images/hero-malai-platter.webp`) as a still photo in a 4:3 rounded frame with a gold border and soft shadow (D050). The slow turn is gone (the tray is cut off at the photo edges). The Pexels platter from 018c is deleted (never committed). Size caps follow the old viewport-height rule times 4/3, never above the 580 px source.
- **Files touched:** `components/site/hero/HeroStage.tsx`, `public/images/hero-malai-platter.webp` (new), `public/images/hero-platter.webp` (deleted); brain `10`, `11`, `12`, `13`, `14`.
- **Why:** Owner asked for this photo in the hero and chose a still rounded frame.
- **Verified:** typecheck, lint, prettier clean on the hero; browser pane: at 375 px the whole photo shows on the first screen under the buttons; at 1280 px the frame is 536x402 and ends at 633 px of an 800 px window. Playwright 14/14 pass.
- **Unfinished:** Photo license and source unknown; photo is small (580x435) and may look soft on sharp screens (K044). Not committed.

## 2026-12-08 | claude-session-018c
- **What changed:** Built D049. (1) Removed Lenis smooth scroll (`components/site/SmoothScroll.tsx` deleted, its CSS and `data-lenis-prevent` attributes removed) and the `Rise` heading reveal (deleted from `Depth.tsx`). (2) Menu cards: GSAP ScrollTrigger batch makes each card flip up from a 35 degree tilt and lift in, cards entering together 0.12 s apart, once; the dish photo turns from -5 to 5 degrees and zooms from 1.3 to 1.14 as the card crosses the screen (scrubbed). On phones too; off under reduced motion; hover tilt still works after the entrance. (3) Hero: biryani replaced by a Pexels mixed grill platter cropped to its round plate (`hero-platter.webp`, transparent outside the plate, keeps the slow turn, soft shadow on the still wrapper). `hero-biryani.webp` deleted.
- **Files touched:** `app/(site)/layout.tsx`, `app/globals.css`, `components/site/Depth.tsx`, `components/site/SmoothScroll.tsx` (deleted), `components/site/cart/CartSheet.tsx`, `components/site/menu/{ItemSheet,MenuCard,MenuTabs}.tsx`, `components/site/hero/HeroStage.tsx`, `public/images/hero-platter.webp` (new), `public/images/hero-biryani.webp` (deleted), `tests/smoke.spec.ts`; brain `03`, `04`, `07`, `11`, `12`, `13`, `14`.
- **Why:** Owner: no scroll animations except on the food items, and a platter instead of the biryani (D049).
- **Verified:** typecheck and lint clean. Dev server on the local database, browser pane at 375 px: 71 cards start hidden and flip in when reached; photo transform changes with scroll; a chip jump to Beverages and a reload at `#cat-desserts` leave no hidden cards above or in view; no Lenis class on `<html>`; platter shows in the hero at 375 and 1280 px. Playwright 14/14 after one fix: hidden cards first used `visibility: hidden`, which removed them from Tab order and blocked clicks; they now use opacity only, and focusing a card scrolls it in and reveals it (checked in the browser).
- **Unfinished:** Real low-end phone check (K043). Owner then sent their own platter photo (angled view, tray cut off at the edges) to replace the Pexels one; waiting for the file and its source. Not committed.

## 2026-12-08 | claude-session-018b
- **What changed:** Discussed roadmap 0c and 0d with the owner and logged the choices as D049 (remove smooth scroll and heading reveal; menu cards rise, flip and turn on scroll; stock platter in the hero). No code changed.
- **Files touched:** brain `10`, `11`, `12`.
- **Why:** Owner asked to discuss options before building.
- **Verified:** n/a (planning only).
- **Unfinished:** Building D049 waits for the owner's go-ahead.

## 2026-12-08 | claude-session-018
- **What changed:** Started local Supabase (`npx supabase@3.4.0 start`) on owner request; Docker Desktop was already running. No code changed.
- **Files touched:** brain `11`.
- **Why:** Owner: "start docker", so the site can run against the local database (017b could not).
- **Verified:** `supabase status` and `docker ps`: db, auth, rest, storage, kong, studio healthy; data kept (71 menu items, 4 orders). The `vector` log container keeps restarting and imgproxy/pooler are stopped; none are needed by the site. Another project's Supabase (Mamasako_cafe) is also running in Docker.
- **Unfinished:** None.
- **Follow-up check (same session):** dev server (port 3000) on the local database, browser pane. 375 px: 2 columns, real menu photos, no broken images; Reshmi Paneer Handi sheet shows database prices (Half Rs 1,600, Full Rs 3,000); Full x 2 added 2 items and Rs 6,000 to the cart. 1280 px: Chicken Shinwari opens as a centered dialog; a real wheel scroll over the backdrop did not move the page. No console errors. No code changed.

## 2026-12-08 | claude-session-017b
- **What changed:** Roadmap 0a and 0b (D048). Menu grid is 2 cards per row on phones (3 on large screens); cards are compact (photo, name, tags, "from" price, + badge) and the whole card opens a new item sheet: bottom sheet on phones with a slide-up entrance, centered dialog on desktop. The sheet has the photo, price, size choice (Half/Full), quantity stepper and "Add to cart" with the live total; it adds that quantity and closes. `cart.add` takes an optional quantity. Background scroll is locked (native dialog rule). Playwright tests now add through the sheet. `.claude/launch.json` gained a `test-build-mock` config (serves the Playwright build on port 3100) because port 3000 was held by another project and Docker (local Supabase) was off.
- **Files touched:** `components/site/menu/ItemSheet.tsx` (new), `components/site/menu/MenuCard.tsx`, `components/site/menu/MenuTabs.tsx`, `lib/cart.ts`, `app/globals.css`, `tests/smoke.spec.ts`, `.claude/launch.json`; brain `06`, `10`, `11`, `12`.
- **Why:** Owner asked for a foodpanda-like menu.
- **Verified:** typecheck and lint clean; 14/14 Playwright pass; in the browser pane on the mock-data build at 375 px: 2 cards per row, sheet opens, Full + quantity 2 shows Rs 4,600 and adds 2 items, wheel scroll behind the sheet does not move the page; at 1280 px the sheet is a centered dialog. Not seen with the real menu photos (local Supabase needs Docker).
- **Unfinished:** Add-ons (owner to list them and prices). Committed to `main` on owner request (not pushed).

## 2026-12-08 | claude-session-017
- **What changed:** Added four owner tasks to the roadmap (0a to 0d): 2-item menu grid, foodpanda-style item sheet (quantity, Half/Full, add-ons, add to cart), hero biryani photo to platter, 3D animations and motion. No code changed.
- **Files touched:** brain `11`, `12`.
- **Why:** Owner asked to create these tasks first.
- **Verified:** n/a (planning only).
- **Unfinished:** All four tasks. Open questions: meaning of "2 items", add-on list, platter photo source, CSS 3D vs WebGL (D033).

## 2026-11-29 | claude-session-016j
- **What changed:** README updated: "Status: scaffold only" replaced with what is built (site, checkout, tracking, My orders, admin), a Tech line, a Database section pointing to `supabase/README.md`, and the mock Supabase note on `test:e2e`.
- **Files touched:** `README.md`; brain `11`.
- **Why:** Owner asked to edit the README; it still described the empty scaffold.
- **Verified:** feature lines checked against the code (admin actions, report page, menu editor).
- **Unfinished:** None.

## 2026-11-29 | claude-session-016i
- **What changed:** Committed all session 016 work to `main` on owner request (admin dashboard, Supabase migration and seed, checkout to database, order tracking, My orders, side column, navbar active link). Pushed after the commit.
- **Files touched:** all files from 016 to 016h; brain `11`.
- **Why:** Owner: "commit everything into main".
- **Verified:** no secrets staged (`supabase/.temp` holds the local keys and is git-ignored; `.env.local` ignored); 14/14 Playwright pass before the commit.
- **Unfinished:** None. Pushed to GitHub `main` (5ec968c..69fbeb1).

## 2026-11-29 | claude-session-016h
- **What changed:** (1) The 016g side column moved into `components/site/order/OrderAside.tsx` and is now on `/orders` too (photo follows the newest current order, else the newest past one, else a neutral "no orders" caption). Photo is now square. (2) Navbar marks the active link with gold text and a gold underline (`aria-current`). On `/` an IntersectionObserver scroll spy follows the section in the middle of the screen (Signature, Menu, Contact; nothing over the hero); clicking a link marks it right away. "My orders" is active on `/orders` and `/order/<token>`. `Navbar` is a client component now (it needs `usePathname`).
- **Files touched:** `components/site/order/OrderAside.tsx` (new), `components/site/order/MyOrders.tsx`, `components/site/order/MyOrdersLink.tsx`, `components/site/Navbar.tsx`, `app/(site)/order/[token]/page.tsx`, `app/(site)/orders/page.tsx`; brain `07`, `11`, `15`.
- **Why:** Owner: My orders page felt empty at the sides; the navbar should highlight what you clicked.
- **Verified:** typecheck, lint clean; in the browser on the owner's dev server (port 3000) `/orders` shows the side column, "My orders" is gold and underlined there, and "Menu" is the active link at `/#menu`. Full Playwright suite passes (production build).
- **Unfinished:** Captions [ASSUMED]. Not committed.

## 2026-11-29 | claude-session-016g
- **What changed:** Tracking page `/order/<token>` is two columns on desktop (lg+). Right side: an arched dish photo (Journey card arch, reused Journey photos) that changes with the order status, the gold `Ornament`, a one-line status caption, and a contact card (address with maps link, phone). On mobile it stacks under the tracker.
- **Files touched:** `app/(site)/order/[token]/page.tsx`; brain `11`, `15`.
- **Why:** Owner said the left and right sides felt empty on desktop.
- **Verified:** typecheck clean; Playwright tracking-link test passes (production build). Not seen in the browser: owner's dev server holds port 3000 and a second dev server cannot start.
- **Unfinished:** Status captions are [ASSUMED] copy, owner to approve. Not committed.

## 2026-11-29 | claude-session-016f
- **What changed:** Tracking page `/order/<token>` calls `await connection()` first. Next's dev check flagged `Date.now()` during prerendering: Supabase's auth client reads the clock when it is created, before the page had marked itself per request. Same fix the admin pages use (`lib/supabase/admin.ts`).
- **Files touched:** `app/(site)/order/[token]/page.tsx`; brain `11`.
- **Why:** Owner saw the "Blocking Route" dev overlay (repeated every 30 s by the page's auto reload).
- **Verified:** on the owner's dev server (port 3000) the page loads order #1002 from curl and from the browser with no new warning in `.next/dev/logs` and no console errors; typecheck, lint clean; 14/14 Playwright pass (production build).
- **Unfinished:** Not committed.

## 2026-11-29 | claude-session-016e
- **What changed:** The navbar "My orders" link now always shows, not only after the first order (owner choice). `MyOrdersLink` is a plain link now (no browser storage read).
- **Files touched:** `components/site/order/MyOrdersLink.tsx`, `tests/smoke.spec.ts`; brain `06`, `10`, `11`.
- **Why:** Owner could not find the page before placing an order.
- **Verified:** typecheck, lint clean; 14/14 Playwright pass (navbar link visible before any order); owner's dev server on port 3000 serves the link. Navbar width at 320 to 375 px was measured with the icon present in session 016c.
- **Unfinished:** Not committed.

## 2026-11-29 | claude-session-016d
- **What changed:** Stopped all servers and cleared caches (`.next`, `test-results`, `node_modules/.cache`, `tsconfig.tsbuildinfo`) on owner request. Owner then ran `npm run dev` without Supabase, so `getMenu` logged "fetch failed"; restarted local Supabase (data kept). Fix: `getMenu` now throws on a failed query instead of returning null, so the failure is not cached for minutes; `MenuSection` catches it and shows the empty state.
- **Files touched:** `lib/menu.ts`, `components/site/menu/MenuSection.tsx`; brain `04`, `11`.
- **Why:** "fetch failed" overlay; a cached failure would keep the menu empty after the database came back.
- **Verified:** typecheck, lint clean; 14/14 Playwright pass; home on port 3000 shows the database menu. Local data intact (71 dishes, orders #1001, #1002, demo admin).
- **Unfinished:** "My orders" icon shows only after an order is placed in that browser; orders placed earlier on port 3001 are not visible on port 3000 (browser storage is per address). Not committed.

## 2026-11-29 | claude-session-016c
- **What changed:** "My orders" page (D047). Checkout saves the order's tracking token on the phone; `/orders` shows current orders with live steps (rechecked every 30 s) and past orders as a list; a receipt icon "My orders" appears in the navbar once the phone has an order; the "Order sent" screen and the tracking page link to it. Tracking steps moved to a shared `OrderSteps` component and the lookup to a `trackOrders` server action (used by both pages). Navbar: logo no longer shrinks, smaller link padding and gaps on phones so everything fits at 320 to 375 px.
- **Files touched:** `lib/my-orders.ts`, `app/(site)/order/actions.ts`, `app/(site)/orders/page.tsx`, `components/site/order/{OrderSteps,MyOrders,MyOrdersLink}.tsx` (new); `app/(site)/order/[token]/page.tsx`, `components/site/{Navbar.tsx,cart/Checkout.tsx}`, `tests/smoke.spec.ts`; brain `06`, `10`, `11`, `12`, `13`.
- **Why:** Owner asked for a page where customers see their current and previous orders; chose "remember on this phone" over lookup by mobile number.
- **Verified:** typecheck, lint, prettier clean; 14/14 Playwright pass (new: after checkout the navbar link opens My orders with the live step; empty state and no navbar link before any order). Local Supabase in the browser pane: current order #1002 with steps and past order #1001 Delivered; changing #1002 in the database showed "On the way" on the page by itself after 23 s; navbar has no overflow at 320, 360, 375 px. Demo data: #1001 Delivered, #1002 New (Chicken Shinwari Karahi Half).
- **Unfinished:** Orders are per browser (K042). Not committed.

## 2026-11-29 | claude-session-016b
- **What changed:** Recreated the local demo admin (same login as before, kept in `.env.local`) after the session 016 reset: user added through the local auth admin API, row added to `profiles` (role owner). Local database only.
- **Files touched:** none in the repo; brain `11`.
- **Why:** Owner asked for the demo account back to show the admin.
- **Verified:** signed in at `/admin` in the browser pane (port 3001 dev server); Orders shows test order #1001 (Cooking).
- **Unfinished:** Local demo data is only test order #1001 (Reshmi Paneer Handi). Not committed.

## 2026-11-29 | claude-session-016
- **What changed:** Customers can track their order (D046): `/order/<secret link>` shows Order received > Cooking > On the way > Delivered (or Cancelled), the items and the total, and reloads every 30 s. The link goes in the WhatsApp message ("Track this order: ...") and on the "Order sent" screen as "Track your order". Security: the link is a random uuid, so order numbers cannot be guessed to see other orders; the page never shows name, phone or address. The migration now revokes Supabase's default table rights (anon and authenticated had full rights; RLS was the only lock) and lets staff update only `status`. `setOrderStatus` uses `Object.hasOwn` to check the status.
- **Files touched:** `supabase/migrations/20261129000000_admin_dashboard.sql` (edited, not new), `app/(site)/order/[token]/page.tsx` (new), `app/(site)/checkout/actions.ts`, `components/site/cart/Checkout.tsx`, `lib/cart.ts`, `app/(admin)/admin/actions.ts`, `tests/{smoke.spec.ts,mock-supabase.mjs}`; brain `05`, `06`, `10`, `11`, `12`, `13`.
- **Why:** Owner asked for customers to see whether their order is cooking or delivered, and whether status updates can be abused.
- **Verified:** typecheck, lint, prettier clean; 13/13 Playwright pass (new test: tracking page shows the step; a guessed link or plain order number shows nothing). Local Supabase after `db reset` (local test orders and the local test admin login were wiped): public can place and track an order, gets null for a wrong token, is refused reading, updating or deleting orders; a staff login can change the status but is refused changing the address or the token; menu save/delete and report still work as staff. Browser pane at 375 wide: tracking page shows Cooking.
- **Unfinished:** Local test admin must be recreated (`supabase/README.md`) before using /admin locally. Customer gets no message when the status changes (K041). Not committed. A stray `next dev` (PID 22816, port 3001) is still running.

## 2026-11-29 | claude-session-015b
- **What changed:** Tested the admin dashboard on a local Supabase (`npx supabase@3.4.0 start` in Docker, owner approved; no package added). The CLI created `supabase/config.jsonc` and `supabase/.gitignore`; `.env.local` (git-ignored) points at the local database and holds the local test admin login. Fixes from testing: admin pages call `connection()` first (Next flagged a clock read while prerendering); the login form keeps the email after a wrong password; the price rows no longer squeeze the Size box on phones; order cards say "Landmark:"; `next.config.ts` sets `dangerouslyAllowLocalIP` only when the Supabase URL is 127.0.0.1/localhost (Next 16 will not resize images from a local IP).
- **Files touched:** `lib/supabase/admin.ts`, `app/(admin)/admin/actions.ts`, `components/admin/{LoginForm,MenuEditor,OrderBoard}.tsx`, `next.config.ts`, `supabase/{config.jsonc,.gitignore}` (new); brain `06`, `11`, `13`.
- **Verified:** migration + seed applied cleanly (71 dishes, 89 prices). As the public: `place_order` takes prices from the database (2 x Rs 2,300 + 4 x Rs 30 = Rs 4,720), rejects a bad phone, an out-of-stock dish and qty 100 (whole order rolled back); public cannot read orders, call `save_menu_item`/`sales_report`, or change the menu. In the browser (375 wide): checkout saved order #1004 and the WhatsApp text had the number; wrong password message; login; order New > Cooking > On the way > Delivered; cancel; Finished list; report totals and best sellers correct, cancelled excluded; Out of stock switch shows "Unavailable" on the site at once; add dish with Half/Full and a 3000x2000 photo (stored as 1200x800 WebP) shows on the site; edit kept the Half price id and removed Full; duplicate category message; delete; sign out locks admin pages. Production build clean; lint, typecheck clean; 12/12 Playwright pass.
- **Unfinished:** Hosted Supabase project not created (owner). Not committed. A stray `next dev` (PID 23460, port 3001) from an earlier session is still running.

## 2026-11-29 | claude-session-015
- **What changed:** Admin dashboard (D045). Database: one migration (menu, admins, orders, functions, RLS, photo bucket) and `seed.sql` generated from the printed menu by `scripts/menu-seed-sql.mjs`; setup guide `supabase/README.md`. Admin: login, Orders (to do / finished, status steps, cancel, call, WhatsApp, auto refresh), Menu (add, edit, delete, prices, photo upload, out of stock switch, search, add category), Monthly report (sales, orders, average, cancelled, per-day bars, best sellers). Checkout now saves the order before opening WhatsApp and puts the order number in the message. Site menu reads category photos from the database too. Without Supabase keys, admin pages show "Almost ready" and the site works as before.
- **Files touched:** `supabase/{migrations/20261129000000_admin_dashboard.sql,seed.sql,README.md}`, `scripts/menu-seed-sql.mjs`, `proxy.ts`, `lib/supabase/admin.ts`, `lib/orders.ts`, `lib/menu.ts`, `lib/cart.ts`, `app/(admin)/admin/{layout,page,actions}.tsx|ts`, `app/(admin)/admin/{login,menu,report}/page.tsx`, `app/(site)/checkout/actions.ts`, `components/admin/*`, `components/site/cart/Checkout.tsx`, `tests/{smoke.spec.ts,mock-supabase.mjs}`; brain `04`, `05`, `06`, `10`, `11`, `12`, `13`.
- **Why:** Owner asked for a simple dashboard to manage orders, menu and photos, stock, and a monthly sales report.
- **Verified:** typecheck, lint, prettier clean; 12/12 Playwright pass (admin redirects to login; checkout message includes "New order #1001" from the mock). Browser pane at 375 wide: login page and "Almost ready" screen with the three tabs.
- **Unfinished:** Nothing has run against a real Supabase (K036): SQL, login, orders list, menu editing, photo upload and report are untested. No spam protection on orders (K037). Not committed.

## 2026-11-29 | claude-session-014j
- **What changed:** Brain Masala now shows `brain-masala.webp` (Pexels 32825911, a minced masala with green chillies in a karahi bowl), a look-alike chosen by the owner instead of the watermarked Food Fusion photo.
- **Files touched:** `lib/menu-static.ts`, `public/images/menu/items/brain-masala.webp`; brain `06`, `10`, `11`, `13`, `14`.
- **Why:** Owner chose "Use a stock look-alike".
- **Verified:** dev server: the Brain Masala photo loads (HTTP 200). Typecheck and prettier clean. Playwright not rerun (mapping-only change).
- **Unfinished:** Disposable Glass is the only item without a photo. Not committed.

## 2026-11-29 | claude-session-014i
- **What changed:** 1 L / 1.5 L Cold Drink use `cold-drink.webp` (Pexels 8879617, iced cola glass) and 345 ml Drink uses `drink-can.webp` (Pexels 6920721, red can with no brand logo). The Brain Masala photo the owner sent was not added: it is watermarked "Copyright FoodFusion.com".
- **Files touched:** `lib/menu-static.ts`, `public/images/menu/items/{cold-drink,drink-can}.webp`; brain `10`, `11`, `13`, `14`.
- **Why:** Owner asked for cold drink photos and a Brain Masala photo.
- **Verified:** dev server: all five beverage photos with a file load (HTTP 200). Typecheck and prettier clean. Playwright not rerun (mapping-only change).
- **Unfinished:** Brain Masala still has no photo, waiting on the owner's own photo or Food Fusion's permission. Not committed.

## 2026-11-29 | claude-session-014h
- **What changed:** Every menu item except five now shows a photo (D044): 33 Pexels stock photos, cropped to 800x600 and saved as WebP (1.5 MB total) in `public/images/menu/items/`, assigned per item by name rules (`itemPhoto` in `lib/menu-static.ts`). Deleted the temporary `public/_photo-sheet.html`.
- **Files touched:** `lib/menu-static.ts`, `public/images/menu/items/*.webp` (33 new); brain `06`, `10`, `11`, `13`, `14`.
- **Why:** Owner asked for a picture on every item, with no credits, for promotion.
- **Verified:** a script printed all 71 item-to-photo matches (all correct, every file exists); browser pane on the dev server: menu photos load, none broken, no horizontal overflow. Lint, typecheck, prettier clean; 12/12 Playwright pass.
- **Unfinished:** No photo for Brain Masala, cold drinks, 345 ml drink, disposable glass. Photos are stock look-alikes, not the restaurant's food. Not committed.

## 2026-11-29 | claude-session-014g
- **What changed:** New `/checkout` page (D043) with a details form and an order summary, styled after yoursbakerycafe.com/guestcheckout. Added optional Alternate mobile (validated if filled) and Nearest landmark; Notes became Delivery instructions; the WhatsApp message includes them only when filled. Cart drawer lost its form and "Order sent" steps; its Checkout button links to the page. Cart bar hidden on /checkout; navbar cart button scrolls to the order card there; navbar links now `/#...` via next/link. After sending, the page scrolls to the top to show the confirmation.
- **Files touched:** `app/(site)/checkout/page.tsx` (new), `components/site/cart/Checkout.tsx` (new), `components/site/cart/{CartSheet,CartBar}.tsx`, `components/site/Navbar.tsx`, `lib/cart.ts`, `tests/smoke.spec.ts`; brain `04`, `06`, `10`, `11`, `15`.
- **Why:** Owner asked for a separate checkout like the reference site.
- **Verified:** browser pane 1366x768 and 390x844: drawer Checkout opens /checkout with the drawer closed and page unlocked; empty submit shows three errors and focuses Full name; a bad alternate number is rejected; a valid submit (window.open stubbed, nothing sent) builds the message to 923032866112 with the landmark line and no alternate line; confirmation shows; labels read cleanly to screen readers; no horizontal overflow. Lint, typecheck, prettier clean; 12/12 Playwright pass (checkout test rewritten for the page).
- **Committed:** all session 014 work (014 to 014g) in `4f63f24` on `main`, not pushed.
- **Unfinished:** On phones the order total sits below the form, so customers scroll to see it. New checkout copy is [ASSUMED] (15). Orders still not stored (K031).

## 2026-11-29 | claude-session-014f
- **What changed:** Signature Dishes is now one row of four cards on every screen (D042); the pinned desktop scroll journey and its GSAP ScrollTrigger code are deleted, and the component is a server component. Each card links to its menu category and shows "See on menu"; hover lifts the border and gently zooms the photo (off under reduced motion). `JOURNEY_STOPS` gained a `menu` slug per dish.
- **Files touched:** `components/site/journey/Journey.tsx` (rewritten), `lib/journey.ts`, `tests/smoke.spec.ts` (journey tests now check four cards and their menu links); brain `06`, `08`, `10`, `11`.
- **Why:** Owner felt the desktop section needed too much scrolling.
- **Verified:** browser pane at 1366x768: section 598 px tall (was 400vh), 4 cards, all four links resolve; clicking Kunafa lands on Desserts with the Desserts chip active; 390 wide: swipe row, no horizontal overflow. Lint, typecheck, prettier clean; 12/12 Playwright pass.
- **Unfinished:** `scripts/measure-site.mjs` still has a journey FPS step; it now skips itself (no pinned section). 16-TESTING journey FPS row is obsolete.

## 2026-11-29 | claude-session-014e
- **What changed:** On phones the whole biryani plate now shows on the first screen (D041): the hero logo is hidden below 768 px (the navbar has it) and the plate is capped by screen height.
- **Files touched:** `components/site/hero/{Hero,HeroStage}.tsx`; brain `10`, `11`.
- **Why:** Owner asked for the full plate on phones too.
- **Verified:** browser pane, plate bottom inside the screen at 320x568 (136 px plate), 360x640 (272), 375x667 (299), 390x844 (358), 412x915 (380); desktop unchanged at 1366x657 (logo shown); no horizontal overflow; lint, typecheck, prettier clean; 12/12 Playwright pass.
- **Unfinished:** Once something is in the cart, the sticky "View cart" bar covers the bottom of the plate on phones. Not checked on a real phone.

## 2026-11-29 | claude-session-014d
- **What changed:** Headings switched back to Playfair Display; Karla stays for body (D040). Hero biryani plate is now at most `100dvh - 7rem` wide (navbar plus padding), and hero vertical padding went from 48 px to 24 px, so the full plate shows on the first screen.
- **Files touched:** `app/layout.tsx`, `app/globals.css`, `components/site/hero/{Hero,HeroStage}.tsx`; brain `07`, `10`, `11`, `14`.
- **Why:** Owner screenshot: small-caps headings looked robotic, and the plate was cut off below the navbar.
- **Verified:** browser pane, plate fully inside the viewport at 1778x888 (208 to 744), 1366x657 (93 to 629), 1185x592 (88 to 568), 1024x768; lint, typecheck, prettier clean; 12/12 Playwright pass.
- **Unfinished:** On phones the plate sits below the buttons (stacked layout), so it needs a short scroll; not changed. A stray `next dev` (PID 23460, port 3001) kept running after the preview was stopped.

## 2026-11-29 | claude-session-014c
- **What changed:** Fonts switched to Playfair Display SC (headings) and Karla (body) (D039). CSS variables renamed `--font-playfair` to `--font-playfair-sc` and `--font-inter` to `--font-karla`.
- **Files touched:** `app/layout.tsx`, `app/globals.css`; brain `07`, `10`, `11`, `14`.
- **Why:** Owner picked the ui-ux-pro-max font pairing after a browser preview.
- **Verified:** browser pane: both fonts load (Karla 200 to 800, Playfair Display SC 700), no horizontal overflow at desktop or 375 wide; lint, typecheck, prettier clean; 12/12 Playwright pass.
- **Unfinished:** Long dish names now wrap to two lines more often on phones. `npm run test:e2e` runs `next build`, which stops a running dev server (it shares `.next`); restart the dev server after tests.

## 2026-11-29 | claude-session-014b
- **What changed:** Installed the `ui-ux-pro-max` skill (github.com/nextlevelbuilder/ui-ux-pro-max-skill, commit 75992e4) into the user's personal skills folder (`~/.claude/skills/ui-ux-pro-max`, not in this repo). Scripts reviewed first: Python standard library only, local CSV search, no network. Ran its pre-delivery checklist against the site and fixed: buttons now show the pointer cursor (Tailwind v4 resets it), footer contact links and the navbar logo link are now 44 px tap targets, journey progress dots are visible on the light page. Fixed the token test, which still expected the dark background.
- **Files touched:** `app/globals.css`, `components/site/{Navbar,Footer}.tsx`, `components/site/journey/Journey.tsx`, `tests/smoke.spec.ts`; brain `07`, `11`.
- **Why:** Owner asked to add the skill and use it on the website.
- **Verified:** in-page audit at 1024: 0 buttons without pointer, 0 links or buttons under 44 px, no text contrast failures (one false positive on a screen-reader-only label), no images without alt, no emoji; no horizontal overflow at 375, 768, 1024, 1440. Lint, typecheck, prettier clean; 12/12 Playwright pass on a fresh build. Correction to session 014: its "12/12 pass" ran against an older build (the token test could not have passed), so that run did not cover the light theme.
- **Not applied (needs owner OK, rule 8):** the skill's design-system output suggested red #DC2626 as primary, a pink-tinted background and Playfair Display SC + Karla fonts. These change the approved direction, so they were not applied.
- **Unfinished:** Categories with no photo show an empty arch frame, more noticeable on the light page (K029).

## 2026-11-29 | claude-session-014
- **What changed:** Site switched from dark to a light cream theme (D038), inspired by yoursbakerycafe.com. Navbar is always solid dark (scroll listener removed, now a server component) and the footer is dark, both through a `.theme-dark` token scope. Cart backdrop uses the new `color-scrim` token.
- **Files touched:** `app/globals.css`, `components/site/{Navbar,Footer}.tsx`, `components/site/cart/CartSheet.tsx`; brain `07`, `10`, `11`, `12`.
- **Why:** Owner said the site felt too dark and nothing was visible; approved a browser preview of the light look.
- **Verified:** lint, typecheck, prettier clean; 12/12 Playwright pass; browser pane at desktop and 375 wide: hero, signature dishes, menu, cart sheet, footer all readable; no console errors.
- **Unfinished:** Not checked on a real phone. Admin pages not reviewed in the light theme. `npm run test:e2e` left `.next` built with the mock (K021); rebuild before deploying locally. The token name `cream` now means "primary text" (dark brown on the page).

## 2026-11-29 | claude-session-013
- **What changed:** Created the git repository (branch `main`) and the first commit `f21ccfa` with all project files (96 files). `.gitignore` keeps out `node_modules`, `.next`, `.env*` (except `.env.example`), test output and `.vercel`.
- **Files touched:** `.git/` (new); brain `11`, `12`.
- **Why:** Owner asked to set up git before deploying to Vercel.
- **Verified:** staged list reviewed (no env files with values, no build output, no node_modules); scan for key-like strings found nothing; `git status` clean after commit.
- **Then:** Added remote `origin` = https://github.com/devd-328/AlLateefShinwari (public). It already had one commit (a README with only the title), so it was merged in with our README kept (merge `2812814`), then `main` pushed normally (no force push). GitHub `main` = `2812814`.
- **Unfinished:** Vercel project not created. README still describes a "3D animated" site (3D removed in D033).

## 2026-11-29 | claude-session-012
- **What changed:** Pre-deploy cleanup: deleted `.next`, `test-results`, `tsconfig.tsbuildinfo`, `node_modules/.cache` and verified the npm cache. Added `app/icon.jpg` (copy of the logo) so the site has a browser tab icon. Added a `prod` entry to `.claude/launch.json` (`npm run start`). Final clean production build left in `.next` (not the test build, K021).
- **Files touched:** `app/icon.jpg` (new), `.claude/launch.json`; brain `11`, `12`, `13`, `14`.
- **Why:** Owner asked to clear caches, fix issues and prepare for Vercel.
- **Verified:** clean `npm run build` with no Supabase env vars (no warnings; `/` prerendered static, revalidate 1m); lint, typecheck, prettier clean; 12/12 Playwright pass; `next start` checked in the browser pane: 71 cards in 14 categories, no broken images, `/icon.jpg` 200, `/admin` 200 (noindex placeholder), clean server log. `npm audit`: same 4 moderate (K006, shadcn CLI only).
- **Unfinished:** Not a git repo yet, so nothing is deployed. Unused packages remain (framer-motion, @tanstack/react-table, react-hook-form, @hookform/resolvers, zod); removing them needs owner OK (rule 9). No social share image or `metadataBase`.

## 2026-11-29 | claude-session-011c
- **What changed:** New standing rule (owner): any open modal or toggle locks the page behind it. `app/globals.css` now locks on any open `<dialog>` or any element with `data-scroll-lock`; Lenis runs with `autoToggle: true` so smooth scrolling pauses too. Rule added to 07 hard rules.
- **Files touched:** `app/globals.css`, `components/site/SmoothScroll.tsx`, `tests/smoke.spec.ts` (wheel scroll behind the open cart must not move the page); brain `07`, `11`.
- **Why:** Owner instruction "if any modal or toggle is open then lock the bg".
- **Verified:** browser pane, cart open: mouse wheel over the backdrop and the sheet left the page in place at desktop (Lenis on) and 375 wide; page scrolls again after closing. Playwright suite run below.
- **Unfinished:** Not checked with real touch on iOS Safari.

## 2026-11-29 | claude-session-011b
- **What changed:** On phones (and with reduced motion) the signature dishes are now one swipeable row of compact cards (photo, name, line) under a "Signature Dishes" heading, instead of four stacked full-width photos with a left-aligned ornament under centered text. Tablet shows 2 columns, wide screens 4. Desktop with motion keeps the pinned cross-fade. Removed the unused scroll reveal in the journey.
- **Files touched:** `components/site/journey/Journey.tsx`; brain `10`, `11`, `15`.
- **Why:** Owner sent a phone screenshot: the section took about four screens and looked unstructured.
- **Verified:** lint and typecheck clean; 12/12 Playwright tests pass; browser pane at 375 wide: section height 593 px (about one screen), no horizontal overflow, cards snap to center.
- **Unfinished:** Not checked on a real phone. Heading "Signature Dishes" is [ASSUMED] copy.

## 2026-11-29 | claude-session-011
- **What changed:** Cart and cash on delivery checkout (D034): Add / quantity stepper on every price, navbar cart button with count, sticky "View cart" bar, bottom sheet (drawer on desktop) with items, "Complete your meal" suggestions (D035), total, then a form for name, mobile, address and notes, and "Place order on WhatsApp" that opens WhatsApp to the restaurant with the full order and clears the cart. Hero buttons are now "Order Now" and "Call 0303 2866112". Mobile fixes (D036): removed permanent GPU layers, scroll reveal and parallax loop on touch, throttled scroll spy, memoized cards; navbar no longer overflows at 320 px; empty tag rows no longer add space on cards.
- **Files touched:** `lib/cart.ts` (new), `components/site/cart/{AddToCart,CartSheet,CartBar}.tsx` (new), `components/site/menu/{MenuCard,MenuSection,MenuTabs}.tsx`, `components/site/{Navbar,Footer,Depth}.tsx`, `components/site/hero/{Hero.tsx,HeroBackdrop.tsx,hero-input.ts}`, `app/(site)/layout.tsx`, `app/globals.css` (scroll lock), `lib/site.ts` (one `whatsappUrl` helper replaces the two prefilled ones), `tests/{smoke.spec.ts,mock-supabase.mjs}`; brain `06`, `10`, `11`, `12`, `13`, `15`, `16`.
- **Why:** Owner asked for a cart before WhatsApp, COD with customer details sent to the owner, suggestions in the cart, and a fix for laggy, messy mobile layout.
- **Verified:** lint and typecheck clean; 12/12 Playwright tests pass (2 new); manual run in the browser pane at 375, 320 and desktop widths (order message text checked with a stubbed `window.open`); `measure-site.mjs` run (16).
- **Unfinished:** Orders are not stored and need the customer to tap Send (K031); delivery charges unknown (K032); mobile LCP still 3.1 s (K017); no real-phone test; Mobbin references unavailable (K030); checkout copy [ASSUMED].

## 2026-11-29 | claude-session-010
- **What changed:** Deleted all 3D code (D033): the site Canvas and scenes, steam, hero loader, slot store, `useThreeMode`, `readToken`, the four placeholder GLBs, the menu card "Show 3D model" toggle, and the packages three, @react-three/fiber, @react-three/drei, @types/three. The journey now chooses pinned or stacked from screen size and reduced motion. Fixed `measure-site.mjs` and `screenshot-site.mjs`, which waited for the 3D hero and hung. Added `.claude/launch.json` (dev server on port 3000).
- **Files touched:** deleted `components/three/*`, `components/site/hero/HeroLoader.tsx`, `lib/{three-mode,three-slots,tokens}.ts`, `public/models/*.glb`, `scripts/{capture-posters,make-placeholder-models}.mjs`; edited `app/(site)/layout.tsx`, `components/site/journey/Journey.tsx` (`data-journey-mode` value "3d" is now "pinned"), `components/site/menu/MenuCard.tsx`, `components/site/hero/{Hero.tsx,hero-input.ts}` (comments), `lib/journey.ts`, `tests/{smoke.spec.ts,mock-supabase.mjs}`, `scripts/{measure-site,screenshot-site}.mjs`, `package.json`, `package-lock.json`; brain `03`, `04`, `06`, `08`, `10`, `11`, `12`, `13`, `14`.
- **Why:** Owner asked to remove the unused 3D code and run the site locally.
- **Verified:** lint and typecheck clean; 10/10 Playwright tests pass (3 tests covering only 3D were removed); site checked at http://localhost:3000: no canvas, pinned journey, 71 menu cards, no console errors.
- **Unfinished:** `measure-site.mjs` and `screenshot-site.mjs` were edited but not run. Mobile LCP (K017) not re-measured. `model_url` remains in the proposed schema and types, unused by the UI.

## 2026-11-24 | claude-session-009
- **What changed:** Fixed K026: a 3D scene that fails (for example a model URL that will not load) is now caught by `SceneBoundary` in `components/three/SiteCanvas.tsx`; the card keeps its photo and the page stays up. Replaced the four "[TBD]" journey lines with copy built from menu items (K019).
- **Files touched:** `components/three/SiteCanvas.tsx`, `lib/journey.ts`, `tests/smoke.spec.ts` (new test: blocked .glb does not crash the page; journey test now asserts no "[TBD]"); brain `06`, `10`, `11`, `12`, `13`, `15`.
- **Why:** Owner asked to fix the bug and remove TBD.
- **Verified:** lint, typecheck and prettier clean; 14/14 Playwright tests pass; production build OK with the static menu.
- **Unfinished:** The failed model still logs one "Could not load" line in the browser console (harmless). Journey copy is [ASSUMED] pending owner approval.

## 2026-11-23 | claude-session-008
- **What changed:** Removed the footer photo credits and swapped the tikka, naan and kunafa journey photos for CC0 ones so no credit is needed (D027). Added the owner's full printed menu (14 categories, 71 items) as a static fallback (D028) with category photos cropped from the menu sheets. Added a fixed navbar and an app-style menu with sticky category chips, scroll spy and a WhatsApp "Order" link per item (D029). Added CSS depth and desi styling: pointer tilt on hero plate, journey photo, category photos and cards; scroll reveal; Mughal arch frames; gold ornament dividers (D030).
- **Files touched:** `components/site/{Navbar,Depth}.tsx` (new), `components/site/menu/{MenuTabs,MenuCard,MenuSection}.tsx`, `components/site/hero/{Hero,HeroStage}.tsx`, `components/site/journey/Journey.tsx`, `components/site/Footer.tsx`, `app/(site)/layout.tsx`, `lib/menu-static.ts` (new), `lib/{menu,menu-types,site}.ts`, `tests/smoke.spec.ts`, `public/images/journey-{tikka,naan,kunafa}.jpg` (replaced), `public/images/menu/*.jpg` (new); brain `06`, `10`, `11`, `12`, `13`, `14`, `15`.
- **Why:** Owner asked to remove the credits, add the menu, add a navbar, KFC-app-like scrolling, and a 3D look with desi vibes.
- **Verified:** lint and typecheck clean; 13/13 Playwright tests pass (new navbar and order-link test; menu test now checks chips); screenshots reviewed at 1440 and 390 wide (hero, solid navbar, journey arch, menu chips, BBQ jump, mobile menu).
- **Unfinished:** K026 (3D load failure crashes page), K027, K028, K029; journey copy still [TBD]; design direction D030 awaits owner review.

## 2026-11-23 | claude-session-007
- **What changed:** Hero now shows the owner's biryani photo (cut from the supplied PSD, slow 90 s turn, off under reduced motion) instead of the 3D karahi. Scroll journey now shows real dish photos (desktop: cross-fade in the sticky stage; mobile/reduced motion: stacked), from CC0 / CC BY / CC BY-SA sources, with photo credits in the footer. Tests updated for the photo hero.
- **Files touched:** `components/site/hero/HeroStage.tsx` (rewritten), `components/site/journey/Journey.tsx`, `components/site/Footer.tsx`, `lib/journey.ts` (photo paths), `tests/smoke.spec.ts`, `public/images/hero-biryani.webp` (new), `public/images/journey-*.jpg` (new), `public/images/hero-poster.png` and `journey-*.png` (deleted); brain `06`, `10`, `11`, `12`, `13`, `14`.
- **Why:** Owner asked to use the biryani image as the homepage and to replace placeholders with real images.
- **Verified:** lint and typecheck clean; 12/12 Playwright tests pass; desktop (1440) hero and journey and mobile (390) hero screenshots reviewed.
- **Decisions:** D025, D026.
- **Unfinished:** Dead 3D code and broken capture/measure scripts (K023), canvas still loads (K024), biryani license (K025), journey copy still [TBD] (K019). Google Images was not used for licensing reasons (D026); Wikimedia Commons downloads were rate limited, so Flickr/WordPress sources were used.

## 2026-11-20 | claude-session-006
- **What changed:** Moved 3D to one fixed, click-through site Canvas with a drei View per DOM slot (resolves K011). Built the scroll journey (Lenis + GSAP ScrollTrigger, sticky stage, 4 stops, [TBD] copy, stacked static fallback), the menu section (Supabase read in `"use cache"`, category tabs, cards with variants, Rs prices, veg, spice and unavailable tags), menu card 3D on hover or toggle, and the footer (confirmed address and contact, Maps search link, no hours). Added tikka, naan and kunafa placeholder models and journey static images. Added a mock Supabase for tests and 5 new tests (12 total). Fixed two bugs found during testing: the canvas overlay blocked all clicks, and a mouse click on the 3D toggle undid the hover.
- **Files touched:** `app/(site)/layout.tsx`, `app/(site)/page.tsx`, `app/globals.css` (Lenis CSS), `next.config.ts` (remote images), `components/three/{SiteCanvas,SiteCanvasMount,scenes}.tsx` (new), `components/three/HeroCanvas.tsx` (deleted), `components/site/hero/{Hero,HeroStage}.tsx`, `components/site/{SmoothScroll,Footer}.tsx`, `components/site/journey/Journey.tsx`, `components/site/menu/{MenuSection,MenuTabs,MenuCard}.tsx`, `components/ui/tabs.tsx` (shadcn add, restyled), `lib/{three-mode,three-slots,journey,gsap,menu,menu-types}.ts` (new), `lib/site.ts`, `public/models/{tikka,naan,kunafa}-placeholder.glb`, `public/images/journey-*.png`, `public/images/hero-poster.png` (re-captured), `scripts/make-placeholder-models.mjs` (renamed from make-placeholder-karahi.mjs), `scripts/capture-posters.mjs` (replaces capture-hero-poster.mjs), `scripts/measure-site.mjs` (renamed from measure-hero.mjs), `scripts/screenshot-site.mjs` (new), `tests/{smoke.spec.ts,mock-supabase.mjs,wait-for.mjs}`, `playwright.config.ts`; brain `04`, `05`, `06`, `08`, `10`, `11`, `12`, `13`, `14`, `15`, `16`.
- **Why:** Owner asked for the scroll journey, menu, menu card 3D and footer.
- **Verified:** lint, typecheck, format clean; 12/12 Playwright tests pass; screenshots reviewed (hero, 4 journey stops, menu, card hover, footer, mobile); measured (16): one canvas, CLS 0, desktop 58 to 60 fps in hero, journey scroll and card model, desktop LCP under 0.5 s.
- **Failed budget:** emulated mobile LCP 3.3 to 4.1 s vs 2.5 s (K017), investigated with a trace, not fixed.
- **Decisions:** D019 to D024.
- **Unfinished:** No database (K018), journey copy [TBD] (K019), real models (K014), mobile LCP (K017), Supabase photos untested (K020), INP not measured.

## 2026-11-20 | claude-session-005
- **What changed:** Built the hero section (08 S1): lazy R3F Canvas with a branded `useProgress` loader, placeholder karahi GLB, soft sprite steam (normal blending, no bloom), camera drift tied to pointer (desktop) and device tilt (mobile), flat SVG mountain parallax, logo, name, tagline, "View Menu" and "Order on WhatsApp" (wa.me + prefilled message). Mobile: DPR max 1.5, no antialias, 5 sprites. No WebGL or reduced motion: static poster. Rendering pauses off screen. Added placeholder and poster generator scripts and a measurement script. 4 new Playwright tests.
- **Files touched:** `app/(site)/page.tsx`, `components/site/hero/*` (new), `components/three/HeroCanvas.tsx`, `components/three/Steam.tsx` (new), `lib/site.ts`, `lib/tokens.ts`, `lib/use-media-query.ts` (new), `public/images/allateefshinwari.jpg`, `public/images/hero-poster.png`, `public/models/karahi-placeholder.glb` (new), `scripts/*.mjs` (new), `tests/smoke.spec.ts`; brain `04`, `06`, `08`, `10`, `11`, `12`, `13`, `14`, `15`, `16`.
- **Why:** Owner asked for the hero section.
- **Verified:** lint, typecheck, format clean; production build OK; 7/7 Playwright tests pass; desktop and mobile screenshots reviewed; performance measured (16): LCP 0.22 s desktop / 1.96 s throttled mobile, CLS 0, desktop 52 to 60 fps on Intel UHD 620, one canvas, 3D lazy, GLB 220 KB, initial JS 144 KB gzip, lazy 3D JS 260 KB gzip.
- **Decisions:** D015 to D018.
- **Unfinished:** Real karahi model (K014), slow mobile time-to-3D (K010), iOS tilt (K012), /menu page (K013), INP not measured, scroll-linked mountain parallax waits for S2.

## 2026-11-20 | claude-session-004
- **What changed:** Designed the Supabase schema in 05 (categories, menu_items, menu_item_variants, specials, reservations, site_settings, gallery_images, profiles, audit_log), RLS matrix, helper functions, storage buckets, auth model, CSV seed behavior, migration plan, 10 open questions. Added CSV template (header only). Logged D014.
- **Files touched:** `brain/05-DATABASE.md` (rewritten), `brain/04-ARCHITECTURE.md`, `brain/10-DECISIONS.md`, `brain/12-ROADMAP.md`, `brain/13-KNOWN-ISSUES.md`, `brain/11-CHANGELOG.md`, `supabase/seed/menu.template.csv` (new).
- **Why:** Owner asked for the schema to be documented and approved before any SQL.
- **Verified:** Doc review only; nothing executable added. No em dashes.
- **Unfinished:** Waiting for owner approval and answers to 05 Q1 to Q10. No migrations, seed script or generated types yet (by instruction).

## 2026-11-20 | claude-session-003
- **What changed:** Scaffolded Next.js 16.4.6 (App Router, TS) with create-next-app defaults, Tailwind 4 tokens from 07, shadcn init (base-nova), fonts (Inter, Playfair Display), `(site)` and `(admin)/admin` route groups with placeholder pages, Supabase browser/server clients, `.env.example`, ESLint (+prettier, raw color ban), Prettier (+tailwind plugin), Playwright smoke tests. All versions pinned exactly. Logged D008 to D013, K006 to K009.
- **Files touched:** `app/**`, `lib/**`, `components.json`, `components/ui/` (empty), `tests/smoke.spec.ts`, `package.json`, `package-lock.json`, `eslint.config.mjs`, `.prettierrc.json`, `.prettierignore`, `playwright.config.ts`, `next.config.ts`, `tsconfig.json`, `next-env.d.ts`, `.gitignore`, `.env.example`, `.nvmrc`, `README.md`, brain `03`, `04`, `06`, `07`, `10`, `11`, `12`, `13`, `14`.
- **Why:** Owner asked for the project scaffold.
- **Verified:** `npm run lint` clean; `npm run typecheck` clean; `npm run format:check` clean; lint rule probe flags `bg-[#fff]` and `rgb(...)`; `npm run test:e2e` builds and passes 3/3 (home heading + tagline, /admin noindex, body bg = #121110). Built CSS checked: `.text-gold`, `.bg-surface`, `.font-display`, `.text-hero` emit token values.
- **Removed:** default `app/page.tsx` (replaced by `app/(site)/page.tsx`); shadcn's generated `components/ui/button.tsx` (default styling did not match 07; rebuild when needed); clsx, tailwind-merge.
- **Unfinished:** No scenes, no admin screens, no auth/session proxy, Lenis/GSAP not wired, no shadcn components restyled to 07. Not a git repo yet.

## 2026-11-19 | claude-session-002
- **What changed:** Added owner-confirmed facts (display name, tagline, phone/WhatsApp, email, Facebook/Messenger, address, menu categories, logo palette). Proposed a full dark design system with tokens. Wrote scene specs S1 to S4. Logged D005 (karahi hero), D006 (design system proposal), D007 (display name). Resolved K003, added K004 and K005.
- **Files touched:** `01-PROJECT-OVERVIEW.md`, `15-CONTENT.md`, `07-DESIGN-SYSTEM.md`, `08-3D-ANIMATION-SPEC.md`, `10-DECISIONS.md`, `06-FEATURES.md`, `12-ROADMAP.md`, `13-KNOWN-ISSUES.md`, `14-ASSETS.md`, `11-CHANGELOG.md`
- **Why:** Owner supplied confirmed facts and asked for design and 3D direction.
- **Unfinished:** Design system and scene specs await approval. Hours, delivery, photos, Instagram, Maps link, language, menu items and prices still [TBD]. No application code written (by instruction).

## 2026-11-19 | claude-session-001
- **What changed:** Created the project brain (00 to 16), root CLAUDE.md, .cursorrules, README.md.
- **Files touched:** `/brain/*`, `CLAUDE.md`, `.cursorrules`, `README.md`
- **Why:** Establish a single source of truth before writing application code.
- **Notes:** Found existing logo `images/allateefshinwari.jpg` (960x960, 101,701 bytes). Sampled candidate colors from it into 07-DESIGN-SYSTEM.md as [ASSUMED].
- **Unfinished:** Stack approval, design direction, all [TBD] content. No application code written (by instruction).
