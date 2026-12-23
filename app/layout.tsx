import type { Metadata } from "next";
import { Karla, Playfair_Display } from "next/font/google";
import { CONTACT, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import "./globals.css";

// Headings: Playfair Display (D040, small caps read as robotic). Body: Karla (D039).
const karla = Karla({ subsets: ["latin"], display: "swap", variable: "--font-karla" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://allateefshinwari.vercel.app"),
  title: {
    default: "Al Lateef Shinwari",
    template: "%s | Al Lateef Shinwari",
  },
  // Also the text under the logo when a link is shared in a chat (the picture is app/opengraph-image.jpg).
  description: `${SITE.tagline}. Order online or call ${CONTACT.phoneLocal}. ${CONTACT.address}.`,
  openGraph: { type: "website", siteName: SITE.displayName },
};

// Root layout shared by the (site) and (admin) route groups. lang is "en" until site language is decided (01 open question 7).
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn(karla.variable, playfair.variable)}>
      <body>{children}</body>
    </html>
  );
}
