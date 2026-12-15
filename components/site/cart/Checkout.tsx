"use client";
import Link from "next/link";
import { ArrowLeft, Bike, CheckCircle2, ShoppingBag } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import {
  PK_MOBILE,
  cart,
  cartCount,
  cartTotal,
  lineName,
  normalizePhone,
  orderMessage,
  orderNotes,
  useCart,
  type Customer,
} from "@/lib/cart";
import { formatPkr } from "@/lib/menu-types";
import { whatsappUrl } from "@/lib/site";
import { placeOrder } from "@/app/(site)/checkout/actions";
import { saveMyOrder } from "@/lib/my-orders";
import { AddToCart } from "./AddToCart";

type Errors = Partial<Record<keyof Customer, string>>;

const primary =
  "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-red px-4 text-base font-semibold text-on-red transition-colors duration-(--duration-fast) ease-standard hover:bg-red-hover";
const field =
  "w-full rounded-md border border-border bg-bg px-3 py-3 text-base text-cream placeholder:text-muted-foreground aria-invalid:border-danger";
const card = "rounded-lg border border-border bg-surface p-4 shadow-sm md:p-6";

export function validate(c: Customer): Errors {
  const e: Errors = {};
  if (c.name.trim().length < 2) e.name = "Please enter your name.";
  if (!PK_MOBILE.test(normalizePhone(c.phone)))
    e.phone = "Enter a mobile number like 0300 1234567.";
  if (c.altPhone && !PK_MOBILE.test(normalizePhone(c.altPhone)))
    e.altPhone = "Enter a mobile number like 0300 1234567, or leave it empty.";
  if (c.address.trim().length < 10) e.address = "Please enter your full delivery address.";
  return e;
}

// The cart lives in localStorage, so the server render cannot know it; wait for the client.
const useHydrated = () =>
  useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

