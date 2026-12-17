"use server";
import { createClient } from "@supabase/supabase-js";
import { supabaseEnv } from "@/lib/supabase/env";
import type { CartLine, Customer } from "@/lib/cart";

/**
 * Saves the order for the admin dashboard and returns its number and tracking token, or null when it could not be saved
 * (no database yet, or an item went out of stock). receipt = file name in the "receipts" bucket for online payments. The WhatsApp message is sent either way.
 * All checks and prices are in the place_order database function.
 */
export async function placeOrder(
  lines: CartLine[],
  customer: Customer,
  receipt?: string,
): Promise<{ id: number; token: string } | null> {
  let env;
  try {
    env = supabaseEnv();
  } catch {
    return null;
  }
  const supabase = createClient(env.url, env.anonKey, { auth: { persistSession: false } });
  const { data, error } = await supabase.rpc("place_order", {
    customer: { ...customer, receipt },
    lines: lines.map((l) => ({ id: l.id, qty: l.qty })),
  });
  if (error) {
    console.error("place_order failed:", error.message);
    return null;
  }
  return data as { id: number; token: string };
}
