import { Flame } from "lucide-react";
import { getCategories } from "@/lib/menu";
import type { MenuCategory } from "@/lib/menu-types";
import { PopularCard } from "./MenuCard";

// [category slug, dish name]. [ASSUMED] picks until the owner names the real best sellers (brain/12).
const PICKS = [
  ["karahi", "Chicken Shinwari Karahi"],
  ["bbq", "Malai Boti"],
  ["fast-food", "Zinger Burger"],
  ["broast", "Chest Broast"],
  ["desserts", "Creamy Kunafa"],
];

/** The picks that are on the menu and in stock; each missing one is replaced by the next category's first dish. */
function popular(categories: MenuCategory[]) {
  const ok = categories.map((c) => ({ ...c, items: c.items.filter((i) => i.is_available) }));
  const picked = PICKS.flatMap(
    ([slug, name]) => ok.find((c) => c.slug === slug)?.items.find((i) => i.name === name) ?? [],
  );
  const rest = ok.flatMap((c) => c.items[0] ?? []).filter((i) => !picked.includes(i));
  return [...picked, ...rest].slice(0, PICKS.length);
}

export async function Popular() {
  const items = popular(await getCategories());
  if (items.length === 0) return null;
  return (
    <section
      id="popular"
      aria-labelledby="popular-heading"
      className="mx-auto max-w-(--content-max) scroll-mt-16 px-4 pt-8 md:px-8 lg:px-12"
    >
      <div className="mb-5 flex items-center gap-3">
        <Flame aria-hidden className="size-10 fill-red text-red" />
        <div>
          <h2 id="popular-heading" className="text-2xl font-bold text-cream md:text-3xl">
            Popular Items
          </h2>
          <p className="text-muted-foreground">Tap a dish to order</p>
        </div>
      </div>
      {/* The first dish is the big one; the other four fill the space beside it (below it on phones). */}
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {items.map((item, i) => (
          <li key={item.id} className={i === 0 ? "col-span-2 lg:row-span-2" : ""}>
            <PopularCard item={item} big={i === 0} />
          </li>
        ))}
      </ul>
    </section>
  );
}
