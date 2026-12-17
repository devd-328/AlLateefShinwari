import { CONTACT, SITE, whatsappUrl } from "@/lib/site";

/** Shared reading layout for the policy pages. They describe what the code really does: change both together. */
export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-4 pt-24 pb-12 md:px-8 [&_a]:text-gold [&_a]:underline [&_a]:underline-offset-4 [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:text-gold [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-6">
      {children}
      <h2>Contact us</h2>
      <p>
        {SITE.displayName}, {CONTACT.address}. Call{" "}
        <a href={`tel:${CONTACT.phoneE164}`}>{CONTACT.phoneLocal}</a>, message us on{" "}
        <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>{" "}
        or email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
      </p>
      <p className="text-sm text-muted-foreground">Last updated: 17 December 2026</p>
    </article>
  );
}
