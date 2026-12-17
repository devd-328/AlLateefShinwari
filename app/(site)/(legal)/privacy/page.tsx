import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What we collect when you order, why we need it and who can see it.",
};

export default function PrivacyPage() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p>
        You can read our menu without giving us any details. We ask for them only when you place an
        order, and we use them to get your food to you.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          Your name, mobile number and delivery address, plus an alternate number, a landmark and
          instructions if you add them.
        </li>
        <li>What you ordered, the total, the time and the status of the order.</li>
        <li>
          For online payments, the picture of your payment receipt. It can show your name, account
          number and transaction number. We never ask for your card number, PIN or password.
        </li>
        <li>
          Basic technical records, such as your IP address and browser type, which the companies
          that host our website keep to run it safely.
        </li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To prepare and deliver your order, and to call or message you about it.</li>
        <li>To check that an online payment reached us, and to handle refunds.</li>
        <li>To keep sales records for the restaurant.</li>
      </ul>
      <p>We do not sell your details, and this website does not use them for advertising.</p>

      <h2>Who can see it</h2>
      <ul>
        <li>Our staff, including the person who delivers your order.</li>
        <li>
          WhatsApp. Your order opens there as a message that you send to us, so WhatsApp&apos;s own
          privacy policy covers that message.
        </li>
        <li>
          Vercel, which hosts this website, and Supabase, which stores orders and receipts. Their
          servers may be outside Pakistan.
        </li>
        <li>The authorities, if the law requires it.</li>
      </ul>
      <p>
        Every order has a private tracking link. Anyone who has the link can see the dishes, the
        total and the status, but not your name, number or address. Share it with care.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep orders and receipts as business records and do not delete them automatically. You
        can ask us to delete yours at any time.
      </p>

      <h2>Your choices</h2>
      <p>
        Contact us to see, correct or delete the details we hold about you. We may first check that
        the order is yours. We may need to keep some records if the law requires it. Messages you
        sent on WhatsApp also stay in your own chat until you delete them.
      </p>
      <p>
        The <Link href="/cookies">Cookie Policy</Link> explains what this website saves in your
        browser.
      </p>
    </>
  );
}
