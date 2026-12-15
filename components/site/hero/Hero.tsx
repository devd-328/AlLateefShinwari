import Link from "next/link";
import { Banknote, MapPin } from "lucide-react";
import { getCategories, searchHints } from "@/lib/menu";
import { CONTACT, SITE, mapsSearchUrl } from "@/lib/site";
import { Patti } from "../Depth";
import { SearchBar } from "../menu/MenuSearch";
import { HeroBackdrop } from "./HeroBackdrop";
import { HeroStage } from "./HeroStage";

const button =
  "inline-flex min-h-12 items-center justify-center rounded-md px-6 text-base font-semibold transition-colors duration-(--duration-fast) ease-standard";

// Red scene (D054): name, search and order buttons on the left, the table of dishes on the right.
export async function Hero() {
  const categories = await getCategories();
  return (
    <section
      id="top"
      className="theme-cloth relative isolate overflow-hidden bg-bg pt-16 text-cream"
    >
      <HeroBackdrop />
      <div className="relative mx-auto grid w-full max-w-(--content-max) grid-cols-1 items-center gap-8 px-4 py-8 md:grid-cols-2 md:px-8 lg:px-12">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <h1 className="text-hero font-bold">{SITE.displayName}</h1>
            <p className="text-lg">{SITE.tagline}</p>
          </div>
          <SearchBar hints={searchHints(categories)} className="max-w-lg wide:max-w-2xl" />
          <div className="flex max-w-lg flex-wrap justify-center gap-3 wide:max-w-2xl">
            <Link
              href="#menu"
              className={`${button} bg-gold text-on-gold hover:bg-gold-hover active:bg-gold-pressed`}
            >
              Order Now
            </Link>
            <a
              href={`tel:${CONTACT.phoneE164}`}
              className={`${button} border border-cream hover:bg-surface-raised`}
            >
              Call {CONTACT.phoneLocal}
            </a>
          </div>
          <ul className="flex flex-wrap gap-x-6 text-sm max-md:hidden">
            <li>
              <a
                href={mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline"
              >
                <MapPin aria-hidden className="size-4 text-gold" />
                Gulshan e Iqbal Block 11, Karachi
              </a>
            </li>
            <li className="inline-flex min-h-11 items-center gap-2">
              <Banknote aria-hidden className="size-4 text-gold" />
              Cash on delivery
            </li>
          </ul>
        </div>
        <HeroStage categories={categories} />
      </div>
      <Patti />
    </section>
  );
}
