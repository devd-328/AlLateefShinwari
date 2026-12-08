"use client";
import { ShoppingBag } from "lucide-react";
import { usePathname } from "next/navigation";
import { cart, cartCount, cartTotal, useCart } from "@/lib/cart";
import { formatPkr } from "@/lib/menu-types";

/** Navbar cart button with an item count badge. */
export function CartButton() {
  const { lines } = useCart();
  const onCheckout = usePathname() === "/checkout";
  const n = cartCount(lines);
  return (
    <button
      type="button"
      // The cart sheet lives on the home page; on /checkout the order summary is the cart.
      onClick={() =>
        onCheckout ? document.getElementById("order")?.scrollIntoView() : cart.setOpen(true)
      }
      aria-label={`Open cart, ${n} ${n === 1 ? "item" : "items"}`}
      data-cart-target="nav"
      className="relative inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md bg-red px-3 text-sm font-semibold text-on-red transition-colors duration-(--duration-fast) hover:bg-red-hover md:px-4"
    >
      <ShoppingBag aria-hidden className="size-5" />
      <span className="hidden sm:inline">Cart</span>
      {n > 0 && (
        <span
          key={n} // remount on every change so the pop plays
          className="cart-pop inline-flex min-w-5 items-center justify-center rounded-full bg-gold px-1 text-xs text-on-gold tabular-nums"
        >
          {n}
        </span>
      )}
    </button>
  );
}

/** App-style bar pinned to the bottom while the cart has items, plus a spacer so it never covers the footer. */
export function CartBar() {
  const { lines, open } = useCart();
  const onCheckout = usePathname() === "/checkout";
  if (lines.length === 0 || onCheckout) return null;
  const n = cartCount(lines);
  return (
    <>
      <div aria-hidden className="h-24" />
      {!open && (
        <div className="fixed inset-x-0 bottom-0 z-30 px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={() => cart.setOpen(true)}
            data-cart-target="bar"
            className="mx-auto flex min-h-14 w-full max-w-md items-center gap-3 rounded-lg bg-red px-4 text-on-red shadow-lg transition-colors duration-(--duration-fast) hover:bg-red-hover"
          >
            <span
              key={n}
              className="cart-pop inline-flex size-8 items-center justify-center rounded-full bg-gold text-sm font-bold text-on-gold tabular-nums"
            >
              {n}
            </span>
            <span className="font-semibold">View cart</span>
            <span className="ml-auto font-semibold tabular-nums">
              {formatPkr(cartTotal(lines))}
            </span>
          </button>
        </div>
      )}
    </>
  );
}
