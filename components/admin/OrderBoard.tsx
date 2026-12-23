"use client";
import { ChevronDown, MapPin, MessageCircle, Phone, Receipt, StickyNote } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useTransition } from "react";
import { setOrderStatus } from "@/app/(admin)/admin/actions";
import { formatPkr } from "@/lib/menu-types";
import { orderNumber, STATUS, type OrderStatus } from "@/lib/orders";
import { tryAction } from "./try-action";
import { card, dangerBtn, goldBtn, plainBtn, primaryBtn } from "./ui";

export type Order = {
  id: number;
  status: OrderStatus;
  customer_name: string;
  phone: string;
  alt_phone: string | null;
  address: string;
  landmark: string | null;
  notes: string | null;
  total_pkr: number;
  receipt: string | null; // file in the private bucket; set = paid online
  created_at: string;
  items: { name: string; label: string; qty: number; price_pkr: number }[];
};

const BADGE: Record<OrderStatus, string> = {
  verifying: "bg-warning text-cream",
  new: "bg-red text-on-red",
  cooking: "bg-warning text-cream",
  on_the_way: "bg-gold text-on-gold",
  delivered: "bg-success text-on-red",
  cancelled: "bg-surface-raised text-muted-foreground",
};

const time = new Intl.DateTimeFormat("en-PK", {
  timeZone: "Asia/Karachi",
  day: "numeric",
  month: "short",
  hour: "numeric",
  minute: "2-digit",
});
const tz = { timeZone: "Asia/Karachi" } as const;
const clock = new Intl.DateTimeFormat("en-PK", { ...tz, hour: "numeric", minute: "2-digit" });
const day = new Intl.DateTimeFormat("en-PK", { ...tz, day: "numeric", month: "short" });
/** Short enough for the closed row: the time for today's orders, the date for older ones. */
const when = (iso: string) => {
  const d = new Date(iso);
  return day.format(d) === day.format(new Date()) ? clock.format(d) : day.format(d);
};

/** Pakistani 03xx number -> wa.me form (92...). */
const waNumber = (phone: string) => phone.replace(/[^\d]/g, "").replace(/^0092|^0(?=3)/, "92");

export function OrderBoard({
  orders,
  done,
  openCount,
}: {
  orders: Order[];
  done: boolean;
  openCount: number;
}) {
  const router = useRouter();
  // New orders appear by themselves: reload the list every 30 seconds.
  useEffect(() => {
    const t = setInterval(() => router.refresh(), 30_000);
    return () => clearInterval(t);
  }, [router]);
  useEffect(() => {
    document.title = openCount ? `(${openCount}) Orders | Admin` : "Orders | Admin";
  }, [openCount]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="mr-auto text-2xl font-bold text-gold">Orders</h1>
        <Link
          href="/admin"
          aria-current={!done ? "page" : undefined}
          className={!done ? goldBtn : plainBtn}
        >
          To do ({openCount})
        </Link>
        <Link
          href="/admin?show=done"
          aria-current={done ? "page" : undefined}
          className={done ? goldBtn : plainBtn}
        >
          Finished
        </Link>
      </div>
      <p className="text-muted-foreground">
        {done
          ? "Delivered and cancelled orders, newest first."
          : "Newest order first. This list updates by itself every 30 seconds."}
      </p>
      {orders.length === 0 ? (
        <p className={`${card} text-center text-lg`}>
          {done ? "No finished orders yet." : "No orders waiting. New orders will show up here."}
        </p>
      ) : (
        <ul className="grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
          {orders.map((o) => (
            <OrderCard key={o.id} order={o} />
          ))}
        </ul>
      )}
    </div>
  );
}

