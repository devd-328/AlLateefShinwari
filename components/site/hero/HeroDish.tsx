"use client";
import Image from "next/image";
import { formatPkr, fromPrice, type MenuItem } from "@/lib/menu-types";
import { setMenuUi } from "@/lib/menu-ui";

/** A small plate on the hero table. Tapping it opens the dish, ready to order. */
export function HeroDish({ item, className }: { item: MenuItem; className: string }) {
  if (!item.image_url) return null;
  return (
    <button
      type="button"
      onClick={() => setMenuUi({ item })}
      aria-label={`Order ${item.name}, from ${formatPkr(fromPrice(item))}`}
      aria-haspopup="dialog"
      className={`group absolute aspect-square w-[28%] rounded-full ${className}`}
    >
      <span className="absolute inset-0 overflow-hidden rounded-full border-2 border-gold shadow-lg">
        <Image
          src={item.image_url}
          alt=""
          fill
          sizes="204px"
          className="object-cover transition-transform duration-(--duration-slow) ease-standard motion-safe:group-hover:scale-110"
        />
      </span>
      <span className="theme-light absolute bottom-0 left-1/2 flex -translate-x-1/2 translate-y-1/4 flex-col rounded-md bg-surface px-2.5 py-1 text-center text-xs whitespace-nowrap text-cream shadow-md lg:text-sm">
        <span className="font-semibold max-lg:hidden">{item.name}</span>
        <span className="font-semibold text-gold">
          {item.variants.length > 1 && <span className="font-normal">from </span>}
          {formatPkr(fromPrice(item))}
        </span>
      </span>
    </button>
  );
}
