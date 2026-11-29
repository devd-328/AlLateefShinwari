import Link from "next/link";
import { Receipt } from "lucide-react";
import { navLink } from "../Navbar";

/** Navbar link to /orders (always shown, owner choice). */
export function MyOrdersLink({ active }: { active: boolean }) {
  return (
    <Link
      href="/orders"
      aria-label="My orders"
      aria-current={active ? "page" : undefined}
      className={`${navLink} min-w-11 justify-center gap-1 px-2`}
    >
      <Receipt aria-hidden className="size-5" />
      <span aria-hidden className="hidden sm:inline">
        My orders
      </span>
    </Link>
  );
}
