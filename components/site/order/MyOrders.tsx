"use client";
import Link from "next/link";
import { ChevronRight, ShoppingBag } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { trackOrders, type Tracked } from "@/app/(site)/order/actions";
import { myOrderTokens, useMyOrdersRaw } from "@/lib/my-orders";
import { formatPkr } from "@/lib/menu-types";
import { orderNumber, STATUS } from "@/lib/orders";
import { OrderAside } from "./OrderAside";
import { OrderSteps, isFinished } from "./OrderSteps";

const card = "rounded-lg border border-border bg-surface p-4 shadow-sm md:p-6";
const date = new Intl.DateTimeFormat("en-PK", {
  timeZone: "Asia/Karachi",
  day: "numeric",
  month: "short",
  hour: "numeric",
  minute: "2-digit",
});

/** Orders placed on this phone (D047): current ones with live steps, then past ones. */
export function MyOrders() {
  const raw = useMyOrdersRaw();
  const tokens = useMemo(() => myOrderTokens(raw), [raw]);
  const [orders, setOrders] = useState<Tracked[] | null>(null);

  useEffect(() => {
    let alive = true;
    const load = () =>
      trackOrders(tokens)
        .then((o) => alive && setOrders(o))
        .catch(() => alive && setOrders((prev) => prev ?? []));
    load();
    // Check again every 30 seconds for status changes made in the admin.
    const t = setInterval(load, 30_000);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, [tokens]);

  if (orders === null) return <p className="text-muted-foreground">Loading your orders…</p>;

  const byNewest = [...orders].sort((a, b) => b.created_at.localeCompare(a.created_at));
  const current = byNewest.filter((o) => !isFinished(o.status));
  const past = byNewest.filter((o) => isFinished(o.status));

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,24rem)] lg:items-start">
      {/* Title spans both columns so the order card and the drawing start level. */}
      <h1 className="text-2xl font-bold text-gold lg:col-span-2">My orders</h1>
      <div className="flex flex-col gap-5">
        {orders.length === 0 && (
          <div className={`${card} flex flex-col items-center gap-3 text-center`}>
            <ShoppingBag aria-hidden className="size-10 text-muted-foreground" />
            <p className="font-semibold">No orders on this phone yet</p>
            <p className="text-sm text-muted-foreground">
              Orders you place here show up on this page. The tracking link is also in your WhatsApp
              message.
            </p>
            <Link href="/#menu" className="inline-flex min-h-11 items-center text-gold underline">
              See the menu
            </Link>
          </div>
        )}

        {current.map((o) => (
          <section key={o.token} className={`${card} flex flex-col gap-5`}>
            <h2 className="text-xl font-bold">
              Order #{orderNumber(o.id)}{" "}
              <span className="text-sm font-normal text-muted-foreground">
                {date.format(new Date(o.created_at))}
              </span>
            </h2>
            <OrderSteps order={o} />
          </section>
        ))}
        {current.length > 0 && (
          <p className="text-sm text-muted-foreground">This page updates by itself.</p>
        )}

        {past.length > 0 && (
          <section className="flex flex-col gap-2">
            <h2 className="font-body text-sm font-bold tracking-widest text-cream uppercase">
              Past orders
            </h2>
            <ul className={`${card} divide-y divide-border p-0 md:p-0`}>
              {past.map((o) => (
                <li key={o.token}>
                  <Link
                    href={`/order/${o.token}`}
                    className="flex min-h-14 items-center gap-3 px-4 py-3"
                  >
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="font-semibold">
                        Order #{orderNumber(o.id)} · {STATUS[o.status].label}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {date.format(new Date(o.created_at))} · {formatPkr(o.total_pkr)}
                      </span>
                    </span>
                    <ChevronRight aria-hidden className="size-5 text-muted-foreground" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
      <OrderAside status={current[0]?.status ?? past[0]?.status} />
    </div>
  );
}
