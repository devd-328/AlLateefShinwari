"use client";
import { useEffect } from "react";
import { loadGsap } from "@/lib/gsap";
import { useMediaQuery } from "@/lib/use-media-query";

// Lenis smooth scroll driven by GSAP's ticker so ScrollTrigger stays in sync (setup from the Lenis README).
// Off under reduced motion. Touch devices keep native scrolling (Lenis default syncTouch: false).
export function SmoothScroll() {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  useEffect(() => {
    if (reduceMotion !== false) return;
    let cleanup = () => {};
    let cancelled = false;
    Promise.all([import("lenis"), loadGsap()]).then(
      ([{ default: Lenis }, { gsap, ScrollTrigger }]) => {
        if (cancelled) return;
        const lenis = new Lenis({ anchors: true, autoToggle: true }); // pauses while the page is scroll-locked (globals.css);
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        cleanup = () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      },
    );
    return () => {
      cancelled = true;
      cleanup();
    };
  }, [reduceMotion]);
  return null;
}
