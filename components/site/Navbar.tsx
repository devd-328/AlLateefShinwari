"use client";
import Image from "next/image";
import Link from "next/link";
import { Receipt } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";
import { CartButton } from "./cart/CartBar";
import { SearchButton } from "./menu/MenuSearch";

// id = the home page section the link jumps to; empty for a link to its own page.
const LINKS = [
  { href: "/#popular", id: "popular", label: "Popular", narrow: "max-sm:hidden" }, // no room on phones
  { href: "/#menu", id: "menu", label: "Menu" },
  { href: "/contact", id: "", label: "Contact", narrow: "max-[359px]:hidden" },
];

// Active link: gold text and a gold underline (aria-current set by the caller).
const navLink =
  "relative inline-flex min-h-11 items-center text-sm font-medium text-cream transition-colors duration-(--duration-fast) hover:text-gold aria-[current]:text-gold after:absolute after:inset-x-2 after:bottom-1.5 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-gold after:transition-transform after:duration-(--duration-fast) aria-[current]:after:scale-x-100";

/** Link to /orders (always shown, owner choice). */
function MyOrdersLink({ active }: { active: boolean }) {
  return (
    <Link
      href="/orders"
      aria-label="My orders"
      aria-current={active ? "page" : undefined}
      className={`${navLink} min-w-11 justify-center gap-1 px-2`}
    >
      <Receipt aria-hidden className="size-5" />
      <span aria-hidden className="hidden lg:inline">
        My orders
      </span>
    </Link>
  );
}

// Fixed top bar: always solid and dark so the black-background logo sits well (D038).
export function Navbar() {
  const path = usePathname();
  const [section, setSection] = useState("");
  // iOS Safari applies :active (tap feedback, globals.css) only once the page has a touch listener.
  useEffect(() => {
    const noop = () => {};
    addEventListener("touchstart", noop, { passive: true });
    return () => removeEventListener("touchstart", noop);
  }, []);
  // Scroll spy on the home page: the section crossing the middle of the screen is the active link.
  useEffect(() => {
    if (path !== "/") return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setSection(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    const ids = LINKS.map((l) => l.id).filter(Boolean);
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    // Above the first section (hero) nothing is active.
    const onScroll = () => {
      const first = document.getElementById(ids[0]);
      if (first && first.getBoundingClientRect().top > innerHeight / 2) setSection("");
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
    };
  }, [path]);

  return (
    <header className="theme-dark fixed inset-x-0 top-0 z-30 h-16 border-b border-border bg-surface shadow-md">
      <nav
        aria-label="Main"
        className="mx-auto flex h-full max-w-(--content-max) items-center gap-2 px-4 sm:gap-4 md:px-8 lg:px-12"
      >
        <Link
          href="/#top"
          className="flex min-h-11 shrink-0 items-center gap-2"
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
        <ul className="ml-auto flex items-center sm:gap-4">
          {LINKS.map((l) => (
            <li key={l.href} className={l.narrow}>
              <Link
                href={l.href}
                onClick={() => setSection(l.id)}
                aria-current={
                  path === l.href
                    ? "page"
                    : path === "/" && l.id && section === l.id
                      ? "location"
                      : undefined
                }
                className={`${navLink} px-1.5 sm:px-2`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <SearchButton />
        <MyOrdersLink active={path === "/orders" || path.startsWith("/order/")} />
        <CartButton />
      </nav>
    </header>
  );
}
