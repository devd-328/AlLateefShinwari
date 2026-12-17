import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms for using our website and ordering food from us.",
};

export default function TermsPage() {
  return (
    <>
      <h1>Terms &amp; Conditions</h1>
      <p>
        These terms apply when you use this website or order food from {SITE.displayName}. By
        placing an order you agree to them.
      </p>

      <h2>Placing an order</h2>
      <ul>
        <li>
          Choose your dishes, fill in the checkout form, then tap Send in WhatsApp. If you do not
          send the WhatsApp message, we may miss your order.
        </li>
        <li>
          Please give a correct name, mobile number and full address. We may call or message you to
          confirm.
        </li>
        <li>
          We may decline or cancel an order, for example if a dish has run out, we cannot deliver to
          your address, we cannot reach you or we cannot confirm your payment.
        </li>
      </ul>

      <h2>Prices and payment</h2>
      <ul>
        <li>Prices are in Pakistani rupees and can change. You pay the price shown at checkout.</li>
        <li>
          The total on the website does not include delivery charges. If there are any, we tell you
          before we send your order.
        </li>
        <li>
          You can pay cash on delivery. When online payment is offered at checkout, send the exact
          total to the account shown there and add your receipt. We start cooking after we have
          checked that the money arrived.
        </li>
        <li>If a price on the website is clearly a mistake, we will contact you before we cook.</li>
      </ul>

      <h2>Delivery</h2>
      <p>
        Delivery times depend on the kitchen, traffic and weather, so any time we give you is an
        estimate. Please keep your phone on and have someone ready to receive the food.
      </p>

      <h2>Food and allergies</h2>
      <ul>
        <li>
          If you have an allergy, call us before you order. Dish descriptions on the website are a
          general guide and do not list every ingredient. We cannot promise that a dish is free of
          any ingredient.
        </li>
        <li>Photos are for illustration. Your dish may look different.</li>
      </ul>

      <h2>Cancellations and refunds</h2>
      <p>
        See our <Link href="/refunds">Refund &amp; Cancellation Policy</Link>.
      </p>

      <h2>Using this website</h2>
      <p>
        Please do not place fake orders, upload false receipts or try to break into the website. Our
        name and logo may not be used without our permission.
      </p>

      <h2>Changes and law</h2>
      <p>
        We may update these terms. The version on this page when you order is the one that applies.
        The laws of Pakistan apply, and nothing here takes away the rights they give you.
      </p>
    </>
  );
}
