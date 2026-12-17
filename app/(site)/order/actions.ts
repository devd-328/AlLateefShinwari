"use server";
import { createClient } from "@/lib/supabase/server";
import type { OrderStatus } from "@/lib/orders";

export type Tracked = {
  id: number;
  status: OrderStatus;
  total_pkr: number;
  online: boolean;
  created_at: string;
  items: { name: string; label: string; qty: number }[];
  token: string;
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Public: looks up orders by their secret tracking tokens (order_status in the migration). Unknown tokens are dropped. */
export async function trackOrders(tokens: string[]): Promise<Tracked[]> {
  const valid = tokens.filter((t) => typeof t === "string" && UUID.test(t)).slice(0, 20);
  if (valid.length === 0) return [];
  const supabase = await createClient().catch(() => null);
  if (!supabase) return [];
  const found = await Promise.all(
    valid.map(async (token) => {
      const { data } = await supabase.rpc("order_status", { token });
      return data ? ({ ...data, token } as Tracked) : null;
    }),
  );
  return found.filter((o) => o !== null);
}
