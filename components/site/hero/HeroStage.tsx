import Image from "next/image";
import type { MenuCategory } from "@/lib/menu-types";
import { Tilt } from "../Depth";
import { HeroDish } from "./HeroDish";

// Side plates on the hero table, by menu name. Picked because their photos are round and shot from above.
// A dish that is renamed, removed or out of stock simply leaves the table.
const TABLE = [
  { name: "Creamy Kunafa", className: "top-0 right-0" },
  { name: "Chicken Shinwari Karahi", className: "bottom-[3%] left-0" },
  { name: "Chicken Makhni Handi", className: "right-0 bottom-[3%]" },
];

// Malai platter photo (owner-supplied stock, D051), cropped to a circle inside the tray so it can turn slowly.
// The gold ring and shadow sit on the still wrapper; only the photo turns. Slow turn is off under reduced motion.
// The table is 5:4 and the platter fills its height: 542px wide keeps the platter at its 434px source size.
// shortcut: 660px on big laptops enlarges that photo by a fifth; replace it with a real photo of 1100px or more.
export function HeroStage({ categories }: { categories: MenuCategory[] }) {
  const items = categories.flatMap((c) => c.items);
  return (
    <Tilt max={6}>
      <div className="relative mx-auto mb-2 aspect-[5/4] w-full max-w-[542px] md:max-w-[min(542px,calc((100dvh-10rem)*1.25))] wide:max-w-[min(660px,calc((100dvh-10rem)*1.25))]">
        <div
          className="absolute inset-y-0 left-1/2 aspect-square -translate-x-1/2 overflow-hidden rounded-full border-2 border-gold shadow-lg"
          data-hero-mode="photo"
        >
          <Image
            src="/images/hero-malai-platter-round.webp"
            alt="A malai platter with seekh kebabs, grilled chicken and malai boti on rice, with fresh salad"
            fill
            priority
            sizes="(max-width: 767px) 80vw, (max-width: 1599px) 434px, 528px"
            className="object-cover motion-safe:animate-[spin_90s_linear_infinite]"
          />
        </div>
        {TABLE.map(({ name, className }) => {
          const item = items.find((i) => i.name === name && i.is_available);
          return item && <HeroDish key={name} item={item} className={className} />;
        })}
      </div>
    </Tilt>
  );
}
