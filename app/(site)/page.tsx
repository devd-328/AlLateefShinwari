import { Hero } from "@/components/site/hero/Hero";
import { MenuSection } from "@/components/site/menu/MenuSection";
import { Popular } from "@/components/site/menu/Popular";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Popular />
      <MenuSection />
    </>
  );
}
