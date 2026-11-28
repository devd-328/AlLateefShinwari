"use client";
import { Minus, Plus } from "lucide-react";
import { cart, lineName, useCartQty, type CartLine } from "@/lib/cart";

const btn =
  "inline-flex size-11 items-center justify-center rounded-md transition-colors duration-(--duration-fast) ease-standard";

/** "Add" button that turns into a - qty + stepper once the line is in the cart. */
export function AddToCart({
  line,
  compact = false,
}: {
  line: Omit<CartLine, "qty">;
  compact?: boolean;
}) {
  const qty = useCartQty(line.id);
  const name = lineName(line);

  if (qty === 0) {
    return (
      <button
        type="button"
        onClick={() => cart.add(line)}
        aria-label={`Add ${name} to cart`}
        className={`inline-flex min-h-11 items-center justify-center gap-1 rounded-md bg-gold font-semibold text-on-gold transition-colors duration-(--duration-fast) ease-standard hover:bg-gold-hover active:bg-gold-pressed ${compact ? "px-3 text-sm" : "px-4 text-sm"}`}
      >
        <Plus aria-hidden className="size-4" />
        Add
      </button>
    );
  }
  return (
    <div
      role="group"
      aria-label={`${name} quantity`}
      className="inline-flex items-center rounded-md border border-gold bg-surface-raised"
    >
      <button
        type="button"
        onClick={() => cart.setQty(line.id, qty - 1)}
        aria-label={qty === 1 ? `Remove ${name}` : `One less ${name}`}
        className={`${btn} text-gold hover:bg-surface`}
      >
        <Minus aria-hidden className="size-4" />
      </button>
      <span
        aria-live="polite"
        className="min-w-6 text-center font-semibold text-cream tabular-nums"
      >
        {qty}
      </span>
      <button
        type="button"
        onClick={() => cart.add(line)}
        aria-label={`One more ${name}`}
        className={`${btn} text-gold hover:bg-surface`}
      >
        <Plus aria-hidden className="size-4" />
      </button>
    </div>
  );
}
