// Client-safe menu types and formatting (lib/menu.ts is server only).
// Shapes follow the proposed schema in brain/05 (not yet migrated). Public reads only; RLS limits rows to active categories.
export type MenuVariant = { id: string; label: string; price_pkr: number };
export type MenuItem = {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  model_url: string | null;
  spice_level: number;
  is_veg: boolean;
  is_available: boolean;
  variants: MenuVariant[];
};
export type MenuCategory = {
  id: string;
  name: string;
  slug: string;
  items: MenuItem[];
  image_url?: string | null; // category banner photo (static menu only for now)
};

const pkr = new Intl.NumberFormat("en-PK", {
  style: "currency",
  currency: "PKR",
  maximumFractionDigits: 0,
});
/** Cheapest size of a dish. */
export const fromPrice = (item: MenuItem) => Math.min(...item.variants.map((v) => v.price_pkr));
/** The category's first dish photo, else its own (the small pictures cut from the printed menu). */
export const categoryPhoto = (c: MenuCategory) =>
  c.items.find((i) => i.image_url)?.image_url ?? c.image_url;
/** e.g. 1200 -> "Rs 1,200" (en-PK locale format; display format is [ASSUMED] in brain/15). */
export const formatPkr = (n: number) => pkr.format(n);
