import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { CartBar } from "@/components/site/cart/CartBar";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
      <CartBar />
      <SmoothScroll />
    </>
  );
}
