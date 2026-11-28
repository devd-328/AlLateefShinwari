import Image from "next/image";
import { Tilt } from "../Depth";

// Owner-supplied biryani photo (2026-11-23) replaces the placeholder 3D karahi. Slow turn is off under reduced motion.
export function HeroStage() {
  return (
    <Tilt max={12}>
      {/* Capped by viewport height so the whole plate shows on the first screen.
          Desktop: minus navbar and padding (7rem). Phones (stacked): also minus the heading, tagline and buttons (23rem; 27rem under 360px wide, where the buttons wrap). */}
      <div
        className="relative mx-auto aspect-square w-full max-w-[calc(100dvh-23rem)] max-[359px]:max-w-[calc(100dvh-27rem)] md:max-w-[calc(100dvh-7rem)]"
        data-hero-mode="photo"
      >
        <Image
          src="/images/hero-biryani.webp"
          alt="A plate of chicken biryani topped with fresh coriander"
          fill
          priority
          sizes="(max-width: 767px) 100vw, 50vw"
          className="object-contain motion-safe:animate-[spin_90s_linear_infinite]"
        />
      </div>
    </Tilt>
  );
}
