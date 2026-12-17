import { Bike, CheckCircle2, ChefHat, ClipboardCheck, Clock, XCircle } from "lucide-react";
import { formatPkr } from "@/lib/menu-types";
import type { OrderStatus } from "@/lib/orders";
import type { Tracked } from "@/app/(site)/order/actions";

const STEPS = [
  { status: "new", label: "Order received", Icon: ClipboardCheck },
  { status: "cooking", label: "Cooking", Icon: ChefHat },
  { status: "on_the_way", label: "On the way", Icon: Bike },
  { status: "delivered", label: "Delivered", Icon: CheckCircle2 },
] as const;
// Online payments only, and only until the restaurant confirms the money arrived.
const VERIFYING = { status: "verifying", label: "Verifying payment", Icon: Clock } as const;

export const isFinished = (s: OrderStatus) => s === "delivered" || s === "cancelled";

/** Customer view of one order: progress steps, items, total. Used by /order/<token> and /orders. */
export function OrderSteps({ order: o }: { order: Tracked }) {
  const steps = o.status === "verifying" ? [VERIFYING, ...STEPS] : STEPS;
  const at = steps.findIndex((s) => s.status === o.status);
  return (
    <>
      {o.status === "cancelled" ? (
        <p className="flex items-center gap-3 rounded-md bg-surface-raised p-3 text-lg font-semibold">
          <XCircle aria-hidden className="size-8 shrink-0 text-danger" />
          This order was cancelled.
        </p>
      ) : (
        <ol aria-label={`Order #${o.id} progress`} className="flex flex-col gap-3">
          {steps.map(({ status, label, Icon }, i) => (
            <li
              key={status}
              aria-current={i === at ? "step" : undefined}
              className={`flex items-center gap-3 text-lg ${i <= at ? "font-semibold text-cream" : "text-muted-foreground"}`}
            >
              <span
                className={`flex size-10 shrink-0 items-center justify-center rounded-full ${i <= at ? "bg-red text-on-red" : "border border-border"}`}
              >
                <Icon aria-hidden className="size-5" />
              </span>
              {label}
              {i === at && !isFinished(o.status) && <span className="text-sm text-gold">Now</span>}
            </li>
          ))}
        </ol>
      )}
      <ul className="flex flex-col gap-1 border-t border-border pt-4">
        {o.items.map((it, i) => (
          <li key={i}>
            <strong>{it.qty} x</strong> {it.name}
            {it.label && ` (${it.label})`}
          </li>
        ))}
        <li className="flex justify-between pt-2 text-lg font-bold">
          <span>Total ({o.online ? "online" : "cash"})</span>
          <span className="text-gold">{formatPkr(o.total_pkr)}</span>
        </li>
      </ul>
    </>
  );
}
