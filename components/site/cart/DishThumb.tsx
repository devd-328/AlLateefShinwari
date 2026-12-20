import Image from "next/image";
import { UtensilsCrossed } from "lucide-react";

/** Square dish photo for cart, checkout and order lists. Dishes without a photo get a plate icon. */
export function DishThumb({
  src,
  className = "size-16",
}: {
  src?: string | null;
  className?: string;
}) {
  return (
    <span
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-md border border-border bg-surface-raised ${className}`}
    >
      {src ? (
        <Image src={src} alt="" fill sizes="4rem" className="object-cover" />
      ) : (
        <UtensilsCrossed aria-hidden className="size-1/3 text-muted-foreground" />
      )}
    </span>
  );
}
