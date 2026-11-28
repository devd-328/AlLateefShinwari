---
file: 16-TESTING.md
last_updated: 2026-11-29
updated_by: claude-session-011
status: DRAFT
---

# Testing

## Performance budgets
| Budget | Target | Tag |
|---|---|---|
| Canvas count | exactly 1 | [CONFIRMED] |
| 3D loading | lazy, after first paint | [CONFIRMED] |
| GLB size | < 3 MB each, compressed | [CONFIRMED] |
| Mobile fallback | every 3D scene | [CONFIRMED] |
| Reduced motion | respected everywhere | [CONFIRMED] |
| LCP (mobile, 4G) | < 2.5 s | [ASSUMED] |
| CLS | < 0.1 | [ASSUMED] |
| INP | < 200 ms | [ASSUMED] |
| Desktop FPS during 3D scroll | >= 50 | [ASSUMED] |
| Initial JS (site, excl. lazy 3D) | [TBD] | [TBD] |

## Test plan [ASSUMED]
| Type | Scope | Tool |
|---|---|---|
| Unit | Zod schemas, utilities | [TBD] |
| E2E | Admin login, menu CRUD, reservation submit | [TBD] |
| RLS | anon cannot write menu; anon can only insert reservations | SQL tests [TBD] |
| Performance | Lighthouse on home and menu | Lighthouse |
| Manual | 3D scenes, fallbacks, reduced motion | Device matrix below |

## Device and browser matrix [ASSUMED]
| Device | Browser |
|---|---|
| Desktop Windows | Chrome, Edge, Firefox |
| Desktop macOS | Safari, Chrome |
| Android mid-range | Chrome |
| iPhone (recent) | Safari |
| Low-end Android | Chrome (fallback path) |

## Hero measurements (2026-11-20, session 005)
Method: `node scripts/measure-hero.mjs` (session 005 name; now `measure-site.mjs`) against `next start` (production build), Playwright Chromium 1.65.1 headless with the GPU via ANGLE/D3D11 on an Intel UHD Graphics 620 (low-end integrated GPU). Cache disabled. Mobile = Pixel 7 emulation + Lighthouse slow 4G (150 ms RTT, 1.6 Mbps down) + 4x CPU slowdown. FPS = rAF count over 5 s after the model loaded. Not Lighthouse, not a real phone.

| Metric | Budget | Desktop | Mobile (throttled) | Reduced motion (poster) | Result |
|---|---|---|---|---|---|
| Canvas count | exactly 1 | 1 | 1 | 0 | PASS |
| 3D loading | lazy, after first paint | lazy chunk | lazy chunk | not downloaded | PASS |
| GLB size | < 3 MB | 220 KB | 220 KB | not loaded | PASS |
| LCP | < 2.5 s (mobile 4G) | 0.22 s | 1.96 s | 0.35 s | PASS |
| CLS | < 0.1 | 0 | 0 | 0 | PASS |
| FPS | >= 50 desktop | 52 to 60 (runs: 52, 57, 60) | 32 (no budget set) | n/a | PASS desktop, close to the limit |
| Time until 3D visible | none set | 1.4 s | 15.5 s | n/a | No budget; mobile is slow (K010) |
| Initial JS (site, excl. lazy 3D) | [TBD] | 144 KB gzip / 479 KB raw | same | same | No budget set yet |
| Lazy 3D JS | none set | 260 KB gzip / 980 KB raw | same | 0 | Info |
| INP | < 200 ms | not measured | not measured | not measured | NOT MEASURED |

Software WebGL (SwiftShader, the headless default) gave 14 fps desktop. That does not reflect a real GPU; the script now forces the hardware GPU.

## Automated tests (Playwright, `npm run test:e2e`)
7 smoke tests: home heading and tagline; /admin noindex; body bg token; WhatsApp link (number + prefilled text) and View Menu href; 3D mode has exactly one canvas and finishes loading; reduced motion shows the poster with no canvas; no WebGL shows the poster with no canvas.

