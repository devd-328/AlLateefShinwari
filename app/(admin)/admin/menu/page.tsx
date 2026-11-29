import type { Metadata } from "next";
import { Suspense } from "react";
import { MenuEditor, type AdminCategory } from "@/components/admin/MenuEditor";
import { Loading, NotConnected } from "@/components/admin/ui";
import { requireStaff } from "@/lib/supabase/admin";

export const metadata: Metadata = { title: "Menu" };

export default function MenuPage() {
  return (
    <Suspense fallback={<Loading />}>
      <Menu />
    </Suspense>
  );
}

async function Menu() {
  const supabase = await requireStaff();
  if (!supabase) return <NotConnected />;
  const { data, error } = await supabase
    .from("categories")
    .select(
      "id, name, items:menu_items(id, name, description, image_url, is_available, variants:menu_item_variants(id, label, price_pkr))",
    )
    .order("sort_order")
    .order("sort_order", { referencedTable: "menu_items" })
    .order("sort_order", { referencedTable: "menu_items.menu_item_variants" });
  if (error) throw new Error(error.message);
  return <MenuEditor categories={data as AdminCategory[]} />;
}
