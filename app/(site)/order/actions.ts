"use server";
import { createClient } from "@/lib/supabase/server";
import type { OrderStatus } from "@/lib/orders";
import { getMenu } from "@/lib/menu";

export type Tracked = {
  id: number;
  status: OrderStatus;
  total_pkr: number;
  online: boolean;
  created_at: string;
  items: { name: string; label: string; qty: number; image?: string }[];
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
  // Orders keep only the dish name, so the photo comes from today's menu (none if the dish was renamed or removed).
  const menu = await getMenu().catch(() => []);
  const photos = new Map(
    menu.flatMap((c) => c.items.map((i) => [i.name, i.image_url ?? undefined] as const)),
  );
  return found
    .filter((o) => o !== null)
    .map((o) => ({ ...o, items: o.items.map((it) => ({ ...it, image: photos.get(it.name) })) }));
}
