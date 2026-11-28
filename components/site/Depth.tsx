"use client";
import { useEffect, useRef, useState } from "react";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const touch = () => window.matchMedia("(pointer: coarse)").matches;

/** Pointer-driven 3D tilt (mouse only, off under reduced motion). max = degrees at the edge. */
export function Tilt({
  children,
  max = 8,
  className = "",
}: {
  children: React.ReactNode;
  max?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || reduced() || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateX(${-y * max}deg) rotateY(${x * max}deg) translateZ(0)`;
  };
  const leave = () => ref.current && (ref.current.style.transform = "");
  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      className={`transition-transform duration-(--duration-base) ease-standard ${className}`}
    >
      {children}
    </div>
  );
}

/** Scroll reveal that swings content up from a tilted plane, like a card turning toward you. */
export function Rise({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(true); // visible by default: no-JS and reduced motion keep it static
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced() || touch()) return; // phones: no reveal, so fast scrolling never shows blank space
    if (el.getBoundingClientRect().top < window.innerHeight) return; // already on screen
    setShown(false);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="perspective-[1200px]">
      <div
        ref={ref}
        className={`origin-bottom transition-[opacity,transform] duration-(--duration-scene) ease-emphasized ${shown ? "opacity-100" : "translate-y-10 rotate-x-[18deg] opacity-0"} ${className}`}
      >
        {children}
      </div>
    </div>
  );
}

/** Flat gold divider in a Mughal tile style: lines with a four-petal knot. No gradients, no glow. */
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 240 24"
      className={`h-6 w-48 fill-none stroke-gold ${className}`}
      strokeWidth="1.5"
    >
      <path d="M0 12 H88 M152 12 H240" />
      <path d="M96 12 l6-6 6 6-6 6z M132 12 l6-6 6 6-6 6z" className="fill-gold" />
      <path d="M120 2 C128 8 128 16 120 22 C112 16 112 8 120 2Z M110 12 C116 4 124 4 130 12 C124 20 116 20 110 12Z" />
      <circle cx="120" cy="12" r="2" className="fill-gold" />
    </svg>
  );
}