/** Separate checkout page (D043): details form on the left, order summary on the right; stacked on phones. */
export function Checkout() {
  const { lines } = useCart();
  const hydrated = useHydrated();
  const [errors, setErrors] = useState<Errors>({});
  const [sentUrl, setSentUrl] = useState("");
  const [trackUrl, setTrackUrl] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: keyof Customer) => String(f.get(k) ?? "").trim();
    const c: Customer = {
      name: get("name"),
      phone: get("phone"),
      altPhone: get("altPhone"),
      address: get("address"),
      landmark: get("landmark"),
      notes: get("notes"),
    };
    const errs = validate(c);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    // Open the tab now, inside the tap, or the browser blocks it once we wait for the save.
    const popup = window.open("", "_blank");
    setSending(true);
    const order = await placeOrder(lines, { ...c, notes: orderNotes(lines, c.notes) }).catch(
      () => null,
    );
    if (order) saveMyOrder(order.token);
    const track = order ? `${location.origin}/order/${order.token}` : "";
    const url = whatsappUrl(orderMessage(lines, c, order?.id, track));
    if (popup) {
      popup.opener = null;
      popup.location.href = url;
    } else window.open(url, "_blank", "noopener,noreferrer");
    setSending(false);
    setSentUrl(url);
    setTrackUrl(track);
    cart.clear();
    window.scrollTo(0, 0); // the confirmation replaces the form; show it from the top
  }

  if (!hydrated) return <div className="min-h-[60dvh]" />;

  if (sentUrl)
    return (
      <div className={`${card} mx-auto flex max-w-lg flex-col items-center gap-4 text-center`}>
        <CheckCircle2 aria-hidden className="size-12 text-success" />
        <h1 className="text-2xl font-bold text-gold">Order sent</h1>
        <p className="text-lg font-semibold">Your order is ready in WhatsApp.</p>
        <p className="text-muted-foreground">
          Tap <strong className="text-cream">Send</strong> in WhatsApp so the restaurant gets it.
          Pay cash when your food arrives.
        </p>
        <a href={sentUrl} target="_blank" rel="noopener noreferrer" className={primary}>
          WhatsApp did not open? Tap here
        </a>
        {trackUrl && (
          <Link href={trackUrl} className="inline-flex min-h-11 items-center text-gold underline">
            Track your order
          </Link>
        )}
        {trackUrl && (
          <Link href="/orders" className="inline-flex min-h-11 items-center text-gold underline">
            My orders
          </Link>
        )}
        <Link href="/#menu" className="inline-flex min-h-11 items-center text-gold underline">
          Back to menu
        </Link>
      </div>
    );

  const total = cartTotal(lines);
  const empty = lines.length === 0;

  return (
    <form
      noValidate
      onSubmit={submit}
      className="grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]"
    >
      <div className={`${card} flex flex-col gap-5`}>
        <h1 className="text-2xl font-bold text-gold">Checkout</h1>
        <div className="flex items-center gap-3 rounded-md border border-border bg-surface-raised p-3">
          <Bike aria-hidden className="size-8 shrink-0 text-red" />
          <div className="text-sm">
            <p className="font-semibold text-cream">
              This is a{" "}
              <span className="rounded-full bg-red px-2 py-0.5 text-on-red">Delivery order</span>
            </p>
            <p className="text-muted-foreground">Just one last step: enter your details.</p>
          </div>
        </div>

        <Field label="Full name" name="name" required error={errors.name}>
          {(p) => <input {...p} autoComplete="name" placeholder="Your name" className={field} />}
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Mobile number" name="phone" required error={errors.phone}>
            {(p) => (
              <input
                {...p}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="0300 1234567"
                className={field}
              />
            )}
          </Field>
          <Field label="Alternate mobile number" name="altPhone" error={errors.altPhone}>
            {(p) => (
              <input
                {...p}
                type="tel"
                inputMode="tel"
                placeholder="0300 1234567"
                className={field}
              />
            )}
          </Field>
        </div>
        <Field label="Delivery address" name="address" required error={errors.address}>
          {(p) => (
            <textarea
              {...p}
              rows={3}
              autoComplete="street-address"
              placeholder="House, street, block, area"
              className={field}
            />
          )}
        </Field>
        <Field label="Nearest landmark" name="landmark">
          {(p) => <input {...p} placeholder="Any well-known place nearby" className={field} />}
        </Field>
        <Field label="Delivery instructions" name="notes">
          {(p) => (
            <input {...p} placeholder="Less spicy, extra raita, gate code" className={field} />
          )}
        </Field>

        <div className="flex flex-col gap-1 border-t border-border pt-5">
          <h2 className="font-body text-sm font-semibold text-cream">Payment</h2>
          <p className="rounded-md border border-gold bg-surface-raised p-3 text-sm">
            <span className="font-semibold text-cream">Cash on delivery.</span>{" "}
            <span className="text-muted-foreground">
              Your order opens in WhatsApp, addressed to the restaurant. Tap Send there to place it.
            </span>
          </p>
        </div>
      </div>

      <aside
        id="order"
        aria-labelledby="order-title"
        className={`${card} flex flex-col gap-4 md:sticky md:top-20`}
      >
        <h2
          id="order-title"
          className="font-body text-sm font-bold tracking-widest text-cream uppercase"
        >
          Your order
        </h2>
        {empty ? (
          <div className="flex flex-col items-center gap-2 rounded-md border border-dashed border-border px-4 py-10 text-center">
            <ShoppingBag aria-hidden className="size-10 text-muted-foreground" />
            <p className="font-semibold">No items added yet</p>
            <p className="text-sm text-muted-foreground">Add dishes from the menu to continue.</p>
          </div>
        ) : (
          <>
            <ul aria-label="Items in your order" className="divide-y divide-border">
              {lines.map((l) => (
                <li key={l.id} className="flex items-center gap-3 py-3">
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="font-semibold">{lineName(l)}</span>
                    <span className="text-sm text-muted-foreground">{formatPkr(l.price)} each</span>
                    {l.note && <span className="text-sm break-words">Note: {l.note}</span>}
                  </div>
                  <AddToCart line={l} />
                </li>
              ))}
            </ul>
            <div className="flex justify-between border-t border-border pt-3 text-lg font-semibold">
              <span>Total ({cartCount(lines)} items)</span>
              <span className="text-gold">{formatPkr(total)}</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Delivery charges, if any, are confirmed by the restaurant.
            </p>
          </>
        )}
        <button
          type="submit"
          disabled={empty || sending}
          className={`${primary} disabled:opacity-50`}
        >
          <ShoppingBag aria-hidden className="size-5" />
          {sending ? "Sending…" : "Place order on WhatsApp"}
        </button>
        <Link
          href="/#menu"
          className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-gold hover:underline"
        >
          <ArrowLeft aria-hidden className="size-4" />
          Continue adding items
        </Link>
      </aside>
    </form>
  );
}

type FieldProps = {
  id: string;
  name: string;
  "aria-invalid": boolean;
  "aria-describedby"?: string;
  "aria-required"?: boolean;
};

function Field({
  label,
  name,
  required,
  error,
  children,
}: {
  label: string;
  name: keyof Customer;
  required?: boolean;
  error?: string;
  children: (p: FieldProps) => React.ReactNode;
}) {
  const id = `co-${name}`;
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-sm font-semibold">
          {label}
        </label>
        {/* Visual tag only; aria-required on the field tells screen readers. */}
        <span
          aria-hidden
          className={`text-xs font-medium ${required ? "text-danger" : "text-muted-foreground"}`}
        >
          {required ? "Required" : "Optional"}
        </span>
      </div>
      {children({
        id,
        name,
        "aria-invalid": !!error,
        "aria-describedby": error ? `${id}-err` : undefined,
        "aria-required": required || undefined,
      })}
      {error && (
        <p id={`${id}-err`} className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
