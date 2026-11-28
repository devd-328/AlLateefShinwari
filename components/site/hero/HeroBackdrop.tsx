"use client";
import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/lib/use-media-query";
import { heroInput, subscribeHeroInput } from "./hero-input";

// Three flat mountain silhouettes (solid token fills, no gradients). Depth factors per brain/08 S1.
const LAYERS = [
  {
    depth: 0.2,
    className: "fill-mountain-far",
    d: "M0 260 L140 150 L230 210 L360 90 L470 190 L560 130 L700 230 L820 110 L940 200 L1060 140 L1200 220 L1200 400 L0 400 Z",
  },
  {
    depth: 0.4,
    className: "fill-mountain-mid",
    d: "M0 300 L110 230 L240 290 L380 180 L520 280 L640 210 L780 300 L900 200 L1040 280 L1200 240 L1200 400 L0 400 Z",
  },
  {
    depth: 0.7,
    className: "fill-mountain-near",
    d: "M0 340 L160 290 L300 340 L450 270 L620 340 L760 300 L900 350 L1060 290 L1200 330 L1200 400 L0 400 Z",
  },
];
const MAX_SHIFT_PX = 24;

export function HeroBackdrop() {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const refs = useRef<(SVGSVGElement | null)[]>([]);

  useEffect(() => {
    // Pointer parallax only: phones skip the frame loop entirely (it caused scroll lag).
    if (reduceMotion !== false || window.matchMedia("(pointer: coarse)").matches) return;
    const unsubscribe = subscribeHeroInput();
    const cur = { x: 0, y: 0 };
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const dx = heroInput.x - cur.x;
      const dy = heroInput.y - cur.y;
      if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) return; // settled: no style writes
      cur.x += dx * 0.05;
      cur.y += dy * 0.05;
      refs.current.forEach((el, i) => {
        const s = LAYERS[i].depth * MAX_SHIFT_PX;
        if (el) el.style.transform = `translate3d(${-cur.x * s}px, ${-cur.y * s * 0.3}px, 0)`;
      });
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      unsubscribe();
    };
  }, [reduceMotion]);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 overflow-hidden"
    >
      {LAYERS.map((layer, i) => (
        <svg
          key={layer.className}
          ref={(el) => {
            refs.current[i] = el;
          }}
          viewBox="0 0 1200 400"
          preserveAspectRatio="none"
          className="absolute -inset-x-8 bottom-0 h-full w-[calc(100%+var(--space-8))]"
        >
          <path d={layer.d} className={layer.className} />
        </svg>
      ))}
    </div>
  );
}
