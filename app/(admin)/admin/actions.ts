"use server";
import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireStaff } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import type { OrderStatus } from "@/lib/orders";
import { STATUS } from "@/lib/orders";

const NOT_CONNECTED = "The database is not connected yet.";
const NOT_SAVED = "Could not save. Please try again.";

/** Returns the error and the typed email (so the form keeps it after a wrong password). */
export async function signIn(
  _prev: { error: string; email: string } | null,
  form: FormData,
): Promise<{ error: string; email: string } | null> {
  const email = String(form.get("email") ?? "").trim();
  let supabase;
  try {
    supabase = await createClient();
  } catch {
    return { error: NOT_CONNECTED, email };
  }
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password: String(form.get("password") ?? ""),
  });
  if (error) return { error: "Wrong email or password. Please try again.", email };
  redirect("/admin");
}

export async function signOut() {
  const supabase = await createClient().catch(() => null);
  await supabase?.auth.signOut();
  redirect("/admin/login");
}

export async function setOrderStatus(id: number, status: OrderStatus): Promise<string | null> {
  const supabase = await requireStaff();
  if (!supabase) return NOT_CONNECTED;
  if (!Object.hasOwn(STATUS, status)) return NOT_SAVED;
  const { error } = await supabase.from("orders").update({ status }).eq("id", id);
  if (error) return NOT_SAVED;
  refresh();
  return null;
}

/** Menu changes show on the website straight away (getMenu is tagged "menu"). */
function menuChanged() {
  updateTag("menu");
  refresh();
}

export async function setAvailable(id: string, available: boolean): Promise<string | null> {
  const supabase = await requireStaff();
  if (!supabase) return NOT_CONNECTED;
  const { error } = await supabase
    .from("menu_items")
    .update({ is_available: available })
    .eq("id", id);
  if (error) return NOT_SAVED;
  menuChanged();
  return null;
}

export type DishInput = {
  id?: string;
  category_id: string;
  name: string;
  description: string;
  image_url: string;
  variants: { label: string; price_pkr: number }[];
};

export async function saveDish(dish: DishInput): Promise<string | null> {
  const supabase = await requireStaff();
  if (!supabase) return NOT_CONNECTED;
  const name = dish.name.trim();
  const variants = dish.variants.map((v) => ({ label: v.label.trim(), price_pkr: v.price_pkr }));
  if (!name || name.length > 80) return "Please type the dish name (up to 80 letters).";
  if (!dish.category_id) return "Please choose a category.";
  if (variants.length === 0) return "Please add a price.";
  if (variants.some((v) => !Number.isInteger(v.price_pkr) || v.price_pkr < 0))
    return "Prices must be whole numbers, like 1200.";
  if (variants.length > 1 && variants.some((v) => !v.label))
    return "When a dish has more than one price, give each a size name (for example Half, Full).";
  if (new Set(variants.map((v) => v.label.toLowerCase())).size !== variants.length)
    return "Two prices have the same size name.";

  const { error } = await supabase.rpc("save_menu_item", {
    item: { ...dish, name, variants, description: dish.description.trim() },
  });
  if (error) {
    if (error.code === "23505") return "A dish with this name is already in that category.";
    console.error("save_menu_item failed:", error.message);
    return NOT_SAVED;
  }
  menuChanged();
  return null;
}

export async function deleteDish(id: string): Promise<string | null> {
  const supabase = await requireStaff();
  if (!supabase) return NOT_CONNECTED;
  const { error } = await supabase.from("menu_items").delete().eq("id", id);
  if (error) return "Could not delete. Please try again.";
  menuChanged();
  return null;
}

export async function addCategory(name: string): Promise<string | null> {
  const supabase = await requireStaff();
  if (!supabase) return NOT_CONNECTED;
  const clean = name.trim();
  const slug = clean
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  if (!clean || !slug) return "Please type a category name in English letters.";
  const { count } = await supabase.from("categories").select("id", { count: "exact", head: true });
  const { error } = await supabase
    .from("categories")
    .insert({ name: clean, slug, sort_order: count ?? 0 });
  if (error) return error.code === "23505" ? "That category already exists." : "Could not add it.";
  menuChanged();
  return null;
}
