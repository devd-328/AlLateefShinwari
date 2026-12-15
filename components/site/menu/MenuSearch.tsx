"use client";
import { ArrowRight, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { categoryPhoto, formatPkr, fromPrice, type MenuCategory } from "@/lib/menu-types";
import { searchMenu, setMenuUi, useMenuUi } from "@/lib/menu-ui";

const openSearch = () => setMenuUi({ searching: true });

/** Looks like a search field, opens the search panel (hero, menu heading). Suggests real dishes in turn. */
export function SearchBar({ hints, className = "" }: { hints: string[]; className?: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (hints.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % hints.length), 3000);
    return () => clearInterval(t);
  }, [hints]);
  return (
    <button
      type="button"
      onClick={openSearch}
      aria-label="Search the menu"
      aria-haspopup="dialog"
      className={`theme-light flex min-h-14 w-full items-center gap-3 rounded-full border border-border bg-surface py-1.5 pr-1.5 pl-5 text-left text-cream shadow-md transition-shadow duration-(--duration-base) ease-standard hover:shadow-lg ${className}`}
    >
      <Search aria-hidden className="size-5 shrink-0 text-gold" />
      <span className="flex min-w-0 flex-1 gap-1 text-muted-foreground">
        <span className="shrink-0">Search for</span>
        <span
          key={i}
          className="min-w-0 animate-in truncate duration-300 fade-in slide-in-from-bottom-2"
        >
          {hints[i] ?? "a dish"}
        </span>
      </span>
      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-red text-on-red">
        <ArrowRight aria-hidden className="size-5" />
      </span>
    </button>
  );
}

/** Navbar search: icon on phones, labelled pill on wide screens. */
export function SearchButton() {
  return (
    <button
      type="button"
      onClick={openSearch}
      aria-label="Search the menu"
      aria-haspopup="dialog"
      className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-full text-sm text-cream transition-colors duration-(--duration-fast) hover:text-gold lg:border lg:border-border lg:bg-surface-raised lg:pr-6 lg:pl-4 lg:text-muted-foreground"
    >
      <Search aria-hidden className="size-5" />
      <span className="hidden lg:inline">Search the menu</span>
    </button>
  );
}

/** Search panel: full screen on phones, a panel near the top on desktop. Results open the item sheet on top. */
export function MenuSearch({ categories }: { categories: MenuCategory[] }) {
  const { searching } = useMenuUi();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const results = searchMenu(categories, query);
  const typed = query.trim();

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (searching && !d.open) d.showModal(); // focuses the input, the first control
    if (!searching && d.open) d.close();
  }, [searching]);

  const close = () => {
    setQuery("");
    setMenuUi({ searching: false });
  };

  return (
    <dialog
      ref={dialog}
      aria-label="Search the menu"
      onClose={close}
      onClick={(e) => e.target === dialog.current && close()} // backdrop tap
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-bg p-0 text-cream shadow-lg backdrop:bg-scrim md:mx-auto md:mt-20 md:h-[min(640px,calc(100dvh-7rem))] md:w-[680px] md:rounded-lg"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-3 border-b border-border bg-surface py-2 pr-2 pl-4 focus-within:border-gold">
          <Search aria-hidden className="size-5 shrink-0 text-gold" />
          <input
            type="text"
            inputMode="search"
            enterKeyHint="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Dish name"
            placeholder="Karahi, tikka, zinger..."
            autoComplete="off"
            className="min-h-12 min-w-0 flex-1 bg-surface text-lg text-cream outline-none placeholder:text-muted-foreground"
          />
          <button
            type="button"
            onClick={close}
            aria-label="Close search"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full hover:text-gold"
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain p-4">
          <p role="status" className="pb-3 text-sm text-muted-foreground">
            {!typed
              ? "Or pick a category"
              : results.length > 0
                ? `${results.length} ${results.length === 1 ? "item" : "items"}`
                : `Nothing on the menu matches "${typed}". Try another spelling or pick a category.`}
          </p>
          {results.length > 0 ? (
            <ul aria-label="Search results" className="flex flex-col gap-2">
              {results.map(({ item, category }) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setMenuUi({ item })}
                    className="flex w-full items-center gap-3 rounded-md border border-border bg-surface p-2 pr-4 text-left transition-colors duration-(--duration-fast) hover:border-gold"
                  >
                    <span className="relative size-14 shrink-0 overflow-hidden rounded-sm bg-surface-raised">
                      {item.image_url && (
                        <Image
                          src={item.image_url}
                          alt=""
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      )}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="font-semibold">{item.name}</span>
                      <span className="text-sm text-muted-foreground">
                        {item.is_available ? category : "Unavailable"}
                      </span>
                    </span>
                    <span className="shrink-0 font-semibold text-gold">
                      {item.variants.length > 1 && (
                        <span className="text-xs font-normal text-muted-foreground">from </span>
                      )}
                      {formatPkr(fromPrice(item))}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {categories.map((c) => {
                const photo = categoryPhoto(c);
                return (
                  <li key={c.id}>
                    <Link
                      href={`/#cat-${c.slug}`}
                      onClick={close}
                      className="flex h-full items-center gap-3 rounded-md border border-border bg-surface p-2 text-sm font-semibold transition-colors duration-(--duration-fast) hover:border-gold sm:text-base"
                    >
                      <span className="relative size-12 shrink-0 overflow-hidden rounded-full bg-surface-raised">
                        {photo && (
                          <Image src={photo} alt="" fill sizes="48px" className="object-cover" />
                        )}
                      </span>
                      {c.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </dialog>
  );
}
