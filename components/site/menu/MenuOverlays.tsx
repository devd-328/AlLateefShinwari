import { getCategories } from "@/lib/menu";
import type { MenuCategory } from "@/lib/menu-types";
import { CartSheet } from "../cart/CartSheet";
import { ItemSheet } from "./ItemSheet";
import { MenuSearch } from "./MenuSearch";

// Cart upsell: one item per category in turn. Items under Rs 50 (e.g. a disposable glass) are not suggested.
const SUGGEST_FROM = ["beverages", "raita-salad", "desserts", "starters"];
function suggestionsFrom(categories: MenuCategory[]) {
  const pools = SUGGEST_FROM.map(
    (slug) =>
      categories
        .find((c) => c.slug === slug)
        ?.items.filter((i) => i.is_available && i.variants[0]?.price_pkr >= 50) ?? [],
  );
  const out = [];
  for (let r = 0; pools.some((p) => p[r]); r++)
    for (const p of pools)
      if (p[r]) {
        const v = p[r].variants[0];
        out.push({
          id: v.id,
          name: p[r].name,
          label: v.label,
          price: v.price_pkr,
          image: p[r].image_url ?? undefined,
        });
      }
  return out;
}

/** Panels any page can open: cart, menu search and dish details. */
export async function MenuOverlays() {
  const categories = await getCategories();
  return (
    <>
      <CartSheet suggestions={suggestionsFrom(categories)} categories={categories} />
      <MenuSearch categories={categories} />
      <ItemSheet categories={categories} />
    </>
  );
}
