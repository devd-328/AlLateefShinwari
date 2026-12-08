"use client";
import { Flame, Plus } from "lucide-react";
import Image from "next/image";
import { memo } from "react";
import { formatPkr, type MenuItem } from "@/lib/menu-types";
import { Tilt } from "../Depth";

// Brain/07 Card, compact for a 2-column grid on phones (foodpanda style). Tapping opens ItemSheet.
// Memoized: the menu re-renders when the active category chip changes.
export const MenuCard = memo(function MenuCard({
  item,
  onOpen,
}: {
  item: MenuItem;
  onOpen: (item: MenuItem) => void;
}) {
  const from = Math.min(...item.variants.map((v) => v.price_pkr));
  return (
    <Tilt max={6} className="h-full">
      <article className="h-full">
        <button
          type="button"
          onClick={() => onOpen(item)}
          aria-label={`View ${item.name}`}
          aria-haspopup="dialog"
          className="flex h-full w-full flex-col overflow-hidden rounded-lg border border-t-2 border-border border-t-gold bg-surface text-left shadow-sm transition-[background-color,box-shadow,transform] duration-(--duration-base) ease-standard hover:bg-surface-raised hover:shadow-lg focus-visible:bg-surface-raised focus-visible:shadow-lg active:scale-[0.98]"
        >
          {item.image_url && (
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-raised">
              <Image
                src={item.image_url}
                alt=""
                fill
                sizes="(max-width: 1023px) 50vw, 33vw"
                className="object-cover"
                data-card-photo
              />
            </div>
          )}
          <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
            <h4 className="font-display text-base font-semibold text-cream sm:text-lg">
              {item.name}
            </h4>
            {(item.is_veg || item.spice_level > 0 || !item.is_available) && (
              <div className="flex flex-wrap gap-1.5">
                {!item.is_available && (
                  <span className="rounded-sm bg-surface-raised px-2 py-0.5 text-xs text-muted-foreground uppercase">
                    Unavailable
                  </span>
                )}
                {item.is_veg && (
                  <span className="rounded-sm bg-success px-2 py-0.5 text-xs text-cream uppercase">
                    Veg
                  </span>
                )}
                {item.spice_level > 0 && (
                  <span
                    role="img"
                    aria-label={`Spice level ${item.spice_level} of 3`}
                    className="inline-flex items-center gap-0.5 rounded-sm bg-red px-1.5 py-0.5 text-on-red"
                  >
                    {Array.from({ length: item.spice_level }, (_, i) => (
                      <Flame key={i} aria-hidden className="size-3" />
                    ))}
                  </span>
                )}
              </div>
            )}
            <div className="mt-auto flex items-center justify-between gap-2 pt-1">
              <span className="text-sm font-semibold text-gold sm:text-base">
                {item.variants.length > 1 && (
                  <span className="text-xs font-normal text-muted-foreground">from </span>
                )}
                {formatPkr(from)}
              </span>
              {item.is_available && (
                <span
                  aria-hidden
                  className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-gold text-on-gold"
                >
                  <Plus className="size-4" />
                </span>
              )}
            </div>
          </div>
        </button>
      </article>
    </Tilt>
  );
});
