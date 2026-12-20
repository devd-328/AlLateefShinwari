import { MapPin, Phone } from "lucide-react";
import { CONTACT, mapsSearchUrl } from "@/lib/site";
import type { OrderStatus } from "@/lib/orders";
import { Ornament } from "../Depth";
import { StatusScene } from "./StatusScene";

// Line under the status drawing. Copy is [ASSUMED] (brain/15).
const LINE: Record<OrderStatus | "none", string> = {
  none: "Hot from our kitchen to your door.",
  verifying: "We have your receipt and are checking your payment.",
  new: "We have your order. The kitchen is getting ready.",
  cooking: "Your food is on the fire right now.",
  on_the_way: "Packed hot and heading to you.",
  delivered: "Enjoy your meal. Thank you for ordering.",
  cancelled: "We hope to cook for you soon.",
};

/** Desktop side column for /order/<token> and /orders: animated status drawing plus contact card. */
export function OrderAside({ status }: { status?: OrderStatus }) {
  const line = LINE[status ?? "none"];
  return (
    <aside className="flex flex-col gap-6 lg:sticky lg:top-24">
      <figure className="flex flex-col items-center gap-3 text-center">
        {/* On desktop the arch shrinks to the screen height so the whole column fits and stays pinned. */}
        <div className="aspect-square w-full max-w-72 overflow-hidden rounded-t-full rounded-b-md border-2 border-gold shadow-md lg:max-w-[min(100%,calc(100svh_-_22rem))]">
          <StatusScene status={status} />
        </div>
        <Ornament />
        <figcaption className="text-lg font-semibold text-gold">{line}</figcaption>
      </figure>
      <div className="flex flex-col gap-3 rounded-lg border border-border bg-surface-raised p-4 text-sm">
        <a href={mapsSearchUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3">
          <MapPin aria-hidden className="size-5 shrink-0 text-gold" />
          <span>{CONTACT.address}</span>
        </a>
        <a
          href={`tel:${CONTACT.phoneE164}`}
          className="flex min-h-11 items-center gap-3 font-semibold"
        >
          <Phone aria-hidden className="size-5 shrink-0 text-gold" />
          {CONTACT.phoneLocal}
        </a>
      </div>
    </aside>
  );
}
