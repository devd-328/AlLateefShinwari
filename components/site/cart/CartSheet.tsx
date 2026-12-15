"use client";
import Link from "next/link";
import { ShoppingBag, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { cart, cartCount, cartTotal, lineName, useCart, type CartLine } from "@/lib/cart";
import { formatPkr } from "@/lib/menu-types";
import { AddToCart } from "./AddToCart";

type Suggestion = Omit<CartLine, "qty">;

const primary =
  "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-red px-4 text-base font-semibold text-on-red transition-colors duration-(--duration-fast) ease-standard hover:bg-red-hover";
/** Bottom sheet on phones, right drawer on desktop. Checkout is its own page (/checkout, D043). */
export function CartSheet({ suggestions }: { suggestions: Suggestion[] }) {
  const { lines, open } = useCart();
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const close = () => cart.setOpen(false);

  const picks = suggestions.filter((s) => !lines.some((l) => l.id === s.id)).slice(0, 4);
  const total = cartTotal(lines);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="cart-title"
      onClose={close}
      onClick={(e) => e.target === dialog.current && close()} // backdrop tap
      className="m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-hidden rounded-t-lg border border-border bg-surface p-0 text-cream shadow-lg backdrop:bg-scrim md:mt-0 md:ml-auto md:h-dvh md:max-h-none md:w-[440px] md:rounded-none md:border-y-0 md:border-r-0"
    >
      <div className="flex max-h-[92dvh] flex-col md:h-dvh md:max-h-none">
        <header className="flex items-center gap-2 border-b border-border px-4 py-2">
          <h2 id="cart-title" className="font-display text-xl font-bold text-gold">
            Your cart
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label="Close cart"
            className="ml-auto inline-flex size-11 items-center justify-center rounded-md text-cream hover:text-gold"
          >
            <X aria-hidden className="size-5" />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="flex flex-col items-center gap-4 px-6 py-12 text-center">
            <ShoppingBag aria-hidden className="size-12 text-muted-foreground" />
            <p className="text-lg font-semibold">Your cart is empty</p>
            <p className="text-muted-foreground">Add dishes from the menu to start an order.</p>
            <Link href="/#menu" onClick={close} className={primary}>
              Browse the menu
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto overscroll-contain">
              <ul aria-label="Items in your cart" className="divide-y divide-border px-4">
                {lines.map((l) => (
                  <li key={l.id} className="flex items-center gap-3 py-3">
                    <div className="flex min-w-0 flex-1 flex-col">
                      <span className="font-semibold">{lineName(l)}</span>
                      <span className="text-sm text-muted-foreground">
                        {formatPkr(l.price)} each
                      </span>
                      {l.note && <span className="text-sm break-words">Note: {l.note}</span>}
                    </div>
                    <AddToCart line={l} />
                  </li>
                ))}
              </ul>

              {picks.length > 0 && (
                <section aria-labelledby="suggest-title" className="border-t border-border py-4">
                  <h3 id="suggest-title" className="px-4 pb-3 font-semibold text-cream">
                    Complete your meal
                  </h3>
                  <ul className="flex [scrollbar-width:none] gap-3 overflow-x-auto px-4 pb-1">
                    {picks.map((s) => (
                      <li
                        key={s.id}
                        className="flex w-36 shrink-0 flex-col justify-between gap-2 rounded-lg border border-border bg-surface-raised p-3"
                      >
                        <span className="text-sm font-semibold">{lineName(s)}</span>
                        <span className="text-sm text-gold">{formatPkr(s.price)}</span>
                        <AddToCart line={s} compact />
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
            <footer className="flex flex-col gap-3 border-t border-border p-4">
              <div className="flex justify-between text-lg font-semibold">
                <span>Total ({cartCount(lines)} items)</span>
                <span className="text-gold">{formatPkr(total)}</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Cash on delivery. Delivery charges, if any, are confirmed by the restaurant.
              </p>
              <Link href="/checkout" onClick={close} className={primary}>
                Checkout
              </Link>
            </footer>
          </>
        )}
      </div>
    </dialog>
  );
}
