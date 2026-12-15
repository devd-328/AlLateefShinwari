"use client";
import { useId, useRef } from "react";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

/** The logo's mountain line along the bottom edge of a photo or band: two flat ranges, one behind the other.
 *  back / front are fill classes; give the height in className. */
export function Ridge({
  back,
  front,
  className = "",
}: {
  back: string;
  front: string;
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 60"
      preserveAspectRatio="none"
      className={`absolute -bottom-px -left-px w-[calc(100%+2px)] ${className}`}
    >
      <path
        className={back}
        d="M0 40 L45 14 L80 32 L130 4 L175 30 L215 16 L262 36 L315 8 L360 28 L400 18 V54 H0Z"
      />
      <path
        className={front}
        d="M0 52 L60 30 L105 46 L165 22 L225 48 L280 32 L335 50 L400 34 V60 H0Z"
      />
    </svg>
  );
}

/** Truck-art border strip ("patti"): flat petals and diamonds repeated edge to edge. No gradients, no glow. */
export function Patti() {
  const id = useId();
  return (
    <svg aria-hidden className="theme-dark relative block h-6 w-full bg-bg">
      <defs>
        <pattern id={id} width="64" height="24" patternUnits="userSpaceOnUse">
          <path d="M0 0 H64 V2 H0Z M0 22 H64 V24 H0Z" className="fill-gold" />
          <path d="M16 4 L28 12 L16 20 L4 12Z" className="fill-red" />
          <path d="M16 8 L22 12 L16 16 L10 12Z" className="fill-gold" />
          <path
            d="M48 12 C44 9 44 6 48 4 C52 6 52 9 48 12Z M48 12 C52 15 52 18 48 20 C44 18 44 15 48 12Z"
            className="fill-cream"
          />
          <path
            d="M48 12 C44 15 39 15 36 12 C39 9 44 9 48 12Z M48 12 C52 9 57 9 60 12 C57 15 52 15 48 12Z"
            className="fill-success"
          />
          <circle cx="48" cy="12" r="2" className="fill-gold" />
          <circle cx="32" cy="12" r="1.5" className="fill-gold" />
          <path
            d="M0 10.5 a1.5 1.5 0 0 1 0 3Z M64 10.5 a1.5 1.5 0 0 0 0 3Z"
            className="fill-gold"
          />
        </pattern>
      </defs>
      <rect width="100%" height="24" fill={`url(#${id})`} />
    </svg>
  );
}
