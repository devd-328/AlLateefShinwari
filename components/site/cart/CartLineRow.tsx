import { type CartLine, lineName } from "@/lib/cart";
import { formatPkr } from "@/lib/menu-types";
import { AddToCart } from "./AddToCart";
import { DishThumb } from "./DishThumb";

/** One dish in the cart popup and in the checkout summary. */
export function CartLineRow({ line }: { line: CartLine }) {
  return (
    <li className="flex items-center gap-3 py-3">
      <DishThumb src={line.image} />
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="font-semibold">{lineName(line)}</span>
        <span className="text-sm text-muted-foreground">{formatPkr(line.price)} each</span>
        {line.note && <span className="text-sm break-words">Note: {line.note}</span>}
      </div>
      <AddToCart line={line} />
    </li>
  );
}
