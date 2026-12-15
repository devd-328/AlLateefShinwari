"use client";
import { Flame, Plus } from "lucide-react";
import Image from "next/image";
import { memo } from "react";
import { formatPkr, type MenuItem } from "@/lib/menu-types";
import { setMenuUi } from "@/lib/menu-ui";
import { Ridge } from "../Depth";

/** Every size with its price ("Half Rs 1,200  Full Rs 2,300"), or one price. */
function Prices({ item, className }: { item: MenuItem; className: string }) {
  return (
    <span className="flex flex-wrap items-baseline gap-x-3">
      {item.variants.map((v) => (
        <span key={v.id} className="whitespace-nowrap">
          {item.variants.length > 1 && (
            <span className="text-sm text-muted-foreground">{v.label} </span>
          )}
          <span className={`font-bold ${className}`}>{formatPkr(v.price_pkr)}</span>
        </span>
      ))}
    </span>
  );
}

// Menu card (D058): the photo ends in the logo's mountain line, then name, description, prices and Add.
// The whole card is the button; it opens ItemSheet. Memoized: the menu re-renders when the active chip changes.
export const MenuCard = memo(function MenuCard({ item }: { item: MenuItem }) {
  return (
    <article className="h-full">
      <button
        type="button"
        onClick={() => setMenuUi({ item })}
        aria-label={`View ${item.name}`}
        aria-haspopup="dialog"
        className="group flex h-full w-full flex-col overflow-hidden rounded-lg bg-surface text-left shadow-md transition-shadow duration-(--duration-base) ease-standard hover:shadow-lg focus-visible:shadow-lg"
      >
        {item.image_url && (
          <span className="relative block aspect-[4/3] w-full overflow-hidden">
            <Image
              src={item.image_url}
              alt=""
              fill
              sizes="(max-width: 767px) 65vw, (max-width: 1023px) 40vw, 400px"
              className="object-cover"
              data-card-photo
            />
            {/* Every second card mirrors the mountains, so a row does not repeat one shape. */}
            <Ridge
              back="fill-red"
              front="fill-surface"
              className="h-1/4 [li:nth-child(even)_&]:-scale-x-100"
            />
          </span>
        )}
        <span
          className={`flex flex-1 flex-col gap-1.5 px-3 pb-3 sm:px-4 sm:pb-4 ${item.image_url ? "pt-1" : "pt-4"}`}
        >
          <h4 className="font-display text-base leading-snug font-bold text-cream sm:text-lg">
            {item.name}
          </h4>
          {item.description && (
            <span className="line-clamp-4 text-sm text-muted-foreground">{item.description}</span>
          )}
          {(item.is_veg || item.spice_level > 0 || !item.is_available) && (
            <span className="flex flex-wrap gap-1.5">
              {!item.is_available && (
                <span className="rounded-sm bg-surface-raised px-2 py-0.5 text-xs text-muted-foreground">
                  Unavailable
                </span>
              )}
              {item.is_veg && (
                <span className="rounded-sm bg-success px-2 py-0.5 text-xs text-on-red">Veg</span>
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
            </span>
          )}
          <span className="mt-auto pt-1">
            <Prices item={item} className="text-base text-red sm:text-lg" />
          </span>
          {item.is_available && (
            <span className="mt-1 inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md border border-red text-sm font-semibold text-red transition-colors duration-(--duration-fast) group-hover:bg-red group-hover:text-on-red">
              <Plus aria-hidden className="size-4" />
              Add
            </span>
          )}
        </span>
      </button>
    </article>
  );
});

/** Popular Items: the photo stands behind a dark mountain range that carries the name and price. */
export function PopularCard({ item, big }: { item: MenuItem; big: boolean }) {
  return (
    <button
      type="button"
      onClick={() => setMenuUi({ item })}
      aria-label={`Order ${item.name}`}
      aria-haspopup="dialog"
      className="theme-dark group flex h-full w-full flex-col overflow-hidden rounded-lg bg-bg text-left text-cream shadow-md transition-shadow duration-(--duration-base) ease-standard hover:shadow-lg"
    >
      <span
        className={`relative block w-full flex-1 overflow-hidden ${big ? "min-h-56" : "min-h-36 wide:min-h-48"}`}
      >
        {item.image_url && (
          <Image
            src={item.image_url}
            alt=""
            fill
            sizes={big ? "(max-width: 1023px) 100vw, 910px" : "(max-width: 1023px) 60vw, 450px"}
            className="object-cover transition-transform duration-(--duration-slow) ease-standard motion-safe:group-hover:scale-105"
          />
        )}
        <Ridge back="fill-red" front="fill-bg" className={big ? "h-1/5" : "h-1/4"} />
      </span>
      <span className={`flex flex-col gap-1 ${big ? "px-5 pb-5" : "px-3 pb-3 sm:px-4 sm:pb-4"}`}>
        <h3
          className={`font-display leading-snug font-bold ${big ? "text-xl md:text-2xl" : "text-base sm:text-lg"}`}
        >
          {item.name}
        </h3>
        {item.description && (
          <span
            className={`text-muted-foreground ${big ? "text-base" : "line-clamp-2 text-sm max-sm:hidden"}`}
          >
            {item.description}
          </span>
        )}
        <Prices item={item} className={`text-gold ${big ? "text-xl" : "text-base sm:text-lg"}`} />
      </span>
    </button>
  );
}
