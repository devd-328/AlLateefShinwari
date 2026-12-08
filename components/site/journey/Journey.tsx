import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Ornament } from "../Depth";
import { JOURNEY_STOPS } from "@/lib/journey";

// Signature dishes (D052): round plates with a gold ring, like the hero, 2x2 on phones and 4 across on desktop.
// Each photo turns a little as the section scrolls past (.plate-turn). Each plate jumps to its category in the menu.
export function Journey() {
  return (
    <section id="dishes" aria-label="Signature dishes" className="scroll-mt-16">
      <div className="mx-auto max-w-(--content-max) px-4 pt-16 md:px-8 lg:px-12">
        <div className="mb-8 flex flex-col items-center gap-2 text-center">
          <h2 className="text-3xl font-bold text-gold">Signature Dishes</h2>
          <Ornament />
        </div>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-8">
          {JOURNEY_STOPS.map((stop) => (
            <li key={stop.key} className="flex">
              <a
                href={`#cat-${stop.menu}`}
                data-journey-card
                className="group flex w-full flex-col items-center gap-2 text-center"
              >
                {/* A square photo turning inside a circle never shows its corners, so no zoom is needed.
                    overflow-clip, not hidden: a hidden box is a scroll container and would capture the view() timeline. */}
                <div className="relative aspect-square w-full max-w-56 overflow-clip rounded-full border-2 border-gold shadow-lg transition-transform duration-(--duration-base) ease-standard motion-safe:group-hover:scale-105">
                  <Image
                    src={stop.photo}
                    alt=""
                    fill
                    sizes="(max-width: 1023px) 45vw, 224px"
                    className="plate-turn object-cover"
                  />
                </div>
                <h3 className="mt-2 text-xl font-bold text-gold">{stop.name}</h3>
                <p className="flex-1 text-sm text-muted-foreground">{stop.line}</p>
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