function OrderCard({ order: o }: { order: Order }) {
  const [pending, start] = useTransition();
  const step = STATUS[o.status];
  const verifying = o.status === "verifying";
  const count = o.items.reduce((n, it) => n + it.qty, 0);
  const move = (status: OrderStatus) =>
    start(async () => {
      const err = await tryAction(() => setOrderStatus(o.id, status));
      if (err) alert(err);
    });

  return (
    <li className={`${card} flex min-w-0 flex-col gap-3`} aria-busy={pending}>
      {/* Closed by default so many orders fit on a phone; a payment check opens itself to show the receipt. */}
      <details open={verifying} className="group">
        <summary className="flex cursor-pointer list-none flex-col gap-1 [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-2">
            <span className="text-lg font-bold">#{orderNumber(o.id)}</span>
            <span className="min-w-0 truncate font-semibold">{o.customer_name}</span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-sm font-semibold whitespace-nowrap ${BADGE[o.status]}`}
            >
              {step.label}
            </span>
            <span className="ml-auto text-sm whitespace-nowrap text-muted-foreground">
              {when(o.created_at)}
            </span>
          </span>
          <span className="flex items-center gap-2 text-muted-foreground">
            {count} {count === 1 ? "item" : "items"} ·{" "}
            <span className="font-semibold text-gold">{formatPkr(o.total_pkr)}</span> ·{" "}
            {o.receipt ? "online" : "cash"}
            {o.notes && <StickyNote aria-label="Has a note" className="size-4 text-cream" />}
            <ChevronDown
              aria-hidden
              className="ml-auto size-5 transition-transform group-open:rotate-180"
            />
          </span>
        </summary>

        <div className="mt-3 flex flex-col gap-3 border-t border-border pt-3">
          <p className="text-sm text-muted-foreground">{time.format(new Date(o.created_at))}</p>
          <ul className="flex flex-col gap-1">
            {o.items.map((it, i) => (
              <li key={i} className="flex justify-between gap-3">
                <span>
                  <strong>{it.qty} x</strong> {it.name}
                  {it.label && ` (${it.label})`}
                </span>
                <span className="text-muted-foreground">{formatPkr(it.qty * it.price_pkr)}</span>
              </li>
            ))}
          </ul>

          {o.receipt && (
            <a
              href={`/admin/receipt/${o.receipt}`}
              target="_blank"
              rel="noopener noreferrer"
              className={verifying ? "flex flex-col gap-2" : plainBtn}
            >
              {verifying ? (
                <>
                  <span className="rounded-md bg-surface-raised p-2">
                    Check that <strong>{formatPkr(o.total_pkr)}</strong> reached your account before
                    you confirm. Tap the receipt to enlarge it.
                  </span>
                  <Image
                    src={`/admin/receipt/${o.receipt}`}
                    alt={`Payment receipt for order #${orderNumber(o.id)}`}
                    width={400}
                    height={400}
                    unoptimized // private file: the image optimizer has no admin login
                    className="h-64 w-full rounded-md border border-border object-contain"
                  />
                </>
              ) : (
                <>
                  <Receipt aria-hidden className="size-4" /> View receipt
                </>
              )}
            </a>
          )}

          <p className="flex gap-2">
            <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-red" />
            <span>
              {o.address}
              {o.landmark && (
                <span className="block text-muted-foreground">Landmark: {o.landmark}</span>
              )}
            </span>
          </p>
          {o.notes && (
            <p className="rounded-md bg-surface-raised p-2">
              <strong>Note:</strong> {o.notes}
            </p>
          )}
          {o.alt_phone && <p className="text-muted-foreground">Other number: {o.alt_phone}</p>}

          <div className="grid grid-cols-2 gap-2">
            <a href={`tel:${o.phone.replace(/[\s-]/g, "")}`} className={plainBtn}>
              <Phone aria-hidden className="size-4" /> Call
            </a>
            <a
              href={`https://wa.me/${waNumber(o.phone)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={plainBtn}
            >
              <MessageCircle aria-hidden className="size-4" /> WhatsApp
            </a>
          </div>

          {step.next && (
            <button
              type="button"
              disabled={pending}
              onClick={() => confirm(`Cancel order #${orderNumber(o.id)}?`) && move("cancelled")}
              className={dangerBtn}
            >
              Cancel order
            </button>
          )}
        </div>
      </details>

      {/* The next step stays outside the fold: the everyday tap needs no opening. */}
      {step.next && (
        <button
          type="button"
          disabled={pending}
          onClick={() => move(step.next!)}
          className={primaryBtn}
        >
          {pending ? "Saving…" : step.action}
        </button>
      )}
      {o.status === "cancelled" && (
        <button
          type="button"
          disabled={pending}
          onClick={() => move(o.receipt ? "verifying" : "new")} // an online payment is checked again
          className={plainBtn}
        >
          Undo cancel
        </button>
      )}
    </li>
  );
}
