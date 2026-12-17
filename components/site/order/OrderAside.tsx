import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { CONTACT, mapsSearchUrl } from "@/lib/site";
import type { OrderStatus } from "@/lib/orders";
import { Ornament } from "../Depth";

// Side photo per status, reusing the Journey photos. Copy is [ASSUMED] (brain/15).
const SCENE: Record<OrderStatus | "none", { photo: string; line: string }> = {
  none: { photo: "/images/journey-karahi.jpg", line: "Hot from our kitchen to your door." },
  verifying: {
    photo: "/images/journey-naan.jpg",
    line: "We have your receipt and are checking your payment.",
  },
  new: {
    photo: "/images/journey-naan.jpg",
    line: "We have your order. The kitchen is getting ready.",
  },
  cooking: { photo: "/images/journey-karahi.jpg", line: "Your food is on the fire right now." },
  on_the_way: { photo: "/images/journey-tikka.jpg", line: "Packed hot and heading to you." },
  delivered: {
    photo: "/images/journey-kunafa.jpg",
    line: "Enjoy your meal. Thank you for ordering.",
  },
  cancelled: { photo: "/images/journey-kunafa.jpg", line: "We hope to cook for you soon." },
};

/** Desktop side column for /order/<token> and /orders: status photo plus contact card. */
export function OrderAside({ status }: { status?: OrderStatus }) {
  const scene = SCENE[status ?? "none"];
  return (
    <aside className="flex flex-col gap-6 lg:sticky lg:top-24">
      <figure className="flex flex-col items-center gap-3 text-center">
        <div className="relative aspect-square w-full max-w-72 overflow-hidden rounded-t-full rounded-b-md border-2 border-gold shadow-md lg:max-w-none">
          <Image
            src={scene.photo}
            alt=""
            fill
            sizes="(max-width: 1023px) 18rem, 24rem"
            className="object-cover"
            priority
          />
        </div>
        <Ornament />
        <figcaption className="text-lg font-semibold text-gold">{scene.line}</figcaption>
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
