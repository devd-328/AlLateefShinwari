"use client";
import { Flame, Minus, Plus, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cart, lineName } from "@/lib/cart";
import { formatPkr, type MenuCategory, type MenuItem } from "@/lib/menu-types";
import { setMenuUi, useMenuUi } from "@/lib/menu-ui";
import { Ridge } from "../Depth";

const close = () => setMenuUi({ item: null });

const NOTE_MAX = 200;
const EXTRAS_SHOWN = 3; // per group, until "Show more": keeps the instructions box within reach

// What each menu category is offered with, by category slug. Every category except drinks also offers drinks.
const WITH_BREAD = ["tandoor", "raita-salad"];
const WITH_FRIES = ["starters"];
const SIDES: Record<string, string[]> = {
  "al-lateef-special": WITH_BREAD,
  karahi: WITH_BREAD,
  mutton: WITH_BREAD,
  handi: WITH_BREAD,
  bbq: WITH_BREAD,
  "fast-food": WITH_FRIES,
  broast: WITH_FRIES,
  sandwiches: WITH_FRIES,
  rolls: WITH_FRIES,
};

/** Optional extras for a dish: real menu items at their menu price, each added as its own cart line. */
function extrasFor(item: MenuItem, categories: MenuCategory[]) {
  const slug = categories.find((c) => c.items.some((i) => i.id === item.id))?.slug ?? "";
  const from = (slugs: string[]) =>
    slugs.flatMap(
      (s) =>
        categories
          .find((c) => c.slug === s)
          // Under Rs 50 a "drink" is a disposable glass.
          ?.items.filter(
            (i) =>
              i.is_available &&
              i.variants[0] &&
              (s !== "beverages" || i.variants[0].price_pkr >= 50),
          ) ?? [],
    );
  // Cold drinks first, water after them.
  const isWater = (i: MenuItem) => Number(/water/i.test(i.name));
  const drinks = from(["beverages"]).sort((a, b) => isWater(a) - isWater(b));
  return [
    { title: "Add a drink", items: slug === "beverages" ? [] : drinks },
    { title: "Goes well with", items: from(SIDES[slug] ?? []) },
  ].filter((g) => g.items.length > 0);
}

const step =
  "inline-flex size-11 items-center justify-center rounded-full border border-gold text-gold transition-colors duration-(--duration-fast) ease-standard hover:bg-surface-raised disabled:border-border disabled:text-muted-foreground";

/** Fly a round copy of the dish photo into the cart (bottom bar, else navbar button), then bounce the cart. */
function flyToCart(img: HTMLImageElement | null | undefined) {
  if (!img || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const a = img.getBoundingClientRect();
  const size = a.height * 0.7;
  const clone = img.cloneNode() as HTMLImageElement;
  Object.assign(clone.style, {
    position: "fixed",
    inset: "auto",
    left: `${a.left + (a.width - size) / 2}px`,
    top: `${a.top + (a.height - size) / 2}px`,
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: "9999px",
    zIndex: "60",
    pointerEvents: "none",
  });
  document.body.append(clone);
  // Two frames: on the first add the cart bar mounts only after the cart update renders.
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      const target =
        document.querySelector("[data-cart-target=bar]") ??
        document.querySelector("[data-cart-target=nav]");
      if (!target) return clone.remove();
      const b = target.getBoundingClientRect();
      const dx = b.left + b.width / 2 - (a.left + a.width / 2);
      const dy = b.top + b.height / 2 - (a.top + a.height / 2);
      clone
        .animate(
          [
            { transform: "none", opacity: 1 },
            { transform: `translate(${dx}px, ${dy}px) scale(${36 / size})`, opacity: 0.7 },
          ],
          { duration: 650, easing: "cubic-bezier(0.3, 0, 0, 1)" },
        )
        .finished.then(() => {
          clone.remove();
          target.animate([{ scale: 1 }, { scale: 1.08 }, { scale: 1 }], { duration: 300 });
        });
    }),
  );
}

