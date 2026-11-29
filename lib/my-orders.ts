"use client";
import { useSyncExternalStore } from "react";

// Orders placed on this phone (D047): only the tracking tokens, never the customer's details.
const KEY = "als-orders-v1";
const MAX = 20;
const listeners = new Set<() => void>();

const read = () => {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return ""; // private mode
  }
};

export function saveMyOrder(token: string) {
  try {
    const tokens = [token, ...parse(read()).filter((t) => t !== token)].slice(0, MAX);
    localStorage.setItem(KEY, JSON.stringify(tokens));
  } catch {}
  listeners.forEach((l) => l());
}

function parse(raw: string): string[] {
  try {
    const v = JSON.parse(raw || "[]");
    return Array.isArray(v) ? v.filter((t) => typeof t === "string") : [];
  } catch {
    return [];
  }
}

/** Newest first. Returns the raw string so React gets a stable snapshot; parse with myOrderTokens. */
export function useMyOrdersRaw() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      window.addEventListener("storage", l); // another tab placed an order
      return () => {
        listeners.delete(l);
        window.removeEventListener("storage", l);
      };
    },
    read,
    () => "",
  );
}

export const myOrderTokens = parse;
