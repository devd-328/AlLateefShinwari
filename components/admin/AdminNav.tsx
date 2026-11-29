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

export function AdminNav() {
  const path = usePathname();
  if (path === "/admin/login") return null;
  return (
    <header className="theme-dark sticky top-0 z-30 border-b border-border bg-surface shadow-md">
      <div className="mx-auto flex max-w-(--content-max) flex-wrap items-center gap-2 px-4 py-2 md:px-8">
        <p className="mr-auto font-display text-lg font-bold text-gold">{SITE.displayName}</p>
        <form action={signOut}>
          <button
            type="submit"
            className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-sm text-cream hover:bg-surface-raised"
          >
            <LogOut aria-hidden className="size-4" />
            Sign out
          </button>
        </form>
        <nav aria-label="Admin" className="w-full">
          <ul className="grid grid-cols-3 gap-1">
            {TABS.map(({ href, label, icon: Icon }) => {
              const current = href === "/admin" ? path === href : path.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={current ? "page" : undefined}
                    className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-md text-sm font-semibold text-cream hover:bg-surface-raised aria-[current=page]:bg-gold aria-[current=page]:text-on-gold sm:flex-row sm:gap-2 sm:text-base"
                  >
                    <Icon aria-hidden className="size-5" />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
