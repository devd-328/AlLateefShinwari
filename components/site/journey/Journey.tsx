"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { loadGsap } from "@/lib/gsap";
import { Ornament, Tilt } from "../Depth";
import { JOURNEY_STOPS } from "@/lib/journey";
import { useMediaQuery } from "@/lib/use-media-query";

// Brain/08 S2. Desktop: a tall section with a sticky stage; ScrollTrigger cross-fades one dish photo per stop.
// Mobile or reduced motion: a swipeable row of dish cards with the same photos.
// Nothing renders until the mode is known. It sits below the fold, so no visible shift.
export function Journey() {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const mobile = useMediaQuery("(max-width: 767px), (pointer: coarse)");
  const mode =
    reduceMotion === null || mobile === null ? "pending" : reduceMotion ? "static" : "motion";
  const pinned = mode === "motion" && !mobile;
  return (
    <section
      id="dishes"
      aria-label="Signature dishes"
      className="scroll-mt-16"
      data-journey-mode={mode === "pending" ? "pending" : pinned ? "pinned" : "stacked"}
    >
      {mode === "pending" ? null : pinned ? <PinnedJourney /> : <StackedJourney />}
    </section>
  );
}

function StopText({ stop }: { stop: (typeof JOURNEY_STOPS)[number] }) {
  return (
    <>
      <h2 className="text-3xl font-bold text-gold">{stop.name}</h2>
      <Ornament className="-ml-1" />
      <p className="text-lg text-muted-foreground">{stop.line}</p>
    </>
  );
}

function PinnedJourney() {
  const section = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let kill = () => {};
    let cancelled = false;
    loadGsap().then(({ ScrollTrigger }) => {
      if (cancelled || !section.current) return;
      const st = ScrollTrigger.create({
        trigger: section.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => setActive(Math.round(self.progress * (JOURNEY_STOPS.length - 1))),
      });
      kill = () => st.kill();
    });
    return () => {
      cancelled = true;
      kill();
    };
  }, []);

  return (
    // 100vh of scroll per stop (brain/08).
    <div ref={section} className="relative h-[400vh]">
      <div className="sticky top-0 mx-auto grid h-dvh max-w-(--content-max) grid-cols-2 items-center gap-8 px-8 lg:px-12">
        <div className="relative h-40">
          {JOURNEY_STOPS.map((stop, i) => (
            <div
              key={stop.key}
              aria-hidden={i !== active}
              className={`absolute inset-0 flex flex-col justify-center gap-3 transition-opacity duration-(--duration-slow) ease-emphasized ${i === active ? "opacity-100" : "opacity-0"}`}
            >
              <StopText stop={stop} />
            </div>
          ))}
          <ol className="absolute -bottom-12 left-0 flex gap-2" aria-label="Journey progress">
            {JOURNEY_STOPS.map((stop, i) => (
              <li
                key={stop.key}
                aria-current={i === active ? "step" : undefined}
                className={`h-1 w-8 rounded-full transition-colors duration-(--duration-base) ease-standard ${i === active ? "bg-gold" : "bg-border"}`}
              >
                <span className="sr-only">{stop.name}</span>
              </li>
            ))}
          </ol>
        </div>
        <Tilt max={10}>
          <div
            data-journey-stage
            className="relative aspect-square w-full overflow-hidden rounded-t-full rounded-b-lg border-4 border-gold shadow-lg"
          >
            {JOURNEY_STOPS.map((stop, i) => (
              <Image
                key={stop.key}
                src={stop.photo}
                alt=""
                fill
                sizes="50vw"
                className={`object-cover transition-opacity duration-(--duration-slow) ease-emphasized ${i === active ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
        </Tilt>
      </div>
    </div>
  );
}

/** Phones and reduced motion: one swipeable row of dish cards (next card peeks in), a grid on wider screens. */
function StackedJourney() {
  return (
    <div className="mx-auto max-w-(--content-max) py-16 md:px-8 lg:px-12">
      <div className="mb-6 flex flex-col items-center gap-2 px-4 text-center">
        <h2 className="text-3xl font-bold text-gold">Signature Dishes</h2>
        <Ornament />
      </div>
      <ul className="flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto px-4 pb-2 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
        {JOURNEY_STOPS.map((stop) => (
          <li
            key={stop.key}
            className="flex w-[78%] shrink-0 snap-center flex-col gap-3 rounded-lg border border-border bg-surface p-3 md:w-auto"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-t-full rounded-b-md border-2 border-gold">
              <Image
                src={stop.photo}
                alt=""
                fill
                sizes="(max-width: 767px) 78vw, (max-width: 1023px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <h3 className="text-center text-xl font-bold text-gold">{stop.name}</h3>
            <p className="text-center text-sm text-muted-foreground">{stop.line}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