/** Dish popup: photo, size (Half/Full), drinks and sides, special instructions, quantity, add to cart. */
export function ItemSheet({ categories }: { categories: MenuCategory[] }) {
  const { item } = useMenuUi();
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (item && !d.open) d.showModal();
    if (!item && d.open) d.close();
  }, [item]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="item-title"
      onClose={close}
      onClick={(e) => e.target === dialog.current && close()} // backdrop tap
      className="sheet-in m-auto max-h-[94dvh] w-[calc(100%-1rem)] max-w-[520px] overflow-hidden rounded-lg bg-surface p-0 text-cream shadow-lg backdrop:bg-scrim"
    >
      {item && <Details key={item.id} item={item} categories={categories} />}
    </dialog>
  );
}

function Details({ item, categories }: { item: MenuItem; categories: MenuCategory[] }) {
  const [variantId, setVariantId] = useState(item.variants[0]?.id);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");
  const [extraIds, setExtraIds] = useState<string[]>([]);
  const [expanded, setExpanded] = useState<string[]>([]);
  const groups = extrasFor(item, categories);
  const variant = item.variants.find((v) => v.id === variantId) ?? item.variants[0];
  const canAdd = item.is_available && !!variant;
  const photo = useRef<HTMLDivElement>(null);
  const extras = groups
    .flatMap((g) => g.items)
    .filter((i) => extraIds.includes(i.id))
    .map((i) => {
      const v = i.variants[0];
      return {
        id: v.id,
        name: i.name,
        label: v.label,
        price: v.price_pkr,
        image: i.image_url ?? undefined,
      };
    });
  const total =
    qty * (variant?.price_pkr ?? 0) + extras.reduce((sum, extra) => sum + extra.price, 0);

  const add = () => {
    if (!variant) return;
    flyToCart(photo.current?.querySelector("img"));
    cart.add(
      {
        id: variant.id,
        name: item.name,
        label: variant.label,
        price: variant.price_pkr,
        note: note.trim() || undefined,
        image: item.image_url ?? undefined,
      },
      qty,
    );
    extras.forEach((extra) => cart.add(extra));
    setMenuUi({ item: null, searching: false }); // added from search: back to the page and its cart bar
  };

  return (
    <div className="flex max-h-[94dvh] flex-col">
      <div className="flex-1 overflow-x-hidden overflow-y-auto overscroll-contain">
        <div
          ref={photo}
          className={`relative ${item.image_url ? "aspect-[4/3]" : "h-16 bg-surface-raised"}`}
        >
          {item.image_url && (
            <Image
              src={item.image_url}
              alt={item.name}
              fill
              sizes="(max-width: 560px) 100vw, 520px"
              className="object-cover"
            />
          )}
          {item.image_url && <Ridge back="fill-red" front="fill-surface" className="h-1/5" />}
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-3 right-3 inline-flex size-11 items-center justify-center rounded-full bg-red text-on-red shadow-md hover:bg-red-hover"
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>

        <div className="flex flex-col gap-3 px-4 pt-2 pb-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="item-title" className="font-display text-xl font-bold">
              {item.name}
            </h2>
            {variant && (
              <p className="shrink-0 text-xl font-bold text-red">{formatPkr(variant.price_pkr)}</p>
            )}
          </div>
          {item.description && <p className="text-muted-foreground">{item.description}</p>}
          {(item.is_veg || item.spice_level > 0) && (
            <div className="flex flex-wrap gap-2">
              {item.is_veg && (
                <span className="rounded-sm bg-success px-2 py-1 text-xs text-on-red uppercase">
                  Veg
                </span>
              )}
              {item.spice_level > 0 && (
                <span
                  role="img"
                  aria-label={`Spice level ${item.spice_level} of 3`}
                  className="inline-flex items-center gap-1 rounded-sm bg-red px-2 py-1 text-on-red"
                >
                  {Array.from({ length: item.spice_level }, (_, i) => (
                    <Flame key={i} aria-hidden className="size-3" />
                  ))}
                </span>
              )}
            </div>
          )}

          {item.variants.length > 1 && (
            <fieldset className="mt-2 flex flex-col gap-2">
              <legend className="mb-2 flex w-full items-center justify-between font-semibold">
                Choose a size
                <span className="rounded-sm bg-surface-raised px-2 py-0.5 text-xs text-muted-foreground">
                  Required
                </span>
              </legend>
              {item.variants.map((v) => (
                <label
                  key={v.id}
                  className="flex min-h-12 cursor-pointer items-center gap-3 rounded-md border border-border px-3 has-[:checked]:border-red has-[:checked]:bg-surface-raised"
                >
                  <input
                    type="radio"
                    name="variant"
                    value={v.id}
                    checked={v.id === variant?.id}
                    onChange={() => setVariantId(v.id)}
                    className="size-5 accent-red"
                  />
                  <span className="flex-1">{v.label || "Regular"}</span>
                  <span className="font-semibold text-red">{formatPkr(v.price_pkr)}</span>
                </label>
              ))}
            </fieldset>
          )}
          {canAdd &&
            groups.map((g) => (
              <fieldset key={g.title} className="mt-2 flex flex-col gap-2">
                <legend className="mb-2 flex w-full items-center justify-between font-semibold">
                  {g.title}
                  <span className="rounded-sm bg-surface-raised px-2 py-0.5 text-xs font-normal text-muted-foreground">
                    Optional
                  </span>
                </legend>
                {(expanded.includes(g.title) ? g.items : g.items.slice(0, EXTRAS_SHOWN)).map(
                  (i) => (
                    <label
                      key={i.id}
                      className="flex min-h-14 cursor-pointer items-center gap-3 rounded-md border border-border px-3 py-1 has-[:checked]:border-red has-[:checked]:bg-surface-raised"
                    >
                      <input
                        type="checkbox"
                        checked={extraIds.includes(i.id)}
                        onChange={(e) =>
                          setExtraIds(
                            e.target.checked
                              ? [...extraIds, i.id]
                              : extraIds.filter((id) => id !== i.id),
                          )
                        }
                        className="size-5 accent-red"
                      />
                      {i.image_url && (
                        <Image
                          src={i.image_url}
                          alt=""
                          width={44}
                          height={44}
                          className="size-11 rounded-full object-cover"
                        />
                      )}
                      <span className="flex-1">
                        {lineName({ name: i.name, label: i.variants[0].label })}
                      </span>
                      <span className="font-semibold text-red">
                        + {formatPkr(i.variants[0].price_pkr)}
                      </span>
                    </label>
                  ),
                )}
                {!expanded.includes(g.title) && g.items.length > EXTRAS_SHOWN && (
                  <button
                    type="button"
                    onClick={() => setExpanded([...expanded, g.title])}
                    className="min-h-11 self-start text-sm font-semibold text-red underline-offset-4 hover:underline"
                  >
                    Show {g.items.length - EXTRAS_SHOWN} more
                  </button>
                )}
              </fieldset>
            ))}
          {canAdd && (
            <div className="mt-2 flex flex-col gap-2">
              <label htmlFor="item-note" className="font-semibold">
                Special instructions
              </label>
              <textarea
                id="item-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                maxLength={NOTE_MAX}
                rows={3}
                placeholder="Less spicy, no onions, extra chutney"
                aria-describedby="item-note-count"
                className="w-full resize-none rounded-md border border-border bg-bg p-3 text-base text-cream placeholder:text-muted-foreground"
              />
              <p id="item-note-count" className="text-right text-xs text-muted-foreground">
                {note.length}/{NOTE_MAX}
              </p>
            </div>
          )}
          {!item.is_available && (
            <p className="rounded-md bg-surface-raised p-3 text-muted-foreground">
              This dish is unavailable right now.
            </p>
          )}
        </div>
      </div>

      {canAdd && (
        <footer className="flex items-center gap-3 border-t border-border p-4">
          <div role="group" aria-label="Quantity" className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQty(qty - 1)}
              disabled={qty <= 1}
              aria-label="One less"
              className={step}
            >
              <Minus aria-hidden className="size-4" />
            </button>
            <span
              aria-live="polite"
              className="min-w-6 text-center text-lg font-semibold tabular-nums"
            >
              {qty}
            </span>
            <button
              type="button"
              onClick={() => setQty(qty + 1)}
              aria-label="One more"
              className={step}
            >
              <Plus aria-hidden className="size-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={add}
            className="inline-flex min-h-12 flex-1 items-center justify-between gap-2 rounded-md bg-red px-4 font-semibold whitespace-nowrap text-on-red transition-colors duration-(--duration-fast) ease-standard hover:bg-red-hover max-sm:px-3 max-sm:text-sm"
          >
            <span>Add to cart</span>
            <span className="tabular-nums">{formatPkr(total)}</span>
          </button>
        </footer>
      )}
    </div>
  );
}