## Full home page measurements (2026-11-20, session 006)
Method: `node scripts/measure-site.mjs` (renamed from measure-hero.mjs) against `next start`, production build reading the menu from the test mock (`tests/mock-supabase.mjs`, 3 fake items). Same machine and GPU as session 005 (Intel UHD 620, ANGLE/D3D11). Two full runs; mobile varies a lot between runs, so ranges are given. Journey FPS = frames while wheel-scrolling through the pinned journey for 5 s. Card FPS = frames while a menu card model spins.

| Metric | Budget | Desktop | Mobile (Pixel 7 emulation, slow 4G, 4x CPU) | Reduced motion | Result |
|---|---|---|---|---|---|
| Canvas count | exactly 1 | 1 | 1 | 0 | PASS |
| 3D loading | lazy | lazy | lazy | not downloaded | PASS |
| GLB sizes | < 3 MB each | 220 / 35 / 92 / 80 KB | same | none | PASS |
| LCP | < 2.5 s mobile | 0.37 to 0.46 s | **3.3 to 4.1 s** | 0.37 to 0.40 s | **FAIL on emulated mobile** (K017) |
| CLS | < 0.1 | 0 | 0 | 0 | PASS |
| FPS hero | >= 50 desktop | 58 to 59 | 24 to 59 | n/a | PASS desktop |
| FPS journey scroll | >= 50 desktop | 59 | n/a (stacked on mobile) | n/a | PASS |
| FPS card model | >= 50 desktop | 60 | 29 to 60 | n/a | PASS desktop |
| Time to hero 3D | none set | 1.2 to 1.4 s | 9.6 to 23.3 s | n/a | No budget; mobile slow (K010) |
| Initial JS (no 3D, no Lenis/GSAP) | [TBD] | 169 KB gzip / 544 KB raw (reduced-motion run) | same | same | No budget; +25 KB vs session 005 (menu, Base UI tabs, lucide) |
| JS incl. lazy Lenis + GSAP | none set | 218 KB gzip / 674 KB raw | same | n/a | Info |
| Lazy 3D JS | none set | 263 KB gzip / 989 KB raw | same | 0 | Info |
| INP | < 200 ms | not measured | not measured | not measured | NOT MEASURED |

Mobile LCP investigation (K017): the LCP element is the hero h1 text. A Chrome trace shows first paint waiting on one ~2.9 s layout pass, almost all `InlineNode::ShapeTextIncludingFirstLine` (text shaping). Not caused by JS (same with JS disabled), not by the web fonts (same with fonts blocked). `/admin` paints at ~1.1 s under the same throttling. Adding `content-visibility: auto` to the menu and footer did not help and was reverted. Needs a check on a real mid-range Android or Lighthouse before optimizing further.

## Automated tests (Playwright, `npm run test:e2e`) as of session 006
12 smoke tests. The test build reads the menu from `tests/mock-supabase.mjs` (fake fixture rows) via env vars set in `playwright.config.ts`. Added: one canvas for hero + journey; the 3D overlay never blocks clicks; journey shows four stops with [TBD] copy; reduced motion shows the stacked journey; menu tabs, Half/Full variants, "Rs 1,200" prices, veg, spice and unavailable tags, tab switching; 3D toggle only on items with a model; footer shows confirmed contact facts, a Maps search link, and no hours.
Not covered: real images from Supabase Storage (next/image blocks local IPs, so the mock has no photos).

## Measurements after cart + mobile fixes (2026-11-29, session 011, `scripts/measure-site.mjs`, mock-Supabase build)

| Metric | Desktop | Mobile (Pixel 7, slow 4G, 4x CPU) | Reduced motion |
|---|---|---|---|
| LCP | 0.53 s | **3.10 s** (budget 2.5 s, K017; was 3.3 to 4.1 s) | 0.15 s |
| CLS | 0 | 0 | 0 |
| FPS idle | 57 | 51 | 60 |
| Journey scroll FPS | 53 | n/a (stacked) | n/a |
| JS gzip | 201 KB | 201 KB | 152 KB |
| Canvases | 0 | 0 | 0 |

Manual checks (browser pane): at 375 and 320 wide, no horizontal overflow, cart bar, bottom sheet, validation, sent screen; 0 `will-change` elements on touch; desktop drawer. Playwright: 12/12 pass, including cart (add, stepper, reload, suggestions, remove) and checkout (validation, WhatsApp URL text).
