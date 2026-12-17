"use client";
import Link from "next/link";
import { ArrowLeft, Bike, Camera, CheckCircle2, ShoppingBag } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import {
  PK_MOBILE,
  cart,
  cartCount,
  cartTotal,
  normalizePhone,
  orderMessage,
  orderNotes,
  useCart,
  type Customer,
} from "@/lib/cart";
import { formatPkr } from "@/lib/menu-types";
import { shrinkPhoto } from "@/lib/shrink-photo";
import { PAYMENT_ACCOUNTS, whatsappUrl } from "@/lib/site";
import { createClient } from "@/lib/supabase/client";
import { placeOrder } from "@/app/(site)/checkout/actions";
import { saveMyOrder } from "@/lib/my-orders";
import { CartLineRow } from "./CartLineRow";

type Errors = Partial<Record<keyof Customer, string>>;

// Receipts need the database, so without it only cash is offered.
const ONLINE = PAYMENT_ACCOUNTS.length > 0 && !!process.env.NEXT_PUBLIC_SUPABASE_URL;

/** Puts the receipt in the private bucket and returns its file name. */
async function uploadReceipt(receipt: Blob) {
  const path = crypto.randomUUID();
  const { error } = await createClient()
    .storage.from("receipts")
    .upload(path, receipt, { contentType: receipt.type });
  if (error) throw error;
  return path;
}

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
  const [online, setOnline] = useState(false);
  const [receipt, setReceipt] = useState<{ name: string; blob: Blob } | null>(null);
  const [receiptError, setReceiptError] = useState("");

  async function chooseReceipt(e: React.ChangeEvent<HTMLInputElement>) {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    setReceiptError("");
    try {
      // Bigger than dish photos so the small print on the receipt stays readable.
      setReceipt({ name: file.name, blob: await shrinkPhoto(file, 1600) });
    } catch {
      setReceipt(null);
      setReceiptError("This file could not be read. Please add a screenshot or photo.");
    }
    input.value = "";
  }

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
    const noReceipt = online && !receipt;
    if (noReceipt) setReceiptError("Please add a screenshot or photo of your payment receipt.");
    const first = Object.keys(errs)[0] ?? (noReceipt && "receipt");
    if (first) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    // Open the tab now, inside the tap, or the browser blocks it once we wait for the save.
    const popup = window.open("", "_blank");
    setSending(true);
    const save = async () =>
      placeOrder(
        lines,
        { ...c, notes: orderNotes(lines, c.notes) },
        online ? await uploadReceipt(receipt!.blob) : undefined,
      );
    const order = await save().catch(() => null);
    if (order) saveMyOrder(order.token);
    const track = order ? `${location.origin}/order/${order.token}` : "";
    // The customer has already paid, so an order that could not be saved still goes out, with the receipt by hand.
    const payment = !online
      ? undefined
      : order
        ? "Online, receipt added on the website, please verify"
        : "Online, receipt will be attached in this chat";
    const url = whatsappUrl(orderMessage(lines, c, order?.id, track, payment));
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
          {!online
            ? "Pay cash when your food arrives."
            : trackUrl
              ? "We will check your payment, then start cooking."
              : "Your receipt could not be saved here, so please attach it in the same WhatsApp chat."}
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

        <div className="flex flex-col gap-2 border-t border-border pt-5">
          {ONLINE ? (
            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 text-sm font-semibold text-cream">Payment</legend>
              {["Cash on delivery", "Online payment"].map((label, i) => (
                <label
                  key={label}
                  className="flex min-h-12 cursor-pointer items-center gap-3 rounded-md border border-border px-3 has-[:checked]:border-red has-[:checked]:bg-surface-raised"
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={online === (i === 1)}
                    onChange={() => setOnline(i === 1)}
                    className="size-5 accent-red"
                  />
                  {label}
                </label>
              ))}
            </fieldset>
          ) : (
            <>
              <h2 className="font-body text-sm font-semibold text-cream">Payment</h2>
              <p className="text-sm font-semibold text-cream">Cash on delivery</p>
            </>
          )}
          {online && (
            <div className="flex flex-col gap-3 rounded-md border border-gold bg-surface-raised p-3">
              <p>
                Send <strong className="text-gold">{formatPkr(total)}</strong> to{" "}
                {PAYMENT_ACCOUNTS.length > 1 ? "one of these accounts" : "this account"}, then add
                your receipt.
              </p>
              <ul className="flex flex-col gap-2">
                {PAYMENT_ACCOUNTS.map((a) => (
                  <li key={a.number} className="flex flex-col">
                    <span className="text-sm text-muted-foreground">
                      {[a.bank, a.title].filter(Boolean).join(", ")}
                    </span>
                    <span className="text-lg font-bold break-all select-all">{a.number}</span>
                  </li>
                ))}
              </ul>
              <label className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-md border border-border bg-surface px-4 text-center font-semibold has-focus-visible:outline-2 has-focus-visible:outline-offset-2">
                <Camera aria-hidden className="size-5 shrink-0" />
                {receipt ? "Change receipt" : "Add payment receipt"}
                <input
                  type="file"
                  name="receipt"
                  accept="image/*"
                  onChange={chooseReceipt}
                  aria-invalid={!!receiptError}
                  aria-describedby="co-receipt-msg"
                  className="sr-only"
                />
              </label>
              <p
                id="co-receipt-msg"
                role="status"
                className={`text-sm break-words ${receiptError ? "text-danger" : "text-muted-foreground"}`}
              >
                {receiptError ||
                  (receipt ? `Receipt added: ${receipt.name}` : "A screenshot or photo is fine.")}
              </p>
            </div>
          )}
          <p className="text-sm text-muted-foreground">
            Your order opens in WhatsApp, addressed to the restaurant. Tap Send there to place it.
          </p>
          {/* New tab, so the details typed above are not lost. */}
          <p className="text-sm text-muted-foreground">
            By ordering you agree to our{" "}
            <a href="/terms" target="_blank" className="text-gold underline">
              Terms
            </a>{" "}
            and{" "}
            <a href="/refunds" target="_blank" className="text-gold underline">
              Refund Policy
            </a>
            . Our{" "}
            <a href="/privacy" target="_blank" className="text-gold underline">
              Privacy Policy
            </a>{" "}
            explains how we use your details.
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
                <CartLineRow key={l.id} line={l} />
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
