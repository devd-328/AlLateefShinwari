import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description: "How to cancel an order, and when we give your money back.",
};

export default function RefundsPage() {
  return (
    <>
      <h1>Refund &amp; Cancellation Policy</h1>
      <p>
        We refund online payments only. With cash on delivery you pay when the food arrives, so
        there is nothing to refund if the order is cancelled before that.
      </p>

      <h2>When we refund an online payment</h2>
      <ul>
        <li>You cancel within 10 minutes of placing the order.</li>
        <li>
          Your order has not arrived 3 hours after you placed it, and you choose to cancel it.
        </li>
        <li>We cancel the order ourselves, for example because a dish has run out.</li>
      </ul>
      <p>In these cases we return the full amount you paid.</p>

      <h2>How to cancel</h2>
      <p>
        Call or WhatsApp us and give your order number. The time you contact us is the time that
        counts. There is no cancel button on the website.
      </p>

      <h2>When we do not refund</h2>
      <ul>
        <li>
          You cancel after the first 10 minutes, and 3 hours have not passed since you ordered.
        </li>
        <li>
          We could not deliver because the address or number was wrong, or nobody was there to take
          the food.
        </li>
      </ul>

      <h2>If something is wrong with your food</h2>
      <p>
        Contact us as soon as the food arrives, with your order number and a photo. If a dish is
        missing, wrong or not fit to eat, we replace it.
      </p>

      <h2>How refunds are paid</h2>
      <p>
        We send refunds by hand to the account you paid from, and message you when the refund is
        sent.
      </p>
    </>
  );
}
