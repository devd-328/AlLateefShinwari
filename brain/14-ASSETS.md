---
file: 14-ASSETS.md
last_updated: 2026-12-24
updated_by: claude-session-032
status: DRAFT
---

# Assets

## Images
| Path | Description | Source | License | Size | Tag |
|---|---|---|---|---|---|
| images/allateefshinwari.jpg | Restaurant logo, 960x960 JPG, black background (original) | [TBD] (owner provided?) | [TBD] | 101,701 bytes | [CONFIRMED] exists |
| public/images/allateefshinwari.jpg | Copy of the logo served by the site (hero, loader), shown clipped to a circle | same as above | same | 101,701 bytes | [CONFIRMED] |
| app/opengraph-image.jpg | Link preview picture, 1200x630: the logo with "Gulshan e Iqbal, Karachi" and the phone number in Karla. Remake it if the logo, area or phone changes. Alt text in `app/opengraph-image.alt.txt` | made from the logo (session 032b) | same as the logo | 94,385 bytes | [CONFIRMED] |
| public/images/hero-malai-platter-round.webp | Hero image: malai platter (seekh kebabs, grilled chicken, malai boti on rice, salad), 434x434 WebP, the largest circle inside `menu/malai-platter-v2.jpg` (580x435) with a transparent outside, so it can turn. Replaces hero-biryani.webp, the Pexels platter and the 4:3 hero-malai-platter.webp (D049 to D051) | Owner-supplied, said to be a stock image (2026-12-08) | [TBD] source site and license unknown; owner to send the page link | 86,694 bytes | [CONFIRMED] |
| public/images/journey-karahi.jpg | Journey stop 1, mutton karahi, 900x900 crop | "A rich, thick mutton karahi curry" by Mohammed Kateregga, https://wordpress.org/photos/photo/6176a27016/ | CC0 | 153,362 bytes | [CONFIRMED] |
| public/images/journey-tikka.jpg | Journey stop 2, chicken tikka, 900x900 crop | "Chicken Tikka Kebab from Zupadi", WordPress Photo Directory via Openverse id 63bd9ba2-ba03-4b95-898c-81f2afddefdf | CC0 (no credit required) | 171,366 bytes | [CONFIRMED] |
| public/images/journey-naan.jpg | Journey stop 3, garlic naan, 900x900 crop | "Food, garlic naan", WordPress Photo Directory via Openverse id b97bba94-e819-4ae6-adec-342744eaeb2c | CC0 | 150,744 bytes | [CONFIRMED] |
| public/images/journey-kunafa.jpg | Journey stop 4, kunafa, 600x600 crop | "Kunefe", Flickr via Openverse id 315234c7-fa13-4f18-bf0d-ee51dd78dadd | CC0 | 80,260 bytes | [CONFIRMED] |
| public/images/dev-das.webp | Developer portrait for `/contact`, 480x480 crop | Supplied by Dev Das 2026-12-17 | Dev Das (own photo) | 14,462 bytes | [CONFIRMED] |
| public/images/menu/*.jpg (11 files: al-lateef-special, karahi, mutton, handi, bbq, tandoor, fast-food, broast, sandwiches, starters, desserts) | Fallback category photos (used only when a category has no dish photo, session 025g), circles cropped from the owner menu sheets | Owner `menu/menu1-4.jpg` | [TBD] same as the sheets (they look like stock photos) | 20 to 40 KB each | [CONFIRMED] |
| public/images/menu/items/*.webp (36 files, one per dish type, old set of D044) | Stock photos, 800x600 WebP. Still used: bbq-platter; the rest is unused since 2026-12-17 and can be deleted (D063) | Pexels, photo ids: paneer-handi 29685056, chicken-handi 29684980, makhni-handi 37295815, chicken-tikka 6522616, chicken-karahi 39378356, white-karahi 33430557, mutton-karahi 29684989, bbq-platter 33233601, shish-tawook 39600154, kunafa 36691304, malai-tikka 9609850, chicken-boti 41087881, beef-boti 37080266, naan 28674556, garlic-naan 10337726, roghni-naan 32965430, chapati 5589943, paratha 39833402, chicken-roll 40262789, beef-roll 29173104, zinger-burger 11354487, chicken-burger 17300434, beef-burger 5374420, cheese-burger 15476368, broast 33254639, club-sandwich 12469931, chicken-sandwich 30350298, fries 8272619, masala-fries 5553389, cheese-fries 8254061, raita 29699511, salad 8992837, water 11860562, cold-drink 8879617, drink-can 6920721, brain-masala 32825911 (pexels.com/photo/<id>) | Pexels License (commercial use, no attribution required) | 1.5 MB total | [CONFIRMED] |
| public/images/menu/dishes/*.webp (63 files, named after the dish, see `PHOTOS` in lib/menu-static.ts); overview in menu/ai-photos.jpg | AI dish photos, 1200x900 WebP (D063) | Made in the Gemini app 2026-12-17 (owner account), prompts in `menu/photo-prompts.md`; full-size JPEGs (2304x1728) are in the owner's Downloads folder | AI generated, under Google's terms | about 7 MB total | [CONFIRMED] |
| public/images/menu/dishes/disposable-glass.webp | Clear plastic cup on the wooden table of the other drinks, 1200x900 WebP | Cup: owner-supplied picture 2026-12-17 (`menu/disposable-glass-source.png`, 554x554); table: our Small Water photo | [TBD] source and license of the cup picture | 116 KB | [CONFIRMED] |
| menu/menu1.jpg to menu4.jpg | Owner printed menu, 4 pages (source of `lib/menu-static.ts`) | Owner-supplied 2026-11-23 | Owner | 145 to 165 KB each | [CONFIRMED] |

Deleted 2026-11-23 (session 007): `public/images/hero-poster.png` and `public/images/journey-{karahi,tikka,naan,kunafa}.png` (placeholder 3D captures, replaced by the photos above). `scripts/capture-posters.mjs` would recreate them but is now obsolete.

## 3D models (GLB)
| Path | Description | Source | License | Size (max 3 MB) |
|---|---|---|---|---|

Real karahi, tikka, naan and kunafa models: not supplied yet [TBD]. Menu item models will come from the Supabase `models` bucket via `model_url`. Source (commission, buy, photogrammetry) [TBD].

## Fonts
| Family | Source | License |
|---|---|---|
| Playfair Display (in use via next/font/google, self-hosted at build; approved D040) | Google Fonts | OFL |
| Karla (in use via next/font/google, self-hosted at build; approved D039) | Google Fonts | OFL |

## Icons
| Set | Source | License |
|---|---|---|
| lucide-react 1.76.0 (in use: `Flame` spice tag, `UtensilsCrossed` photo placeholder) | npm | ISC |

Credits line removed from the footer on owner request (2026-11-23); every photo now in use needs no attribution.


Deleted 2026-11-29 (session 010, D033): `public/models/{karahi,tikka,naan,kunafa}-placeholder.glb` and the script that generated them.

Added 2026-11-29 (session 012): `app/icon.jpg`, a copy of `public/images/allateefshinwari.jpg` (960x960, black background), used by Next.js as the browser tab icon.
