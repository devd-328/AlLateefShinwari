"use client";
import { ChartColumn, ClipboardList, LogOut, UtensilsCrossed } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/app/(admin)/admin/actions";
import { SITE } from "@/lib/site";

const TABS = [
  { href: "/admin", label: "Orders", icon: ClipboardList },
  { href: "/admin/menu", label: "Menu", icon: UtensilsCrossed },
  { href: "/admin/report", label: "Monthly report", icon: ChartColumn },
];

/** A sidebar on laptops (D061); a top bar with three tabs on phones and tablets, where a sidebar would squeeze the page. */
export function AdminNav() {
  const path = usePathname();
  if (path === "/admin/login") return null;
  return (
    <header className="theme-dark sticky top-0 z-30 border-b border-border bg-surface shadow-md lg:h-dvh lg:w-60 lg:shrink-0 lg:overflow-y-auto lg:border-r lg:border-b-0">
      <div className="flex flex-wrap items-center gap-2 px-4 py-2 md:px-8 lg:h-full lg:flex-col lg:flex-nowrap lg:items-stretch lg:gap-6 lg:px-3 lg:py-5">
        <p className="mr-auto font-display text-lg font-bold text-gold lg:px-3">
          {SITE.displayName}
        </p>
        <nav aria-label="Admin" className="w-full max-lg:order-last">
          <ul className="grid grid-cols-3 gap-1 lg:grid-cols-1">
            {TABS.map(({ href, label, icon: Icon }) => {
              const current = href === "/admin" ? path === href : path.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={current ? "page" : undefined}
                    className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-md text-sm font-semibold text-cream hover:bg-surface-raised aria-[current=page]:bg-gold aria-[current=page]:text-on-gold sm:flex-row sm:gap-2 sm:text-base lg:justify-start lg:gap-3 lg:px-3"
                  >
                    <Icon aria-hidden className="size-5" />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <form action={signOut} className="lg:mt-auto">
          <button
            type="submit"
            className="inline-flex min-h-11 w-full items-center gap-2 rounded-md px-3 text-sm text-cream hover:bg-surface-raised lg:min-h-12 lg:gap-3 lg:text-base"
          >
            <LogOut aria-hidden className="size-4" />
            Sign out
          </button>
        </form>
      </div>
    </header>
  );
}
