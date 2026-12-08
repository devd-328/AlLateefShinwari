import { getMenu } from "@/lib/menu";
import type { MenuCategory } from "@/lib/menu-types";
import { Ornament } from "../Depth";
import { CartSheet } from "../cart/CartSheet";
import { MenuTabs } from "./MenuTabs";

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
        out.push({ id: v.id, name: p[r].name, label: v.label, price: v.price_pkr });
      }
  return out;
}

export async function MenuSection() {
  const menu = await getMenu().catch((e: Error) => {
    console.error(e.message); // database unreachable: show the empty state, retry on the next visit
    return null;
  });
  const categories = menu?.filter((c) => c.items.length > 0) ?? [];
  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="mx-auto max-w-(--content-max) px-4 pt-16 pb-24 md:px-8 lg:px-12"
    >
      <div className="mb-8 flex flex-col items-center gap-2 text-center">
        <p className="text-sm font-semibold tracking-widest text-muted-foreground uppercase">
          Khana tayyar hai
        </p>
        <h2 id="menu-heading" className="text-3xl font-bold text-gold">
          Our Menu
        </h2>
        <Ornament />
      </div>
      {categories.length > 0 ? (
        <>
          <MenuTabs categories={categories} />
          <CartSheet suggestions={suggestionsFrom(categories)} />
        </>
      ) : (
        <p className="text-lg text-muted-foreground" data-menu-empty>
          Menu coming soon.
        </p>
      )}
    </section>
  );
}
