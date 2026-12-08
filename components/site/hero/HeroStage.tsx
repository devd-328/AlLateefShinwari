import Image from "next/image";
import { Tilt } from "../Depth";

// Malai platter photo (owner-supplied stock, D051), cropped to a circle inside the tray so it can turn slowly.
// The gold ring and shadow sit on the still wrapper; only the photo turns. Slow turn is off under reduced motion.
export function HeroStage() {
  return (
    <Tilt max={12}>
      {/* Capped by viewport height so the whole plate shows on the first screen.
          Desktop: minus navbar and padding (7rem). Phones (stacked): also minus the heading, tagline and buttons (23rem; 27rem under 360px wide, where the buttons wrap).
          Never wider than the 434 px source, so it is not upscaled. */}
      <div
        className="relative mx-auto aspect-square w-full max-w-[min(434px,calc(100dvh-23rem))] overflow-hidden rounded-full border-2 border-gold shadow-lg max-[359px]:max-w-[min(434px,calc(100dvh-27rem))] md:max-w-[min(434px,calc(100dvh-7rem))]"
        data-hero-mode="photo"
      >
        <Image
          src="/images/hero-malai-platter-round.webp"
          alt="A malai platter with seekh kebabs, grilled chicken and malai boti on rice, with fresh salad"
          fill
          priority
          sizes="(max-width: 767px) 100vw, 434px"
          className="object-cover motion-safe:animate-[spin_90s_linear_infinite]"
        />
      </div>
    </Tilt>
  );
}
