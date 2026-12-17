---
file: 07-DESIGN-SYSTEM.md
last_updated: 2026-12-16
updated_by: claude-session-019
status: DRAFT
---

# Design System

Implementation: all tokens below live in `app/globals.css` (see 04 Styling). Spacing maps to Tailwind classes per D008.

Direction: light and warm (D038) [CONFIRMED owner approved 2026-11-29]: cream page, white cards, dark brown text, darker gold accents, red primary action. Navbar and footer stay dark (`.theme-dark` scope in `app/globals.css`) because the logo has a black background. The dark table below now applies only inside `.theme-dark`. Every value below is a proposal [ASSUMED] pending owner approval (see D006).

Navbar active link (session 016h): `text-gold` plus a 2px gold underline, set by `aria-current` (`navLink` in `components/site/Navbar.tsx`).

## Hard rules [CONFIRMED] (rule 12)
- Use tokens only. No hardcoded colors or spacing.
- Flat solid colors. No glow, no neon, no glowing gradients.
- No colored outer shadows. Shadows are neutral black only.
- No em dashes in any copy or content.
- The logo's metallic shine and flame are not echoed as glow effects on the site.
- UI work is checked against the `ui-ux-pro-max` skill pre-delivery checklist: 44 px tap targets, pointer cursor on clickable controls, 4.5:1 text contrast, visible focus, reduced motion, no horizontal scroll at 375 / 768 / 1024 / 1440. Its palette and font suggestions are proposals only. [CONFIRMED] owner instruction 2026-11-29
- Any open modal, sheet, drawer, menu or toggle panel locks the page behind it (no background scroll). Use a native `<dialog>` or add `data-scroll-lock` to the open panel; `app/globals.css` does the rest. [CONFIRMED] owner instruction 2026-11-29

## Light page colors (default `:root`, D038)
| Token | Hex | Use |
|---|---|---|
| color-bg | #FAF6EF | Page background (warm cream) |
| color-surface | #FFFFFF | Cards, sheets |
| color-surface-raised | #F3ECE0 | Hover surface, inputs, suggestion cards |
| color-border | #E8DFD0 | Hairlines, card and input borders |
| color-gold | #8A5F0A | Headings, prices, Add buttons (about 5:1 on bg) |
| color-gold-hover / pressed | #74500A / #5F4108 | Button states |
| color-cream | #2A211A | Primary text (name kept; it means "primary text") |
| color-text-muted | #6B6258 | Secondary text (about 5.8:1 on bg) |
| color-on-gold / on-red | #FFFFFF | Text on gold and red fills |
| color-focus | #8A5F0A | Focus ring |
| color-scrim | rgb(18 17 16 / 0.6) | Modal backdrop |
| color-mountain-far / mid / near | #EFE5D4 / #F4ECDF / #F8F2E8 | Hero silhouettes |

Shadows on the light page: 0.06 / 0.08 / 0.14 black alpha (sm / md / lg).

## Red scope colors (`.theme-cloth`: home hero) [ASSUMED, D054]
| Token | Hex | Use |
|---|---|---|
| color-bg | #9E1B1B | Hero background (brand red) |
| color-cream | #FDF6EA | Text (about 7.5:1 on the red) |
| color-gold / on-gold | #E9BD55 / #2A211A | Main button, plate rings, icons |
| color-surface-raised | #B32222 | Outline button hover |
| color-mountain-far / mid / near | #911818 / #841515 / #761212 | Silhouettes |

White controls inside the red or dark scopes use `.theme-light`, which restores the light page tokens.

`Patti` (`components/site/Depth.tsx`): truck-art border strip, flat token colors, 24px high. Used only under the hero and above the footer; keep it to those two places.

## Dark scope colors (`.theme-dark`: navbar, footer) [ASSUMED values from the original dark theme]
| Token | Hex | Use |
|---|---|---|
| color-bg | #121110 | Page background (charcoal black) |
| color-surface | #1C1A18 | Cards, nav, footer |
| color-surface-raised | #262320 | Hover surface, inputs, dialogs |
| color-border | #3A3530 | Hairlines, card and input borders |
| color-gold | #D4A537 | Headings accent, primary button, links, icons |
| color-gold-hover | #E0B44A | Primary button hover (solid swap, no glow) |
| color-gold-pressed | #B88F2C | Primary button active |
| color-red | #9E1B1B | Accent: badges, secondary button, small highlights |
| color-red-hover | #B32222 | Secondary button hover |
| color-cream | #F5EDE0 | Primary text, headings on dark |
| color-text-muted | #A39B8F | Secondary text, captions, placeholders |
| color-on-gold | #121110 | Text on gold fills |
| color-on-red | #F5EDE0 | Text on red fills |
| color-focus | #D4A537 | Focus ring (solid outline, not a glow) |
| color-success | #3F7D4E | Admin success state |
| color-warning | #C98A1B | Admin warning state |
| color-danger | #C0392B | Admin error state |

Contrast (computed, WCAG 2): cream on bg about 16:1, muted on bg about 6.8:1, charcoal on gold about 8.2:1, cream on red about 6.8:1. All pass AA for body text. Red is not used for body text on the dark background.

Mountain silhouette layers (hero parallax, flat fills only) [ASSUMED]:
| Token | Hex |
|---|---|
| color-mountain-far | #2A2622 |
| color-mountain-mid | #1F1C19 |
| color-mountain-near | #161412 |

