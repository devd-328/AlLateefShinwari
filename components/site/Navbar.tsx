"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";
import { CartButton } from "./cart/CartBar";

const LINKS = [
  { href: "#dishes", label: "Signature", narrow: "max-[359px]:hidden" }, // no room on 320px phones
  { href: "#menu", label: "Menu" },
  { href: "#contact", label: "Contact" },
];

// Fixed top bar: transparent over the hero, solid surface once the page scrolls (app-style header).
export function Navbar() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 h-16 border-b transition-colors duration-(--duration-base) ease-standard ${solid ? "border-border bg-surface shadow-md" : "border-transparent bg-transparent"}`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-full max-w-(--content-max) items-center gap-4 px-4 md:px-8 lg:px-12"
      >
        <a href="#top" className="flex items-center gap-2" aria-label={`${SITE.displayName} home`}>
          <Image
            src="/images/allateefshinwari.jpg"
            alt=""
            width={40}
            height={40}
            className="rounded-full"
          />
          <span className="hidden font-display text-lg font-bold text-gold sm:inline">
            {SITE.displayName}
          </span>
        </a>
        <ul className="ml-auto flex items-center gap-1 sm:gap-4">
          {LINKS.map((l) => (
            <li key={l.href} className={l.narrow}>
              <a
                href={l.href}
                className="inline-flex min-h-11 items-center px-2 text-sm font-medium text-cream transition-colors duration-(--duration-fast) hover:text-gold"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <CartButton />
      </nav>
    </header>
  );
}
