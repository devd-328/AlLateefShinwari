import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { CartButton } from "./cart/CartBar";

const LINKS = [
  { href: "/#dishes", label: "Signature", narrow: "max-[359px]:hidden" }, // no room on 320px phones
  { href: "/#menu", label: "Menu" },
  { href: "/#contact", label: "Contact" },
];

// Fixed top bar: always solid and dark so the black-background logo sits well (D038).
export function Navbar() {
  return (
    <header className="theme-dark fixed inset-x-0 top-0 z-30 h-16 border-b border-border bg-surface shadow-md">
      <nav
        aria-label="Main"
        className="mx-auto flex h-full max-w-(--content-max) items-center gap-4 px-4 md:px-8 lg:px-12"
      >
        <Link
          href="/#top"
          className="flex min-h-11 items-center gap-2"
          aria-label={`${SITE.displayName} home`}
        >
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
        </Link>
        <ul className="ml-auto flex items-center gap-1 sm:gap-4">
          {LINKS.map((l) => (
            <li key={l.href} className={l.narrow}>
              <Link
                href={l.href}
                className="inline-flex min-h-11 items-center px-2 text-sm font-medium text-cream transition-colors duration-(--duration-fast) hover:text-gold"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <CartButton />
      </nav>
    </header>
  );
}