## Typography [CONFIRMED owner 2026-11-29, D039, D040]
| Token | Family | Use | Fallback |
|---|---|---|---|
| font-display | Playfair Display (Google Fonts, OFL, variable) | Headings, dish names | Georgia, serif |
| font-body | Karla (Google Fonts, OFL, variable 200 to 800) | Body, UI, admin | system-ui, sans-serif |
| font-mono | Device monospace font (no download) | Only the developer card on `/contact` | monospace |

Playfair Display SC was tried and dropped (D040): the owner found the all-caps headings robotic.

Urdu script support is [TBD] until language is decided.

Type scale (rem, 1rem = 16px):
| Token | Size | Line height | Weight | Family |
|---|---|---|---|---|
| text-xs | 0.75 | 1.5 | 400 | body |
| text-sm | 0.875 | 1.5 | 400 | body |
| text-base | 1 | 1.6 | 400 | body |
| text-lg | 1.125 | 1.6 | 500 | body |
| text-xl | 1.5 | 1.3 | 600 | display |
| text-2xl | 2 | 1.2 | 600 | display |
| text-3xl | 2.75 | 1.1 | 700 | display |
| text-hero | clamp(2.75rem, 7vw, 5.5rem) | 1.05 | 700 | display |

## Spacing [ASSUMED]
4px base.
| Token | Value |
|---|---|
| space-1 | 4px |
| space-2 | 8px |
| space-3 | 12px |
| space-4 | 16px |
| space-5 | 24px |
| space-6 | 32px |
| space-7 | 48px |
| space-8 | 64px |
| space-9 | 96px |
| space-10 | 128px |

Page gutter: space-4 on mobile, space-6 on tablet, space-7 on desktop. Max content width: 1920px (D059; was 1360px). Breakpoint `wide:` = 1600px for big laptops. Checkout stays at 1360px.

## Radius [ASSUMED]
| Token | Value | Use |
|---|---|---|
| radius-sm | 4px | Badges, inputs |
| radius-md | 8px | Buttons |
| radius-lg | 16px | Cards, dialogs |
| radius-full | 9999px | Pills, icon buttons |

## Shadows [ASSUMED]
Neutral black only. No colored or glowing shadows.
| Token | Value |
|---|---|
| shadow-sm | 0 1px 2px rgba(0, 0, 0, 0.30) |
| shadow-md | 0 4px 12px rgba(0, 0, 0, 0.35) |
| shadow-lg | 0 12px 32px rgba(0, 0, 0, 0.45) |

On the dark background, separation comes mainly from surface color steps and color-border; shadows add depth only.

## Components [ASSUMED]

### Button
| Variant | Background | Text | Border | Hover | Active |
|---|---|---|---|---|---|
| Primary | color-gold | color-on-gold | none | color-gold-hover | color-gold-pressed |
| Secondary | color-red | color-on-red | none | color-red-hover | color-red |
| Ghost | transparent | color-cream | 1px color-border | border color-gold, text color-gold | color-surface-raised |

- Size: height 44px min (touch target), padding space-3 space-5, radius-md, font-body text-base weight 600.
- Focus: 2px solid color-focus outline, 2px offset.
- Disabled: 40% opacity, no hover change.
- Motion: background-color over duration-fast ease-standard. No scale bounce.

### Card (incl. MenuCard)
- Background color-surface, 1px color-border, radius-lg, padding space-5, shadow-sm.
- Hover / focus-within: background color-surface-raised, shadow-md, translateY(-2px) over duration-base ease-standard.
- MenuCard: 3D model area on top (see 08 scene S3), dish name in font-display text-xl color-cream, description text-sm color-text-muted, price in color-gold. Karahi and handi cards show two price columns (labels [ASSUMED] Half / Full).
- Badge (e.g. Al Lateef Special): color-red fill, color-on-red text, radius-sm, text-xs uppercase.

### Input
- Background color-surface-raised, 1px color-border, radius-sm, height 44px, padding space-3, text color-cream, placeholder color-text-muted.
- Focus: border color-gold plus 2px solid color-focus outline. No glow.
- Error: border color-danger, helper text text-sm color-danger below.
- Label: text-sm color-cream weight 500, space-2 above the field.

## Motion tokens [ASSUMED]
| Token | Value | Use |
|---|---|---|
| duration-instant | 100ms | Press feedback |
| duration-fast | 150ms | Color changes, hovers |
| duration-base | 250ms | Card lift, menu open |
| duration-slow | 400ms | Section reveals |
| duration-scene | 1200ms | 3D camera moves not tied to scroll |
| ease-standard | cubic-bezier(0.2, 0, 0, 1) | Default UI |
| ease-emphasized | cubic-bezier(0.3, 0, 0, 1) | Entrances, reveals |
| ease-exit | cubic-bezier(0.4, 0, 1, 1) | Exits |
| ease-drift | sine.inOut (GSAP) | Ambient loops, camera drift |

Reduced motion [CONFIRMED]: under `prefers-reduced-motion: reduce`, all non-essential motion is off. Durations collapse to 0ms except color changes (duration-fast). No parallax, no drift, no ambient loops.

## Mountain line (D058)

The logo's mountains are our signature shape. `Ridge` (`components/site/Depth.tsx`) draws two flat ranges along the bottom of a photo or band: red behind, the card color in front. Use it where a photo meets text. Do not add other borders or patterns to the same card.
