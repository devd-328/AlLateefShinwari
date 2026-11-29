import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { card, Loading, NotConnected, plainBtn } from "@/components/admin/ui";
import { formatPkr } from "@/lib/menu-types";
import { requireStaff } from "@/lib/supabase/admin";

export const metadata: Metadata = { title: "Monthly report" };

type Report = {
  orders: number;
  sales: number;
  cancelled: number;
  days: { day: string; orders: number; sales: number }[];
  items: { name: string; label: string; qty: number; sales: number }[];
};

export default function ReportPage({ searchParams }: PageProps<"/admin/report">) {
  return (
    <Suspense fallback={<Loading />}>
      <MonthReport searchParams={searchParams} />
    </Suspense>
  );
}

/** "2026-11" shifted by n months. */
function shift(month: string, n: number) {
  const [y, m] = month.split("-").map(Number);
  const d = new Date(Date.UTC(y, m - 1 + n, 1));
  return d.toISOString().slice(0, 7);
}

async function MonthReport({ searchParams }: Pick<PageProps<"/admin/report">, "searchParams">) {
  const supabase = await requireStaff();
  if (!supabase) return <NotConnected />;
  // en-CA formats as YYYY-MM-DD; Karachi time so the month flips at local midnight.
  const thisMonth = new Date()
    .toLocaleDateString("en-CA", { timeZone: "Asia/Karachi" })
    .slice(0, 7);
  const asked = String((await searchParams).month ?? "");
  const month = /^\d{4}-(0[1-9]|1[0-2])$/.test(asked) && asked <= thisMonth ? asked : thisMonth;

  const { data, error } = await supabase.rpc("sales_report", { month: `${month}-01` });
  if (error) throw new Error(error.message);
  const r = data as Report;

  const [y, m] = month.split("-").map(Number);
  const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const byDay = new Map(r.days.map((d) => [Number(d.day.slice(8, 10)), d]));
  const maxDay = Math.max(1, ...r.days.map((d) => d.sales));
  const title = new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-PK", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const best = r.items.slice(0, 15);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="mr-auto text-2xl font-bold text-gold">Report for {title}</h1>
        <Link href={`/admin/report?month=${shift(month, -1)}`} className={plainBtn}>
          <ChevronLeft aria-hidden className="size-5" /> Previous month
        </Link>
        {month < thisMonth && (
          <Link href={`/admin/report?month=${shift(month, 1)}`} className={plainBtn}>
            Next month <ChevronRight aria-hidden className="size-5" />
          </Link>
        )}
      </div>

      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Total sales" value={formatPkr(r.sales)} />
        <Stat label="Orders" value={String(r.orders)} />
        <Stat
          label="Average order"
          value={formatPkr(r.orders ? Math.round(r.sales / r.orders) : 0)}
        />
        <Stat label="Cancelled orders" value={String(r.cancelled)} />
      </dl>
      <p className="text-muted-foreground">
        Cancelled orders are not counted in sales. Days and months use Karachi time.
      </p>

      <section className={`${card} flex flex-col gap-3`}>
        <h2 className="text-xl font-bold">Sales each day</h2>
        {r.orders === 0 ? (
          <p className="text-muted-foreground">No orders this month yet.</p>
        ) : (
          <>
            <div aria-hidden className="flex h-48 items-end gap-0.5 border-b border-border">
              {Array.from({ length: daysInMonth }, (_, i) => {
                const d = byDay.get(i + 1);
                return (
                  <div
                    key={i}
                    title={`${i + 1} ${title}: ${d ? `${formatPkr(d.sales)}, ${d.orders} orders` : "no orders"}`}
                    className="flex h-full flex-1 items-end hover:bg-surface-raised"
                  >
                    {d && (
                      <div
                        className="w-full rounded-t-sm bg-gold"
                        style={{ height: `${Math.max(2, (d.sales / maxDay) * 100)}%` }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
            <div aria-hidden className="flex justify-between text-sm text-muted-foreground">
              <span>1st</span>
              <span>{daysInMonth}th</span>
            </div>
            <details>
              <summary className="min-h-11 cursor-pointer py-2 font-semibold text-gold">
                Show day by day as a list
              </summary>
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border">
                    <th className="py-2">Day</th>
                    <th className="py-2 text-right">Orders</th>
                    <th className="py-2 text-right">Sales</th>
                  </tr>
                </thead>
                <tbody>
                  {r.days.map((d) => (
                    <tr key={d.day} className="border-b border-border">
                      <td className="py-2">{Number(d.day.slice(8, 10))}</td>
                      <td className="py-2 text-right">{d.orders}</td>
                      <td className="py-2 text-right">{formatPkr(d.sales)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>
          </>
        )}
      </section>

      <section className={`${card} flex flex-col gap-3`}>
        <h2 className="text-xl font-bold">Best selling dishes</h2>
        {best.length === 0 ? (
          <p className="text-muted-foreground">Nothing sold this month yet.</p>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border">
                <th className="py-2">Dish</th>
                <th className="py-2 text-right">Sold</th>
                <th className="py-2 text-right">Sales</th>
              </tr>
            </thead>
            <tbody>
              {best.map((it) => (
                <tr key={`${it.name}|${it.label}`} className="border-b border-border">
                  <td className="py-2">
                    {it.name}
                    {it.label && <span className="text-muted-foreground"> ({it.label})</span>}
                  </td>
                  <td className="py-2 text-right">{it.qty}</td>
                  <td className="py-2 text-right">{formatPkr(it.sales)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className={`${card} flex flex-col gap-1`}>
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-2xl font-bold md:text-3xl">{value}</dd>
    </div>
  );
}
