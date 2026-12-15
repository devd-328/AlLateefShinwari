"use client";
import { useSyncExternalStore } from "react";
import type { MenuCategory, MenuItem } from "./menu-types";

// One search panel and one item sheet for the whole site (mounted in MenuOverlays), opened from anywhere.
type State = { searching: boolean; item: MenuItem | null };
const CLOSED: State = { searching: false, item: null };
let state = CLOSED;
const listeners = new Set<() => void>();

export function setMenuUi(next: Partial<State>) {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
}

export function useMenuUi() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => void listeners.delete(l);
    },
    () => state,
    () => CLOSED,
  );
}

/** True when the letters of w appear in order inside word, from the same first letter ("tika" finds "tikka"). */
function loosely(word: string, w: string) {
  if (w.length < 3 || word[0] !== w[0]) return false;
  let i = 0;
  for (const ch of word) if (ch === w[i]) i++;
  return i === w.length;
}

/** Dishes matching every typed word, by name or category. Falls back to a loose match for missed letters. */
export function searchMenu(categories: MenuCategory[], query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const find = (test: (text: string, w: string) => boolean) =>
    categories
      .flatMap((c) => c.items.map((item) => ({ item, category: c.name })))
      .filter(({ item, category }) => {
        const text = `${item.name} ${category}`.toLowerCase();
        return words.every((w) => test(text, w));
      });
  const exact = find((text, w) => text.includes(w));
  if (exact.length === 0) {
    return find((text, w) => text.includes(w) || text.split(/\s+/).some((t) => loosely(t, w)));
  }
  // Dishes named like the query come before dishes that only share the category.
  const rank = (r: (typeof exact)[number]) =>
    words.every((w) => r.item.name.toLowerCase().includes(w)) ? 0 : 1;
  return exact.sort((a, b) => rank(a) - rank(b));
}
