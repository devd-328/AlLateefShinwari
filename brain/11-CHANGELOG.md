---
file: 11-CHANGELOG.md
last_updated: 2026-11-29
updated_by: claude-session-014
status: CONFIRMED
---

# Changelog (newest first)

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
