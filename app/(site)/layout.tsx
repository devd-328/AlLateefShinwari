import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { CartBar } from "@/components/site/cart/CartBar";
import { MenuOverlays } from "@/components/site/menu/MenuOverlays";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
      <CartBar />
      <MenuOverlays />
    </>
  );
}
