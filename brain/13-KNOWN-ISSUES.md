---
file: 13-KNOWN-ISSUES.md
last_updated: 2026-12-24
updated_by: claude-session-032
status: DRAFT
---

# Known Issues

| # | Type | Issue | Status |
|---|---|---|---|
| K001 | Limitation | Logo exists only as a 960x960 JPG with black background (no transparency, no vector). Unsuitable for crisp scaling or non-black backgrounds. | OPEN |
| K002 | Conflict | Logo uses metallic shine and flame styling; rule 12 forbids glow/neon on the site. Need owner guidance on how far to echo the logo. | OPEN |
| K003 | Ambiguity | Logo wordmark reads "AlLateefShinwari"; identifier is "ALLateefShinwari". Display name confirmed as "Al Lateef Shinwari" (D007). | RESOLVED |
| K004 | Ambiguity | Karahi and handi have two price columns; assumed half and full, unconfirmed. Schema handles it with free-text variant labels (05), so the answer no longer blocks the database. | OPEN |
| K005 | Limitation | GLB compression toolchain is not yet an approved dependency. Fonts are installed but the design system is still [ASSUMED]. | OPEN |
| K006 | Security | `npm audit`: 4 moderate vulns via shadcn CLI -> ts-morph -> minimatch. CLI tooling only, not shipped to the browser. `npm audit fix --force` would change shadcn major; not applied. | RESOLVED (session 024: shadcn removed, D062) |
| K007 | Limitation | `/admin` had no auth guard (F07). | RESOLVED (session 015: `requireStaff`, D045) |
| K008 | Ambiguity | `<html lang="en">` until site language is decided. | OPEN |
| K009 | Tech debt | `LayoutProps` type is generated; run `npm run typecheck` (does `next typegen`) not bare `tsc`. | OPEN |
| K010 | Performance | On throttled mobile (slow 4G + 4x CPU) the 3D karahi appears after about 15.5 s (260 KB gzip of three/R3F/drei plus a 220 KB GLB). Text and buttons paint by 2 s and the loader shows meanwhile. Options: smaller drei imports, Draco/Meshopt GLB, or showing the poster under the loader. | RESOLVED (session 010: 3D removed, D033) |
| K011 | Tech debt | The single Canvas lives in the hero. S2/S3 must reuse it (site-level Canvas + drei `View`), not add a second one. | RESOLVED (session 006, D019) |
| K012 | Limitation | Device tilt works on Android only. iOS needs `DeviceOrientationEvent.requestPermission()` from a tap (`shortcut:` comment in `components/site/hero/hero-input.ts`). | RESOLVED (session 011: device tilt removed, D036) |
| K013 | Limitation | "View Menu" links to `/menu`, which does not exist yet (404). | RESOLVED (session 006: links to the `#menu` section) |
| K014 | Placeholder | All four dish GLBs are placeholders. Hero and journey now use real photos (D025), so the GLBs are unused for now. | RESOLVED (session 010: GLBs deleted, D033) |
| K015 | Tech debt | R3F 9.8.2 triggers a three.js console warning "THREE.Clock: This module has been deprecated" from inside the library. Harmless. | RESOLVED (session 010: R3F removed) |
| K016 | Ambiguity | WhatsApp prefilled message wording is [ASSUMED] (15-CONTENT). | OPEN |
| K017 | Performance | Emulated mobile (slow 4G + 4x CPU) LCP is 3.3 to 4.1 s, over the 2.5 s budget. The LCP is the hero h1; first paint waits on a ~2.9 s first layout spent on text shaping (trace in 16). Not JS, not web fonts. Verify on a real phone / Lighthouse before optimizing. | OPEN |
| K018 | Blocked | The menu reads Supabase, but no database exists (05 awaiting approval, Q1 to Q10). | RESOLVED (session 022: hosted database live) |
| K019 | Placeholder | Journey one-line copy is [TBD] and shows as "[TBD]" on the live site (15-CONTENT). | RESOLVED (session 009: [ASSUMED] copy from menu items, 15-CONTENT) |
| K020 | Limitation | Menu photos from Supabase Storage are untested: `next.config.ts` allows only `<NEXT_PUBLIC_SUPABASE_URL>/storage/v1/object/public/images/**`, and the test mock has no photos. | OPEN |
| K021 | Tech debt | `npm run test:e2e` leaves `.next` built against the mock Supabase. Run `npm run build` with real env vars before deploying (Vercel builds fresh, so production is unaffected). | OPEN |
| K022 | Limitation | A mouse-hovered menu card keeps its model if the page scrolls away under a still mouse (pointerleave fires on the next mouse move). Harmless. | RESOLVED (session 010: card 3D removed) |
| K023 | Tech debt | Unused since D025: `HeroScene`, `JourneyScene` (components/three/scenes.tsx), `Steam.tsx`, `hero-input.ts`, `HeroLoader.tsx`, `HeroBackdrop` stays in use. `scripts/capture-posters.mjs`, `screenshot-site.mjs` and `measure-site.mjs` still wait for 3D hero/journey and will hang. Delete or restore once the owner decides on 3D. | RESOLVED (session 010: dead code deleted, scripts fixed, D033) |
| K024 | Performance | In 3D mode the site Canvas (about 260 KB gzip of three/R3F/drei) still loads even with no menu card models. Mount it only when a card slot registers. | RESOLVED (session 010: Canvas removed) |
| K025 | Ambiguity | License of the owner's biryani PSD is unknown (14-ASSETS). | OPEN |
| K026 | Bug (pre-existing) | A menu card 3D model that fails to load (bad model_url) crashes the whole page to an error screen: there is no error boundary around the R3F scenes. Only reachable with Supabase items that have model_url. | RESOLVED (session 009: SceneBoundary in components/three/SiteCanvas.tsx; the card keeps its photo; a loader log line remains) |
| K027 | Limitation | Opening a direct `#cat-...` link highlights the right chip only after the first scroll event (the spy runs on scroll). | OPEN |
| K028 | Tech debt | `next start` keeps old optimized images in `.next/cache/images` after a file under `public/` is replaced with the same name. Delete that folder (done once in session 008) or rename files when swapping photos. | OPEN |
| K029 | Limitation | Dish photos are AI pictures (D063), not the restaurant's own dishes; a line under the menu says so. Guessed details for the owner to check: fries beside broast and club/crispy sandwiches, clay pot for handi, two rolls per plate. Shapater Platter keeps a stock photo because its contents are [TBD]. Drinks show plain bottles without a brand; 345 ml is shown as a small bottle. | OPEN |
| K058 | Bug | Tapping a category chip far down the menu leaves the cards blank for about 3 to 5 seconds (also on the live site). `MenuTabs` reveals cards in one ScrollTrigger batch with a 0.06 s stagger, so the dozens of cards that were jumped over play first. | RESOLVED (session 025e: cards already above the screen no longer delay the ones in view) |
| K059 | Needs owner | The rules on the policy pages are partly [ASSUMED], see 15. Refund rules came from the owner, who approved going live 2026-12-17. Not checked by a lawyer. Update the pages when data handling changes, e.g. adding analytics | OPEN |
| K030 | Limitation | Mobile app references from Mobbin could not be used: the Mobbin connector needs a paid plan. Cart UI follows common food delivery patterns instead. | OPEN |
| K031 | Limitation | (Resolved by session 015 once Supabase is connected, D045.) Orders are not stored. The customer must tap Send in WhatsApp; if they do not, the restaurant never sees the order. Fix: orders table + admin list once 05 is approved (F22). | RESOLVED (session 022: orders are stored) |
| K032 | Ambiguity | Delivery charges and minimum order are unknown; the cart says "Delivery charges, if any, are confirmed by the restaurant". | OPEN |
| K033 | Tech debt | The checkout test lets the popup load wa.me (fake test data only, no message is sent). | OPEN |
| K034 | Tech debt | Seven installed packages are not imported anywhere: framer-motion, @tanstack/react-table, react-hook-form, @hookform/resolvers, zod, class-variance-authority, and lenis (since D049). `components/ui/tabs.tsx` is also unused; it is the only user of @base-ui/react, and nothing else uses the `shadcn` styles imported in `app/globals.css`. They do not reach the browser bundle; removal needs owner approval (rule 9). | RESOLVED (session 024: removed, D062) |
| K036 | Untested | Tested end to end on a local Supabase (session 015b). Customer side and access rules pass on the hosted project (session 022). Admin Orders, Menu and Report open correctly on the live site with the owner login, view only (session 024). Still open: saving a dish with a photo and confirming a payment there (cancelling works), a real phone, and a "not an admin" login | PARTLY RESOLVED |
| K037 | Limitation | No spam protection or rate limit on `place_order`; anyone can create fake orders. Admins can cancel them | OPEN |
| K039 | Limitation | Order numbers can skip (e.g. 0001 then 0004): an order rejected by the database (bad phone, item out of stock) still uses up a number | OPEN |
| K040 | Limitation | Categories can be added but not renamed, reordered or deleted in the admin (SQL editor only). Empty categories are hidden on the website | OPEN |
| K038 | Tech debt | Replaced or abandoned dish photos stay in the `images` bucket (`shortcut:` in MenuEditor). Finished orders list shows the latest 50 | OPEN |
| K042 | Limitation | My orders only knows orders placed in this browser on this phone. Clearing browser data, another phone, or opening the site inside WhatsApp's own browser shows an empty list; the tracking link in the WhatsApp message still works | OPEN |
| K041 | Limitation | Tracking page: a wrong link shows the not-found page but with HTTP status 200 (the layout streams first). No data leaks; only matters for search engines, and the page is noindex. Customer is not notified when the status changes; they must open the link | OPEN |
| K043 | Performance | Menu card scroll motion (D049) runs on phones too, about 71 scroll-linked photo tweens. D036 had turned scroll effects off on phones after lag reports. Not yet tried on a real low-end phone; fallback is rise and flip only on touch screens | OPEN |
| K044 | Ambiguity | Hero malai platter photo is stock from an unknown source: license, and whether a credit line is required, are unknown. Also only 580x435 px: the round crop is 434 px, so the hero plate is capped at 434 px wide and looks soft on high-density screens; a larger original would fix both | OPEN |
| K048 | Limitation | The hero platter photo is only 434px wide and is enlarged to 528px on big laptops, so it is slightly soft. Needs a real photo of 1100px or more | OPEN |
| K049 | Needs owner | JazzCash number for online payments is 0303 2866112 (owner, 2026-12-16). The account title (the name customers see in JazzCash) is [TBD], so checkout shows the number only | PARTLY RESOLVED |
| K050 | Limitation | Receipts: anyone can upload pictures to the private `receipts` bucket (no rate limit, like K037), and files are never deleted. Clean up by hand if space runs low | OPEN |
| K052 | Unconfirmed | On the owner's computer, menu clicks on localhost were refused before Next.js logged them, twice. Not reproduced. Suspects: `localhost` cookies over the 16 KB header limit (gives the same unlogged refusal, status 431) or a browser extension. Check in an Incognito window | OPEN |
| K051 | Limitation | A wrong receipt cannot be replaced by the customer: staff call or WhatsApp, then cancel. Refunds are by hand. A screenshot can be faked, so staff must check the money in the account | OPEN |
| K047 | Needs owner | Dish descriptions are written from what each dish normally is, not from the kitchen. A wrong ingredient could mislead someone with an allergy. Confirm before launch | OPEN |
| K046 | Limitation | Dish instructions share the order notes field (500 characters). Longer text is cut in the admin; WhatsApp has all of it (`shortcut:` in `lib/cart.ts`) | OPEN |
| K045 | Limitation | Hero side plates are matched by exact dish name (`TABLE` in HeroStage). Renaming one of the three dishes in the admin removes its plate from the hero until the code is updated | OPEN |
| K053 | Bug | `scripts/screenshot-site.mjs` stops with an error after the hero shot: it looks for `[data-journey-mode]`, removed with the journey section. `scripts/measure-site.mjs` has a leftover journey step that never runs | OPEN |
| K054 | Security | `npm audit` (2026-12-17): critical cross-spawn command injection on Windows, in command-line tooling only. | RESOLVED (session 024: `npm audit fix`, 0 warnings left) |
| K055 | Bug | Cart popup still says "Cash on delivery." although checkout also offers online payment (D060). The cart line list is copied in `CartSheet` and `Checkout`. The Veg tag text color differs between `MenuCard` and `ItemSheet` | RESOLVED (session 024e) |
| K056 | Bug | Carts filled before the database went live (2026-12-17) hold old dish ids such as `karahi-0-0`. `place_order` expects a uuid, so such an order fails to save: it reaches WhatsApp but not the admin or tracking. | RESOLVED (session 024f: old dishes are dropped when the cart loads) |
| K057 | Tech debt | `Navbar.tsx` and `order/MyOrdersLink.tsx` import each other (`navLink`). Harmless: the value is only read while rendering | RESOLVED (session 024h: link moved into `Navbar.tsx`) |
| K035 | Limitation | No social share image (`opengraph-image`) or `metadataBase`; WhatsApp/Facebook link previews show title and description only. | RESOLVED (session 032b: `app/opengraph-image.jpg`, `metadataBase`) |
| K060 | Limitation | Cart lines saved in the browser before 2026-12-20 have no photo and show a plate icon until the dish is added again. | FIXED 2026-12-22 (session 030): saved lines take the current menu photo when a page opens |
| K061 | Limitation | Tracking pages find dish photos by matching the dish name to the current menu. A renamed or removed dish shows a plate icon. Fix if needed: store the photo on `order_items`. | OPEN |
| K062 | Bug | Saved carts kept the price from the day a dish was added, so after a price change the checkout total and WhatsApp message differed from the order in the admin. | FIXED 2026-12-22 (session 031): saved lines take the current menu price when a page opens. A page left open during a price change still shows the old price until reloaded |
