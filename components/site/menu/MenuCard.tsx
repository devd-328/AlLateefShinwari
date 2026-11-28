"use client";
import { Flame } from "lucide-react";
import Image from "next/image";
import { memo } from "react";
import { formatPkr, type MenuItem } from "@/lib/menu-types";
import { AddToCart } from "../cart/AddToCart";
import { Tilt } from "../Depth";

// Brain/07 Card. Memoized: the menu re-renders when the active category chip changes.
export const MenuCard = memo(function MenuCard({ item }: { item: MenuItem }) {
  return (
    <Tilt max={6} className="h-full">
      <article className="flex h-full flex-col overflow-hidden rounded-lg border border-t-2 border-border border-t-gold bg-surface shadow-sm transition-[background-color,box-shadow] duration-(--duration-base) ease-standard focus-within:bg-surface-raised focus-within:shadow-lg hover:bg-surface-raised hover:shadow-lg">
        {item.image_url && (
          <div className="relative aspect-[4/3] bg-surface-raised">
            <Image
              src={item.image_url}
              alt={item.name}
              fill
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
              className="object-cover"
            />
          </div>
        )}
        <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="font-display text-lg font-semibold text-cream">{item.name}</h4>
            {!item.is_available && (
              <span className="rounded-sm bg-surface-raised px-2 py-1 text-xs text-muted-foreground uppercase">
                Unavailable
              </span>
            )}
          </div>
          {item.description && <p className="text-sm text-muted-foreground">{item.description}</p>}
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
          <ul className="mt-auto flex flex-col gap-2 border-t border-border pt-3">
            {item.variants.map((v) => (
              <li key={v.id} className="flex items-center justify-between gap-3">
                <span className="flex flex-col">
                  {v.label && <span className="text-sm text-muted-foreground">{v.label}</span>}
                  <span className="font-semibold text-gold">{formatPkr(v.price_pkr)}</span>
                </span>
                {item.is_available && (
                  <AddToCart
                    line={{ id: v.id, name: item.name, label: v.label, price: v.price_pkr }}
                  />
                )}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Tilt>
  );
});
