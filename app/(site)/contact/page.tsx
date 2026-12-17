import type { Metadata } from "next";
import Image from "next/image";
import { CodeXml, MapPin, MessageCircle, Phone } from "lucide-react";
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
    <div className="mx-auto grid max-w-5xl gap-10 px-4 pt-24 pb-12 md:grid-cols-[1fr_minmax(0,20rem)] md:items-center md:px-8">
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

const DEVELOPER = [
  ["name", "Dev Das"],
  ["role", "Full Stack Developer"],
  ["site", "devdas.tech"],
  ["email", "devdas.tech10@gmail.com"],
];

/** The developer's details as a small code editor window. */
function DeveloperCard() {
  return (
    <section
      aria-labelledby="developer"
      className="theme-dark mx-auto w-full max-w-sm overflow-hidden rounded-lg border border-border bg-surface text-cream shadow-lg"
    >
      <div className="flex items-center gap-2 border-b border-border bg-surface-raised px-4 py-3">
        <span aria-hidden className="size-3 rounded-full bg-danger" />
        <span aria-hidden className="size-3 rounded-full bg-warning" />
        <span aria-hidden className="size-3 rounded-full bg-success" />
        <h2 id="developer" className="font-mono ml-2 text-xs text-muted-foreground">
          website-developer.ts
        </h2>
      </div>

      <div className="relative mx-auto mt-6 size-40">
        <Image
          src="/images/dev-das.webp"
          alt="Dev Das"
          fill
          sizes="10rem"
          className="rounded-full border-2 border-border object-cover"
        />
        <span className="absolute right-0 bottom-1 flex size-11 items-center justify-center rounded-full border-4 border-surface bg-gold text-on-gold">
          <CodeXml aria-hidden className="size-5" />
        </span>
      </div>

      <div className="font-mono px-3 py-6 text-xs leading-6 sm:px-5">
        <p>
          <span className="text-gold">const</span> developer = {"{"}
        </p>
        {DEVELOPER.map(([key, value]) => (
          <p key={key} className="pl-4">
            <span className="text-muted-foreground">{key}:</span> &quot;{value}&quot;,
          </p>
        ))}
        <p>{"};"}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 border-t border-border p-4">
        <a
          href="https://devdas.tech/"
          target="_blank"
          rel="noopener noreferrer"
          className={`${button} bg-gold text-on-gold hover:bg-gold-hover`}
        >
          Portfolio
        </a>
        <a
          href="mailto:devdas.tech10@gmail.com"
          className={`${button} border border-border hover:bg-surface-raised`}
        >
          Email
        </a>
      </div>
    </section>
  );
}
