import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "What this website saves in your browser. No advertising or tracking cookies.",
};

export default function CookiesPage() {
  return (
    <>
      <h1>Cookie Policy</h1>
      <p>
        This website does not use advertising, analytics or tracking cookies. It saves only what it
        needs to work, so there is no cookie banner to accept.
      </p>

      <h2>What we save in your browser</h2>
      <ul>
        <li>
          Your cart: the dishes, quantities and dish instructions you added, so they are still there
          when you come back. It is emptied when you place the order.
        </li>
        <li>
          Your recent orders: the private tracking codes of up to 20 orders, so the{" "}
          <Link href="/orders">My orders</Link> page can show them. Your name, number and address
          are not saved here.
        </li>
        <li>Staff sign-in cookies: only for restaurant staff who log in to manage orders.</li>
      </ul>
      <p>
        The cart and recent orders use your browser&apos;s local storage, which works like a cookie
        but is not sent to us with every page you open.
      </p>

      <h2>How to remove it</h2>
      <p>
        Clear the data for this website in your browser settings. Your cart and the My orders list
        will then be empty on that phone or computer. Orders you already placed are not affected.
      </p>

      <h2>Other websites</h2>
      <p>
        Links to WhatsApp and Google Maps open those services, which have their own cookie and
        privacy policies.
      </p>
      <p>
        If we ever add analytics or advertising tools, we will update this page first. For how we
        handle your order details, see the <Link href="/privacy">Privacy Policy</Link>.
      </p>
    </>
  );
}
