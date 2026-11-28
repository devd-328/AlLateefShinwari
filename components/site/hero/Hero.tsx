import Image from "next/image";
import Link from "next/link";
import { CONTACT, SITE } from "@/lib/site";
import { HeroBackdrop } from "./HeroBackdrop";
import { HeroStage } from "./HeroStage";

const button =
  "inline-flex min-h-11 items-center justify-center rounded-md px-6 py-3 text-base font-semibold transition-colors duration-(--duration-fast) ease-standard";

// Brain/08 S1. Text and buttons are server-rendered so they paint first.
export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-dvh items-center overflow-hidden pt-16"
    >
      <HeroBackdrop />
      <div className="relative mx-auto grid w-full max-w-(--content-max) items-center gap-8 px-4 py-6 md:grid-cols-2 md:px-8 lg:px-12">
        <div className="flex flex-col items-center gap-6 text-center md:items-start md:text-left">
          <Image
            src="/images/allateefshinwari.jpg"
            alt={`${SITE.displayName} logo`}
            width={112}
            height={112}
            priority
            className="rounded-full max-md:hidden" // phones: navbar already shows the logo; room goes to the plate (D041)
          />
          <h1 className="text-hero font-bold text-gold">{SITE.displayName}</h1>
          <p className="text-lg text-muted-foreground">{SITE.tagline}</p>
          <div className="flex flex-wrap justify-center gap-4 md:justify-start">
            <Link href="#menu" className={`${button} bg-red text-on-red hover:bg-red-hover`}>
              Order Now
            </Link>
            <a
              href={`tel:${CONTACT.phoneE164}`}
              className={`${button} border border-gold text-gold hover:bg-surface`}
            >
              Call {CONTACT.phoneLocal}
            </a>
          </div>
        </div>
        <HeroStage />
      </div>
    </section>
  );
}
