import { Bike, CheckCircle2, ChefHat, ClipboardCheck, Clock, XCircle } from "lucide-react";
import { formatPkr } from "@/lib/menu-types";
import { orderNumber, type OrderStatus } from "@/lib/orders";
import type { Tracked } from "@/app/(site)/order/actions";
import { DishThumb } from "../cart/DishThumb";

const STEPS = [
  { status: "new", label: "Order received", Icon: ClipboardCheck },
  { status: "cooking", label: "Cooking", Icon: ChefHat },
  { status: "on_the_way", label: "On the way", Icon: Bike },
  { status: "delivered", label: "Delivered", Icon: CheckCircle2 },
] as const;
// Online payments only, and only until the restaurant confirms the money arrived.
const VERIFYING = { status: "verifying", label: "Verifying payment", Icon: Clock } as const;

export const isFinished = (s: OrderStatus) => s === "delivered" || s === "cancelled";

// What the customer reads under the tracker. Copy is [ASSUMED] (brain/15).
const NOW: Partial<Record<OrderStatus, string>> = {
  verifying: "We are checking your payment.",
  new: "The restaurant has your order.",
  cooking: "Your food is being cooked fresh.",
  on_the_way: "Your rider is on the way to you.",
  delivered: "Delivered. Enjoy your meal!",
};

/** Delivery rider on a bike, drawn in a 64x48 box. Wheels turn when riding. Also used by StatusScene. */
export function RiderArt({ riding }: { riding: boolean }) {
  const wheel = (cx: number) => (
    <g className={riding ? "ride-spin" : undefined}>
      <circle cx={cx} cy="38" r="7" className="fill-bg stroke-cream" strokeWidth="2.5" />
      <path
        d={`M${cx - 7} 38h14M${cx} 31v14`}
        className="stroke-muted-foreground"
        strokeWidth="1"
      />
    </g>
  );
  return (
    <>
      {wheel(14)}
      {wheel(50)}
      {/* delivery box */}
      <rect x="2" y="12" width="18" height="15" rx="2" className="fill-red" />
      <path d="M2 18h18" className="stroke-gold" strokeWidth="2" />
      {/* bike body, fork and handlebar */}
      <path d="M8 31q0-4 5-4h22l6 4h10q3 0 2 3l-1 2H17q-6 0-9-5z" className="fill-gold" />
      <path
        d="M50 38l-5-22m-3 0h7"
        className="stroke-cream"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* rider */}
      <path
        d="M31 12l-3 13 8 3v7M31 15l13 2"
        className="stroke-red"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="33" cy="7" r="5" className="fill-red" />
      <path d="M33 4a4 4 0 0 1 4 4h-4z" className="fill-cream" />
    </>
  );
}

/** Rider for the progress road. Bobs while the order is moving (off for reduced motion). */
function Rider({ moving, riding }: { moving: boolean; riding: boolean }) {
  return (
    <svg viewBox="0 0 64 48" aria-hidden className={`h-16 w-20 ${moving ? "ride-bob" : ""}`}>
      <RiderArt riding={riding} />
    </svg>
  );
}

/** Customer view of one order: rider tracker, items with photos, total. Used by /order/<token> and /orders. */
export function OrderSteps({ order: o }: { order: Tracked }) {
  const steps = o.status === "verifying" ? [VERIFYING, ...STEPS] : STEPS;
  const at = Math.max(
    0,
    steps.findIndex((s) => s.status === o.status),
  );
  const n = steps.length;
  const edge = `${50 / n}%`; // dots sit in the middle of each label column
  const spot = `${((at + 0.5) / n) * 100}%`;
  return (
    <>
      {o.status === "cancelled" ? (
        <p className="flex items-center gap-3 rounded-md bg-surface-raised p-3 text-lg font-semibold">
          <XCircle aria-hidden className="size-8 shrink-0 text-danger" />
          This order was cancelled.
        </p>
      ) : (
        <div className="flex flex-col gap-4 rounded-lg bg-surface-raised p-4">
          <div>
            <p className="text-2xl font-bold text-cream">{steps[at].label}</p>
            <p className="text-muted-foreground">{NOW[o.status]}</p>
          </div>
          <div className="relative pt-16">
            <div
              className="absolute top-0 -translate-x-1/2 transition-[left] duration-(--duration-scene) ease-emphasized"
              style={{ left: spot }}
            >
              <Rider moving={!isFinished(o.status)} riding={o.status === "on_the_way"} />
            </div>
            <div
              className="absolute top-[4.9375rem] h-1.5 rounded-full bg-border"
              style={{ left: edge, right: edge }}
            >
              <div
                className="h-full rounded-full bg-red transition-[width] duration-(--duration-scene) ease-emphasized"
                style={{ width: `${(at / (n - 1)) * 100}%` }}
              />
            </div>
            <ol
              aria-label={`Order #${orderNumber(o.id)} progress`}
              className="relative grid"
              style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
            >
              {steps.map(({ status, label, Icon }, i) => (
                <li
                  key={status}
                  aria-current={i === at ? "step" : undefined}
                  className={`flex flex-col items-center gap-2 text-center text-xs leading-tight sm:text-sm ${i <= at ? "font-semibold text-cream" : "text-muted-foreground"}`}
                >
                  <span
                    className={`flex size-9 items-center justify-center rounded-full ${i <= at ? "bg-red text-on-red" : "border border-border bg-surface"}`}
                  >
                    <Icon aria-hidden className="size-4" />
                  </span>
                  {label}
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
      <ul className="flex flex-col gap-3 border-t border-border pt-4">
        {o.items.map((it, i) => (
          <li key={i} className="flex items-center gap-3">
            <DishThumb src={it.image} className="size-12" />
            <span>
              <strong>{it.qty} x</strong> {it.name}
              {it.label && ` (${it.label})`}
            </span>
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
