"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { loadGsap } from "@/lib/gsap";
import { Ridge } from "../Depth";
import { categoryPhoto, formatPkr, fromPrice, type MenuCategory } from "@/lib/menu-types";
import { MenuCard } from "./MenuCard";

// App-style menu (KFC-like): every category is on one long page; a sticky chip bar under the navbar
// highlights the category in view and jumps to a category on tap.
export function MenuTabs({ categories }: { categories: MenuCategory[] }) {
  const [active, setActive] = useState(categories[0].slug);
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
          // The tilted start pose sits about 140px below the card's real place; without this a card
          // already on screen would stay hidden, leaving the page blank.
          start: "top bottom+=140",
          onEnter: (batch) => {
            // A jump to a far category enters every card on the way: those above the screen must not delay the ones in view.
            const above = batch.filter((card) => card.getBoundingClientRect().bottom < 0).length;
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              rotateX: 0,
              duration: 0.7,
              ease: "power3.out",
              stagger: (i: number) => Math.max(0, i - above) * 0.06,
              clearProps: "transform", // hand the card back to the hover tilt
            });
          },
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
      <div className="sticky top-16 z-20 -mx-4 flex items-center border-b border-border bg-bg md:-mx-8 lg:-mx-12">
        <ul
          ref={bar}
          aria-label="Menu categories"
          className="flex min-w-0 flex-1 [scrollbar-width:none] gap-2 overflow-x-auto px-4 py-3 md:pl-8 lg:pl-12"
        >
          {categories.map((c) => {
            const photo = categoryPhoto(c);
            return (
              <li key={c.id} data-slug={c.slug} className="shrink-0">
                <a
                  href={`#cat-${c.slug}`}
                  onClick={() => {
                    tappedAt.current = performance.now();
                    setActive(c.slug);
                  }}
                  aria-current={active === c.slug ? "true" : undefined}
                  className={`inline-flex min-h-12 items-center gap-2 rounded-full border pr-4 ${photo ? "pl-1" : "pl-4"} text-sm font-semibold whitespace-nowrap transition-colors duration-(--duration-fast) ease-standard ${active === c.slug ? "border-red bg-red text-on-red" : "border-border bg-surface text-cream hover:border-gold hover:text-gold"}`}
                >
                  {photo && (
                    <Image
                      src={photo}
                      alt=""
                      width={40}
                      height={40}
                      className="size-10 rounded-full object-cover"
                    />
                  )}
                  {c.name}
                </a>
              </li>
            );
          })}
        </ul>
        {/* A mouse cannot swipe the chips: arrows move them. */}
        <div className="flex gap-2 pr-8 max-md:hidden lg:pr-12 pointer-coarse:hidden">
          {[
            { label: "Previous categories", by: -400, Icon: ChevronLeft },
            { label: "More categories", by: 400, Icon: ChevronRight },
          ].map(({ label, by, Icon }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onClick={() => bar.current?.scrollBy({ left: by, behavior: "smooth" })}
              className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-surface text-cream transition-colors duration-(--duration-fast) hover:border-gold hover:text-gold"
            >
              <Icon aria-hidden className="size-5" />
            </button>
          ))}
        </div>
      </div>

      <div ref={list} className="flex flex-col gap-12 pt-6">
        {categories.map((c) => {
          const sun = c.items.find((i) => i.image_url)?.image_url ?? c.image_url; // dish photos are larger
          return (
            <section
              key={c.id}
              id={`cat-${c.slug}`}
              aria-labelledby={`cat-${c.slug}-h`}
              className="scroll-mt-36"
            >
              {/* Category band (D058): a dish rises like the sun behind the mountains of the logo. */}
              <div className="theme-cloth relative mb-4 h-32 overflow-hidden rounded-lg bg-bg text-cream sm:h-40">
                {sun && (
                  <div className="absolute right-4 bottom-1 size-28 overflow-hidden rounded-full border-2 border-gold sm:right-16 sm:bottom-2 sm:size-36">
                    <Image src={sun} alt="" fill sizes="200px" className="object-cover" />
                  </div>
                )}
                <Ridge back="fill-mountain-mid" front="fill-mountain-near" className="h-1/2" />
                <div className="relative flex h-full flex-col justify-center px-4 pr-34 sm:px-8 sm:pr-60">
                  <h3 id={`cat-${c.slug}-h`} className="text-2xl font-bold sm:text-3xl">
                    {c.name}
                  </h3>
                  <p className="text-sm sm:text-base">
                    {c.items.length} {c.items.length === 1 ? "item" : "items"} from{" "}
                    {formatPkr(Math.min(...c.items.map(fromPrice)))}
                  </p>
                </div>
              </div>
              {/* Six dishes get one full row on big laptops, so no card sits alone below. */}
              <ul
                className={`grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 ${c.items.length === 6 ? "wide:grid-cols-6" : "wide:grid-cols-5"}`}
              >
                {c.items.map((item) => (
                  <li key={item.id} data-card>
                    <MenuCard item={item} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
