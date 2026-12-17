import { getCategories, searchHints } from "@/lib/menu";
import { SearchBar } from "./MenuSearch";
import { MenuTabs } from "./MenuTabs";

export async function MenuSection() {
  const categories = await getCategories();
  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="mx-auto max-w-(--content-max) scroll-mt-16 px-4 pt-8 pb-16 md:px-8 lg:px-12"
    >
      <div className="mb-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="menu-heading" className="text-2xl font-bold text-gold md:text-3xl">
            Our Menu
          </h2>
          <p className="text-lg text-muted-foreground">Khana tayyar hai</p>
        </div>
        {categories.length > 0 && (
          <SearchBar hints={searchHints(categories)} className="md:max-w-md" />
        )}
      </div>
      {categories.length > 0 ? (
        <>
          <MenuTabs categories={categories} />
          <p className="mt-8 text-center text-sm text-muted-foreground">
            Photos are for illustration. Your dish may look different.
          </p>
        </>
      ) : (
        <p className="text-lg text-muted-foreground" data-menu-empty>
          Menu coming soon.
        </p>
      )}
    </section>
  );
}
