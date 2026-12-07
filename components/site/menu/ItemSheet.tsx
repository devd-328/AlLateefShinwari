"use client";
import { Flame, Minus, Plus, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cart } from "@/lib/cart";
import { formatPkr, type MenuItem } from "@/lib/menu-types";

const step =
  "inline-flex size-11 items-center justify-center rounded-full border border-gold text-gold transition-colors duration-(--duration-fast) ease-standard hover:bg-surface-raised disabled:border-border disabled:text-muted-foreground";

/** Item details (foodpanda style): bottom sheet on phones, centered dialog on desktop.
 *  Pick a size (Half/Full), a quantity, then add to cart. Add-ons are [TBD] (brain/12, 0b). */
export function ItemSheet({ item, onClose }: { item: MenuItem | null; onClose: () => void }) {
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
      data-lenis-prevent
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && onClose()} // backdrop tap
      className="sheet-in m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-hidden rounded-t-lg border border-border bg-surface p-0 text-cream shadow-lg backdrop:bg-scrim md:m-auto md:w-[480px] md:rounded-lg"
    >
      {item && <Details key={item.id} item={item} onClose={onClose} />}
    </dialog>
  );
}

function Details({ item, onClose }: { item: MenuItem; onClose: () => void }) {
  const [variantId, setVariantId] = useState(item.variants[0]?.id);
  const [qty, setQty] = useState(1);
  const variant = item.variants.find((v) => v.id === variantId) ?? item.variants[0];
  const canAdd = item.is_available && !!variant;

  const add = () => {
    if (!variant) return;
    cart.add(
      { id: variant.id, name: item.name, label: variant.label, price: variant.price_pkr },
      qty,
    );
    onClose();
  };

  return (
    <div className="flex max-h-[92dvh] flex-col">
      <div className="flex-1 overflow-y-auto overscroll-contain">
        <div className={`relative bg-surface-raised ${item.image_url ? "aspect-[16/10]" : "h-16"}`}>
          {item.image_url && (
            <Image
              src={item.image_url}
              alt={item.name}
              fill
              sizes="(max-width: 767px) 100vw, 480px"
              className="object-cover"
            />
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-3 right-3 inline-flex size-11 items-center justify-center rounded-full bg-surface text-cream shadow-md hover:text-gold"
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>

        <div className="flex flex-col gap-3 p-4">
          <div className="flex items-start justify-between gap-3">
            <h2 id="item-title" className="font-display text-2xl font-bold text-cream">
              {item.name}
            </h2>
            {variant && (
              <span className="shrink-0 pt-1 text-lg font-semibold text-gold">
                {formatPkr(variant.price_pkr)}
              </span>
            )}
          </div>
          {item.description && <p className="text-muted-foreground">{item.description}</p>}
          {(item.is_veg || item.spice_level > 0) && (
            <div className="flex flex-wrap gap-2">
              {item.is_veg && (
                <span className="rounded-sm bg-success px-2 py-1 text-xs text-cream uppercase">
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
                <span className="rounded-sm bg-surface-raised px-2 py-0.5 text-xs text-muted-foreground uppercase">
                  Required
                </span>
              </legend>
              {item.variants.map((v) => (
                <label
                  key={v.id}
                  className="flex min-h-12 cursor-pointer items-center gap-3 rounded-md border border-border px-3 has-[:checked]:border-gold has-[:checked]:bg-surface-raised"
                >
                  <input
                    type="radio"
                    name="variant"
                    value={v.id}
                    checked={v.id === variant?.id}
                    onChange={() => setVariantId(v.id)}
                    className="size-5 accent-gold"
                  />
                  <span className="flex-1">{v.label || "Regular"}</span>
                  <span className="text-gold">{formatPkr(v.price_pkr)}</span>
                </label>
              ))}
            </fieldset>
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
            className="inline-flex min-h-12 flex-1 items-center justify-between gap-2 rounded-md bg-red px-4 font-semibold text-on-red transition-colors duration-(--duration-fast) ease-standard hover:bg-red-hover"
          >
            <span>Add to cart</span>
            <span>{formatPkr(qty * variant.price_pkr)}</span>
          </button>
        </footer>
      )}
    </div>
  );
}
