import { Suspense } from "react";
import { OrderBoard, type Order } from "@/components/admin/OrderBoard";
import { Loading, NotConnected } from "@/components/admin/ui";
import { requireStaff } from "@/lib/supabase/admin";

const OPEN = ["verifying", "new", "cooking", "on_the_way"];

export default function OrdersPage({ searchParams }: PageProps<"/admin">) {
  return (
    <Suspense fallback={<Loading />}>
      <Orders searchParams={searchParams} />
    </Suspense>
  );
}

async function Orders({ searchParams }: Pick<PageProps<"/admin">, "searchParams">) {
  const supabase = await requireStaff();
  if (!supabase) return <NotConnected />;
  const done = (await searchParams).show === "done";

  const base = supabase.from("orders").select("*, items:order_items(name, label, qty, price_pkr)");
  // shortcut: "Finished" shows the latest 50 only; the monthly report covers older orders.
  const [{ data, error }, { count }] = await Promise.all([
    done
      ? base.not("status", "in", `(${OPEN})`).order("created_at", { ascending: false }).limit(50)
      : base.in("status", OPEN).order("created_at"),
    supabase.from("orders").select("id", { count: "exact", head: true }).in("status", OPEN),
  ]);
  if (error) throw new Error(error.message);
  return <OrderBoard orders={data as Order[]} done={done} openCount={count ?? 0} />;
}
