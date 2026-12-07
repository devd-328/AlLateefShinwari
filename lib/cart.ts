"use client";
import { useSyncExternalStore } from "react";
import { formatPkr } from "./menu-types";
import { SITE } from "./site";

// Cart lines are keyed by variant id (Half and Full of one dish are separate lines).
export type CartLine = { id: string; name: string; label: string; price: number; qty: number };
type State = { lines: CartLine[]; open: boolean };

const KEY = "als-cart-v1";
const EMPTY: State = { lines: [], open: false };
let state: State = EMPTY;
let loaded = false;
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
    if (Array.isArray(saved)) state = { ...state, lines: saved.filter((l) => l?.id && l.qty > 0) };
  } catch {}
}

export const cart = {
  add(line: Omit<CartLine, "qty">, n = 1) {
    const found = state.lines.find((l) => l.id === line.id);
    set({
      lines: found
        ? state.lines.map((l) => (l.id === line.id ? { ...l, qty: l.qty + n } : l))
        : [...state.lines, { ...line, qty: n }],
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

/** The order text the restaurant receives on WhatsApp. Delivery charges are not known yet ([TBD] in brain/15). */
export function orderMessage(
  lines: CartLine[],
  c: Customer,
  orderNo?: number | null,
  trackUrl?: string,
) {
  return [
    `*New order${orderNo ? ` #${orderNo}` : ""}: ${SITE.displayName} website*`,
    "",
    ...lines.map((l) => `${l.qty} x ${lineName(l)} = ${formatPkr(l.qty * l.price)}`),
    "",
    `*Total: ${formatPkr(cartTotal(lines))}*`,
    "Payment: Cash on delivery",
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
