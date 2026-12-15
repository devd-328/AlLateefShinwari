import Image from "next/image";
import { CONTACT, SITE, mapsSearchUrl, whatsappUrl } from "@/lib/site";

import { Patti } from "./Depth";

const link =
  "inline-flex min-h-11 items-center text-cream underline-offset-4 transition-colors duration-(--duration-fast) ease-standard hover:text-gold hover:underline";

// Only owner-confirmed facts (brain/15). Opening hours are not confirmed, so they are not shown.
export function Footer() {
  return (
    <footer id="contact" className="theme-dark relative scroll-mt-16 bg-surface">
      <Patti />
      <div className="mx-auto grid max-w-(--content-max) gap-8 px-4 py-12 md:grid-cols-3 md:px-8 lg:px-12">
        <div className="flex flex-col gap-2">
          <Image
            src="/images/allateefshinwari.jpg"
            alt=""
            width={96}
            height={96}
            className="rounded-full"
          />
          <p className="font-display text-xl font-bold text-gold">{SITE.displayName}</p>
          <p className="text-sm text-muted-foreground">{SITE.tagline}</p>
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold text-cream">Address</h2>
          <address className="text-sm text-muted-foreground not-italic">{CONTACT.address}</address>
          <a
            href={mapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-sm ${link}`}
          >
            Open in Google Maps
          </a>
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold text-cream">Contact</h2>
          <ul className="flex flex-col text-sm">
            <li>
              <a href={`tel:${CONTACT.phoneE164}`} className={link}>
                {CONTACT.phoneLocal}
              </a>
            </li>
            <li>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={link}>
                WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className={link}>
                {CONTACT.email}
              </a>
            </li>
            <li className="text-muted-foreground">Facebook: {CONTACT.facebookHandle}</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
