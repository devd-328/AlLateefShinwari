// Owner-confirmed facts (brain/15-CONTENT.md). Move to site_settings once the admin exists.
export const SITE = {
  displayName: "Al Lateef Shinwari",
  tagline: "Traditional, Tasty, Always Fresh",
  whatsappE164: "923032866112", // +92 303 2866112
} as const;

export const CONTACT = {
  address:
    "Five Star Center Apartment, opposite Ibn e Seena Hospital, Gulshan e Iqbal Block 11, Karachi 75300",
  phoneLocal: "0303 2866112",
  phoneE164: "+923032866112",
  email: "allateeffood@gmail.com",
  facebookHandle: "ALLateefShinwari", // full page URL is [TBD], so it is not linked
} as const;

/** Where customers send online payments: "JazzCash|Account title|0300 1234567", more accounts after ";" (.env.example).
 *  Title may be blank. Not set = the owner's JazzCash; set but empty = cash on delivery only. */
export const PAYMENT_ACCOUNTS = (
  process.env.NEXT_PUBLIC_PAYMENT_ACCOUNTS ?? `JazzCash||${CONTACT.phoneLocal}`
)
  .split(";")
  .map((a) => a.split("|").map((s) => s.trim()))
  .filter((a) => a.length === 3 && a[0] && a[2])
  .map(([bank, title, number]) => ({ bank, title, number }));

/** WhatsApp chat with the restaurant, optionally prefilled. Orders go through the cart (lib/cart.ts). */
export const whatsappUrl = (text?: string) =>
  `https://wa.me/${SITE.whatsappE164}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

// A Maps search for the confirmed address, not a verified pin (the owner's Maps link is [TBD]).
export const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`;
