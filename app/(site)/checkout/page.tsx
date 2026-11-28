import type { Metadata } from "next";
import { Checkout } from "@/components/site/cart/Checkout";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-(--content-max) px-4 pt-24 pb-12 md:px-8 lg:px-12">
      <Checkout />
    </div>
  );
}
