import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Ornament } from "../Depth";
import { JOURNEY_STOPS } from "@/lib/journey";

// Signature dishes (D042): one row of dish cards on every screen, about one screen tall.
// Phones: swipeable row (next card peeks in). Tablet: 2 columns. Desktop: 4 across.
// Each card jumps to its category in the menu.
export function Journey() {
  return (
    <section id="dishes" aria-label="Signature dishes" className="scroll-mt-16">
      <div className="mx-auto max-w-(--content-max) py-16 md:px-8 lg:px-12">
        <div className="mb-6 flex flex-col items-center gap-2 px-4 text-center">
          <h2 className="text-3xl font-bold text-gold">Signature Dishes</h2>
          <Ornament />
        </div>
        <ul className="flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto px-4 pb-2 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
          {JOURNEY_STOPS.map((stop) => (
            <li key={stop.key} className="flex w-[78%] shrink-0 snap-center md:w-auto">
              <a
                href={`#cat-${stop.menu}`}
                data-journey-card
                className="group flex w-full flex-col gap-3 rounded-lg border border-border bg-surface p-3 shadow-sm transition-[border-color,box-shadow] duration-(--duration-base) ease-standard hover:border-gold hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-t-full rounded-b-md border-2 border-gold">
                  <Image
                    src={stop.photo}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 78vw, (max-width: 1023px) 50vw, 25vw"
                    className="object-cover transition-transform duration-(--duration-slow) ease-emphasized motion-safe:group-hover:scale-105"
                  />
                </div>
                <h3 className="text-center text-xl font-bold text-gold">{stop.name}</h3>
                <p className="flex-1 text-center text-sm text-muted-foreground">{stop.line}</p>
                <span className="inline-flex min-h-11 items-center justify-center gap-1 text-sm font-semibold text-gold">
                  See on menu
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform duration-(--duration-fast) ease-standard group-hover:translate-x-1"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
