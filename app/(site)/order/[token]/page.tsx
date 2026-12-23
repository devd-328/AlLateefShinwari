import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { orderNumber } from "@/lib/orders";
import { whatsappUrl } from "@/lib/site";
import { OrderAside } from "@/components/site/order/OrderAside";
import { OrderSteps, isFinished } from "@/components/site/order/OrderSteps";
import { trackOrders } from "../actions";

// Render on each request and wait for the lookup (Next 16 wants this or a Suspense placeholder).
export const instant = false;
export const metadata: Metadata = { title: "Your order", robots: { index: false } };

/** Customer tracking page. The token in the link is the only key (order_status in the migration). */
export default async function OrderPage({ params }: PageProps<"/order/[token]">) {
  await connection(); // per visit; Supabase reads the clock when it starts
  const { token } = await params;
  const [o] = await trackOrders([token]);
  if (!o) notFound();
  const done = isFinished(o.status);

  return (
    <div className="mx-auto grid max-w-lg gap-6 px-4 pt-24 pb-12 lg:max-w-5xl lg:grid-cols-[1fr_minmax(0,24rem)] lg:items-start lg:px-8">
      {/* Reload every 30 seconds until the order is finished. */}
      {!done && <meta httpEquiv="refresh" content="30" />}
      <div className="flex flex-col gap-5 rounded-lg border border-border bg-surface p-4 shadow-sm md:p-6">
        <h1 className="text-2xl font-bold text-gold">Order #{orderNumber(o.id)}</h1>
        <OrderSteps order={o} />
        {!done && <p className="text-sm text-muted-foreground">This page updates by itself.</p>}
        <a
          href={whatsappUrl(`Hi, I am asking about order #${orderNumber(o.id)}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center rounded-md border border-border px-4 font-semibold"
        >
          Ask the restaurant on WhatsApp
        </a>
        <Link
          href="/orders"
          className="inline-flex min-h-11 items-center justify-center text-gold underline"
        >
          My orders
        </Link>
      </div>
      <OrderAside status={o.status} />
    </div>
  );
}
