import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { CONTACT, SITE, mapsSearchUrl, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Call or WhatsApp ${SITE.displayName} on ${CONTACT.phoneLocal}. ${CONTACT.address}.`,
};

const button =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 font-semibold transition-colors duration-(--duration-fast) ease-standard";
const textLink = "inline-flex min-h-11 items-center text-gold underline underline-offset-4";
const outline = `${button} border border-border bg-surface hover:bg-surface-raised`;

// No embedded Google map: it would set Google cookies, which the Cookie Policy says we do not use.
export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-4 pt-24 pb-12 md:grid-cols-[1fr_minmax(0,18rem)] md:items-start md:px-8">
      <div>
        <h1 className="text-2xl font-bold text-gold">Contact Us</h1>
        <p className="mt-3">
          For orders, questions or a problem with your food, call or message us.
        </p>

        <a
          href={`tel:${CONTACT.phoneE164}`}
          className="mt-6 inline-flex min-h-11 items-center font-display text-3xl font-bold whitespace-nowrap hover:text-gold"
        >
          {CONTACT.phoneLocal}
        </a>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={`tel:${CONTACT.phoneE164}`}
            className={`${button} bg-red text-on-red hover:bg-red-hover`}
          >
            <Phone aria-hidden className="size-5" />
            Call
          </a>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={outline}>
            <MessageCircle aria-hidden className="size-5" />
            WhatsApp
          </a>
        </div>
        <p className="mt-4">
          Email{" "}
          <a href={`mailto:${CONTACT.email}`} className={textLink}>
            {CONTACT.email}
          </a>
        </p>

        <section className="mt-6 border-t border-border pt-6">
          <h2 className="text-xl font-semibold">Find us</h2>
          <address className="mt-3 max-w-md not-italic">{CONTACT.address}</address>
          <a
            href={mapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${outline} mt-4`}
          >
            <MapPin aria-hidden className="size-5" />
            Open in Google Maps
          </a>
        </section>
      </div>

      <DeveloperCard />
    </div>
  );
}

/** Small credit card for the site's developer. */
function DeveloperCard() {
  return (
    <section aria-labelledby="developer" className="w-full">
      <h2 id="developer" className="mb-2 font-body text-xs text-muted-foreground">
        Website by
      </h2>
      <div className="flex items-center gap-3 rounded-lg border border-border bg-surface p-3">
        <Image
          src="/images/dev-das.webp"
          alt=""
          width={44}
          height={44}
          className="size-11 shrink-0 rounded-full border border-border object-cover"
        />
        <div className="min-w-0 flex-1">
          <p className="font-semibold">Dev Das</p>
          <p className="text-xs text-muted-foreground">Full Stack Developer</p>
        </div>
        <a
          href="https://devdas.tech/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-gold hover:text-gold-hover"
        >
          Portfolio
          <ArrowUpRight aria-hidden className="size-4" />
        </a>
      </div>
    </section>
  );
}
