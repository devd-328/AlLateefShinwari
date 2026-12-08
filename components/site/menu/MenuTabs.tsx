"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { loadGsap } from "@/lib/gsap";
import type { MenuCategory, MenuItem } from "@/lib/menu-types";
import { Ornament, Tilt } from "../Depth";
import { ItemSheet } from "./ItemSheet";
import { MenuCard } from "./MenuCard";

// App-style menu (KFC-like): every category is on one long page; a sticky chip bar under the navbar
// highlights the category in view and jumps to a category on tap.
export function MenuTabs({ categories }: { categories: MenuCategory[] }) {
  const [active, setActive] = useState(categories[0].slug);
  const [picked, setPicked] = useState<MenuItem | null>(null);
  const bar = useRef<HTMLUListElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const tappedAt = useRef(0); // the spy pauses while a chip tap scrolls the page

  // Scroll spy: the last category whose top has passed the sticky bars; at the page bottom, the last one
  // (short final categories can never reach the top).
  useEffect(() => {
    const els = categories.map((c) => document.getElementById(`cat-${c.slug}`));
    let frame = 0;
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(spy); // at most one layout read per frame
    };
    const spy = () => {
      frame = 0;
      if (performance.now() - tappedAt.current < 1500) return;
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      let i = 0;
      els.forEach((el, j) => {
        if (el && el.getBoundingClientRect().top <= 160) i = j;
      });
      if (atEnd && (els.at(-1)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight) {
        i = els.length - 1;
      }
      setActive(categories[i].slug);
    };
    spy();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [categories]);

  // Card scroll motion (D049): each card flips up from a tilted plane and lifts in, cards entering
  // together one after another; the dish photo turns and zooms slightly as the card crosses the screen.
  useEffect(() => {
    const root = list.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-card]");
        gsap.set(cards, {
          opacity: 0, // not visibility: hidden cards stay in Tab order; focus scrolls them in, which reveals them
          y: 48,
          rotateX: 35,
          transformPerspective: 900,
          transformOrigin: "50% 100%",
        });
        ScrollTrigger.batch(cards, {
          once: true,
          start: "top 95%",
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              rotateX: 0,
              duration: 0.7,
              ease: "power3.out",
              stagger: 0.12,
              clearProps: "transform", // hand the card back to the hover tilt
            }),
        });
        // Scale stays above 1.12 so a 5 degree turn never shows the card's corners.
        gsap.utils.toArray<HTMLElement>("[data-card-photo]").forEach((img) =>
          gsap.fromTo(
            img,
            { rotate: -5, scale: 1.3 },
            {
              rotate: 5,
              scale: 1.14,
              ease: "none",
              scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: true },
            },
          ),
        );
      }, root);
    });
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [categories]);

  // Keep the active chip visible in the horizontally scrolling bar.
  useEffect(() => {
    const chip = bar.current?.querySelector<HTMLElement>(`[data-slug="${active}"]`);
    if (chip && bar.current) {
      bar.current.scrollTo({ left: chip.offsetLeft - 16, behavior: "smooth" });
    }
  }, [active]);

  return (
    <>
      <div className="sticky top-16 z-20 -mx-4 border-b border-border bg-bg md:-mx-8 lg:-mx-12">
        <ul
          ref={bar}
          aria-label="Menu categories"
          className="flex [scrollbar-width:none] gap-2 overflow-x-auto px-4 py-3 md:px-8 lg:px-12"
        >
          {categories.map((c) => (
            <li key={c.id} data-slug={c.slug} className="shrink-0">
              <a
                href={`#cat-${c.slug}`}
                onClick={() => {
                  tappedAt.current = performance.now();
                  setActive(c.slug);
                }}
                aria-current={active === c.slug ? "true" : undefined}
                className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold whitespace-nowrap transition-colors duration-(--duration-fast) ease-standard ${active === c.slug ? "border-gold bg-gold text-on-gold" : "border-border bg-surface text-cream hover:border-gold hover:text-gold"}`}
              >
                {c.name}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div ref={list} className="flex flex-col gap-16 pt-10">
        {categories.map((c) => {
          const photo = c.image_url ?? c.items.find((i) => i.image_url)?.image_url;
          return (
            <section
              key={c.id}
              id={`cat-${c.slug}`}
              aria-labelledby={`cat-${c.slug}-h`}
              className="scroll-mt-36"
            >
              <>
                <div className="mb-6 flex items-center gap-5">
                  {photo && (
                    <Tilt max={14} className="shrink-0">
                      <div className="relative size-24 overflow-hidden rounded-t-full rounded-b-lg border-2 border-gold shadow-lg md:size-28">
                        <Image src={photo} alt="" fill sizes="112px" className="object-cover" />
                      </div>
                    </Tilt>
                  )}
                  <div className="flex flex-col gap-1">
                    <h3 id={`cat-${c.slug}-h`} className="text-2xl font-bold text-gold">
                      {c.name}
                    </h3>
                    <Ornament className="-ml-1 w-36" />
                  </div>
                </div>
                <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
                  {c.items.map((item) => (
                    <li key={item.id} data-card>
                      <MenuCard item={item} onOpen={setPicked} />
                    </li>
                  ))}
                </ul>
              </>
            </section>
          );
        })}
      </div>
      <ItemSheet item={picked} onClose={() => setPicked(null)} />
    </>
  );
}
