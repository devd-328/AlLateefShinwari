import { createClient } from "@supabase/supabase-js";
import { cacheLife, cacheTag } from "next/cache";
import { supabaseEnv } from "./supabase/env";

import { STATIC_MENU } from "./menu-static";
import type { MenuCategory, MenuItem } from "./menu-types";

/** Supabase menu; the owner's printed menu when Supabase is not configured. Throws if the query fails, so a failure is not cached. */
export async function getMenu(): Promise<MenuCategory[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("menu"); // admin writes will call revalidateTag("menu")

  let env;
  try {
    env = supabaseEnv();
  } catch {
    return STATIC_MENU; // no Supabase yet: show the owner's printed menu
  }
  // Plain client without cookies: public data, so the result can be cached and shared across visitors.
  const supabase = createClient(env.url, env.anonKey, { auth: { persistSession: false } });
  const { data, error } = await supabase
    .from("categories")
    .select(
      "id, name, slug, image_url, menu_items(id, name, description, image_url, model_url, spice_level, is_veg, is_available, sort_order, variants:menu_item_variants(id, label, price_pkr, sort_order))",
    )
    .eq("is_active", true)
    .order("sort_order")
    .order("sort_order", { referencedTable: "menu_items" })
    .order("sort_order", { referencedTable: "menu_items.menu_item_variants" });
  if (error) throw new Error(`getMenu failed: ${error.message}`);
  return (
    data as unknown as (Omit<MenuCategory, "items"> & { menu_items: MenuItem[] | null })[]
  ).map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    image_url: c.image_url,
    items: c.menu_items ?? [],
  }));
}

/** Categories that have dishes. Empty when the database is unreachable, so pages still render and retry next visit. */
export async function getCategories(): Promise<MenuCategory[]> {
  const menu = await getMenu().catch((e: Error) => {
    console.error(e.message);
    return [];
  });
  return menu.filter((c) => c.items.length > 0);
}

/** Dish names the search bar suggests in turn: the first dish of the first six categories. */
export const searchHints = (categories: MenuCategory[]) =>
  categories.slice(0, 6).map((c) => c.items[0].name);
