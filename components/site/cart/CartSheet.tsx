"use client";
import { ArrowLeft, CheckCircle2, ShoppingBag, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  PK_MOBILE,
  cart,
  cartCount,
  cartTotal,
  lineName,
  normalizePhone,
  orderMessage,
  useCart,
  type CartLine,
  type Customer,
} from "@/lib/cart";
import { formatPkr } from "@/lib/menu-types";
import { whatsappUrl } from "@/lib/site";
import { AddToCart } from "./AddToCart";

type Suggestion = Omit<CartLine, "qty">;
type Step = "cart" | "checkout" | "sent";
type Errors = Partial<Record<keyof Customer, string>>;

const primary =
  "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-red px-4 text-base font-semibold text-on-red transition-colors duration-(--duration-fast) ease-standard hover:bg-red-hover";
const field =
  "w-full rounded-md border border-border bg-bg px-3 py-3 text-base text-cream placeholder:text-muted-foreground aria-invalid:border-danger";

export function validate(c: Customer): Errors {
  const e: Errors = {};
  if (c.name.trim().length < 2) e.name = "Please enter your name.";
  if (!PK_MOBILE.test(normalizePhone(c.phone)))
    e.phone = "Enter a mobile number like 0300 1234567.";
  if (c.address.trim().length < 10) e.address = "Please enter your full delivery address.";
  return e;
}

/** Bottom sheet on phones, right drawer on desktop. Cart, then COD details, then the WhatsApp hand-off. */
export function CartSheet({ suggestions }: { suggestions: Suggestion[] }) {
  const { lines, open } = useCart();
  const dialog = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState<Step>("cart");
  const [errors, setErrors] = useState<Errors>({});
  const [sentUrl, setSentUrl] = useState("");

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const close = () => {
    cart.setOpen(false);
    if (step === "sent") setStep("cart");
  };

  const picks = suggestions.filter((s) => !lines.some((l) => l.id === s.id)).slice(0, 4);
  const total = cartTotal(lines);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const c: Customer = {
      name: String(f.get("name") ?? "").trim(),
      phone: String(f.get("phone") ?? "").trim(),
      address: String(f.get("address") ?? "").trim(),
      notes: String(f.get("notes") ?? "").trim(),
    };
    const errs = validate(c);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const url = whatsappUrl(orderMessage(lines, c));
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
    cart.clear();
    setStep("sent");
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="cart-title"
      data-lenis-prevent
      onClose={close}
      onClick={(e) => e.target === dialog.current && close()} // backdrop tap
      className="m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-hidden rounded-t-lg border border-border bg-surface p-0 text-cream shadow-lg backdrop:bg-bg/80 md:mt-0 md:ml-auto md:h-dvh md:max-h-none md:w-[440px] md:rounded-none md:border-y-0 md:border-r-0"
    >
      <div className="flex max-h-[92dvh] flex-col md:h-dvh md:max-h-none">
        <header className="flex items-center gap-2 border-b border-border px-4 py-2">
          {step === "checkout" && (
            <button
              type="button"
              onClick={() => setStep("cart")}
              aria-label="Back to cart"
              className="inline-flex size-11 items-center justify-center rounded-md text-cream hover:text-gold"
            >
              <ArrowLeft aria-hidden className="size-5" />
            </button>
          )}
          <h2 id="cart-title" className="font-display text-xl font-bold text-gold">
            {step === "checkout"
              ? "Delivery details"
              : step === "sent"
                ? "Order sent"
                : "Your cart"}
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

        {step === "sent" ? (
          <div className="flex flex-col items-center gap-4 overflow-y-auto px-6 py-10 text-center">
            <CheckCircle2 aria-hidden className="size-12 text-success" />
            <p className="text-lg font-semibold">Your order is ready in WhatsApp.</p>
            <p className="text-muted-foreground">
              Tap <strong className="text-cream">Send</strong> in WhatsApp so the restaurant gets
              it. Pay cash when your food arrives.
            </p>
            <a href={sentUrl} target="_blank" rel="noopener noreferrer" className={primary}>
              WhatsApp did not open? Tap here
            </a>
            <button type="button" onClick={close} className="min-h-11 text-gold underline">
              Back to menu
            </button>
          </div>
        ) : lines.length === 0 ? (
          <div className="flex flex-col items-center gap-4 px-6 py-12 text-center">
            <ShoppingBag aria-hidden className="size-12 text-muted-foreground" />
            <p className="text-lg font-semibold">Your cart is empty</p>
            <p className="text-muted-foreground">Add dishes from the menu to start an order.</p>
            <button type="button" onClick={close} className={primary}>
              Browse the menu
            </button>
          </div>
        ) : step === "cart" ? (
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
              <button type="button" onClick={() => setStep("checkout")} className={primary}>
                Checkout
              </button>
            </footer>
          </>
        ) : (
          <form noValidate onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
            <div className="flex flex-1 flex-col gap-4 overflow-y-auto overscroll-contain p-4">
              <Field label="Full name" name="name" error={errors.name}>
                {(p) => <input {...p} name="name" autoComplete="name" className={field} />}
              </Field>
              <Field label="Mobile number" name="phone" error={errors.phone}>
                {(p) => (
                  <input
                    {...p}
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="0300 1234567"
                    className={field}
                  />
                )}
              </Field>
              <Field label="Delivery address" name="address" error={errors.address}>
                {(p) => (
                  <textarea
                    {...p}
                    name="address"
                    rows={3}
                    autoComplete="street-address"
                    placeholder="House, street, block, area"
                    className={field}
                  />
                )}
              </Field>
              <Field label="Notes (optional)" name="notes">
                {(p) => (
                  <input
                    {...p}
                    name="notes"
                    placeholder="Less spicy, extra raita, landmark"
                    className={field}
                  />
                )}
              </Field>
              <div className="rounded-md border border-border bg-surface-raised p-3 text-sm">
                <p className="font-semibold text-cream">Payment: Cash on delivery</p>
                <p className="text-muted-foreground">
                  Your order opens in WhatsApp, addressed to the restaurant. Tap Send there to place
                  it.
                </p>
              </div>
            </div>
            <footer className="flex flex-col gap-3 border-t border-border p-4">
              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span className="text-gold">{formatPkr(total)}</span>
              </div>
              <button type="submit" className={primary}>
                Place order on WhatsApp
              </button>
            </footer>
          </form>
        )}
      </div>
    </dialog>
  );
}

type FieldProps = { id: string; "aria-invalid": boolean; "aria-describedby"?: string };

function Field({
  label,
  name,
  error,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  children: (p: FieldProps) => React.ReactNode;
}) {
  const id = `co-${name}`;
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-semibold text-cream">
        {label}
      </label>
      {children({
        id,
        "aria-invalid": !!error,
        "aria-describedby": error ? `${id}-err` : undefined,
      })}
      {error && (
        <p id={`${id}-err`} className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
