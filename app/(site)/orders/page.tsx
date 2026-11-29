import type { Metadata } from "next";
import { MyOrders } from "@/components/site/order/MyOrders";

export const metadata: Metadata = { title: "My orders", robots: { index: false } };

export default function MyOrdersPage() {
  return (
    <div className="mx-auto max-w-lg px-4 pt-24 pb-12 lg:max-w-5xl lg:px-8">
      <MyOrders />
    </div>
  );
}
