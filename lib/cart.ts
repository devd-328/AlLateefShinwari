"use client";
import { useSyncExternalStore } from "react";
import { formatPkr, type MenuCategory } from "./menu-types";
import { orderNumber } from "./orders";
import { SITE } from "./site";

// Cart lines are keyed by variant id (Half and Full of one dish are separate lines).
export type CartLine = {
  id: string;
  name: string;
  label: string;
  price: number;
  qty: number;
  note?: string; // special instructions for this dish
  image?: string; // dish photo; refreshLines fills it in on older saved carts
};
type State = { lines: CartLine[]; open: boolean };

const KEY = "als-cart-v1";
const EMPTY: State = { lines: [], open: false };
let state: State = EMPTY;
let loaded = false;
// Printed-menu ids such as "karahi-0-0" (lib/menu-static.ts): the database cannot save an order that contains one.
const isOld = (id: string) =>
  !!process.env.NEXT_PUBLIC_SUPABASE_URL && /^[a-z-]+-\d+-\d+$/.test(id);
const listeners = new Set<() => void>();

function set(next: Partial<State>) {
  state = { ...state, ...next };
  if ("lines" in next) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state.lines));
    } catch {} // private mode: the cart still works for this visit
  }
  listeners.forEach((l) => l());
}

function load() {
  if (loaded) return;
  loaded = true;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    if (Array.isArray(saved))
      state = { ...state, lines: saved.filter((l) => l?.id && l.qty > 0 && !isOld(l.id)) };
  } catch {}
}

export const cart = {
  add(line: Omit<CartLine, "qty">, n = 1) {
    const found = state.lines.find((l) => l.id === line.id);
    // Same dish added twice with different instructions: keep both.
    const notes = [...new Set([found?.note, line.note].filter(Boolean))].join("; ");
    const note = notes || undefined;
    set({
      lines: found
        ? state.lines.map((l) => (l.id === line.id ? { ...l, qty: l.qty + n, note } : l))
        : [...state.lines, { ...line, qty: n, note }],
    });
  },
  setQty(id: string, qty: number) {
    set({
      lines:
        qty <= 0
          ? state.lines.filter((l) => l.id !== id)
          : state.lines.map((l) => (l.id === id ? { ...l, qty } : l)),
    });
  },
  /** Gives saved lines the dish's current menu price (the one place_order charges) and photo. */
  refreshLines(categories: MenuCategory[]) {
    load();
    const menu = new Map(
      categories.flatMap((c) =>
        c.items.flatMap((i) =>
          i.variants.map((v) => [v.id, { price: v.price_pkr, image: i.image_url }]),
        ),
      ),
    );
    const lines = state.lines.map((l) => {
      const now = menu.get(l.id);
      return now ? { ...l, price: now.price, image: now.image ?? l.image } : l;
    });
    if (lines.some((l, n) => l.price !== state.lines[n].price || l.image !== state.lines[n].image))
      set({ lines });
  },
  clear: () => set({ lines: [] }),
  setOpen: (open: boolean) => set({ open }),
};

export function useCart() {
  return useSyncExternalStore(
    (l) => {
      load();
      listeners.add(l);
      l(); // pick up the saved cart after hydration
      return () => void listeners.delete(l);
    },
    () => state,
    () => EMPTY,
  );
}

/** Quantity of one line; components re-render only when this number changes. */
export function useCartQty(id: string) {
  return useSyncExternalStore(
    (l) => {
      load();
      listeners.add(l);
      l();
      return () => void listeners.delete(l);
    },
    () => state.lines.find((x) => x.id === id)?.qty ?? 0,
    () => 0,
  );
}

export const cartCount = (lines: CartLine[]) => lines.reduce((n, l) => n + l.qty, 0);
export const cartTotal = (lines: CartLine[]) => lines.reduce((n, l) => n + l.qty * l.price, 0);
export const lineName = (l: Pick<CartLine, "name" | "label">) =>
  l.label ? `${l.name} (${l.label})` : l.name;

export type Customer = {
  name: string;
  phone: string;
  altPhone: string;
  address: string;
  landmark: string;
  notes: string;
};

/** Delivery instructions plus each dish's instructions, for the one notes field the admin shows.
 *  shortcut: the database allows 500 characters and rejects the order above that, so longer text is cut
 *  (WhatsApp always has all of it); give order_items its own note column when this is hit. */
export function orderNotes(lines: CartLine[], notes: string) {
  const all = [notes, ...lines.filter((l) => l.note).map((l) => `${lineName(l)}: ${l.note}`)]
    .filter(Boolean)
    .join(" | ");
  return all.length <= 500 ? all : `${all.slice(0, 460)}... (see WhatsApp for the rest)`;
}

/** The order text the restaurant receives on WhatsApp. Delivery charges are not known yet ([TBD] in brain/15). */
export function orderMessage(
  lines: CartLine[],
  c: Customer,
  orderId?: number | null,
  trackUrl?: string,
  payment = "Cash on delivery",
) {
  return [
    `*New order${orderId ? ` #${orderNumber(orderId)}` : ""}: ${SITE.displayName} website*`,
    "",
    ...lines.flatMap((l) => [
      `${l.qty} x ${lineName(l)} = ${formatPkr(l.qty * l.price)}`,
      ...(l.note ? [`   Note: ${l.note}`] : []),
    ]),
    "",
    `*Total: ${formatPkr(cartTotal(lines))}*`,
    `Payment: ${payment}`,
    "",
    `Name: ${c.name}`,
    `Phone: ${c.phone}`,
    ...(c.altPhone ? [`Alternate phone: ${c.altPhone}`] : []),
    `Address: ${c.address}`,
    ...(c.landmark ? [`Landmark: ${c.landmark}`] : []),
    ...(c.notes ? [`Instructions: ${c.notes}`] : []),
    ...(trackUrl ? ["", `Track this order: ${trackUrl}`] : []),
  ].join("\n");
}

/** Pakistani mobile: 03XXXXXXXXX or +923XXXXXXXXX, spaces and dashes allowed. */
export const PK_MOBILE = /^(\+92|0092|0)3\d{9}$/;
export const normalizePhone = (s: string) => s.replace(/[\s-]/g, "");
