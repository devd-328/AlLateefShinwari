import Image from "next/image";
import { Tilt } from "../Depth";

// Owner-supplied biryani photo (2026-11-23) replaces the placeholder 3D karahi. Slow turn is off under reduced motion.
export function HeroStage() {
  return (
    <Tilt max={12}>
      <div className="relative aspect-square w-full" data-hero-mode="photo">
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
