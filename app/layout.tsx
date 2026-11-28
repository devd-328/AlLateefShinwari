import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { cn } from "@/lib/utils";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: {
    default: "Al Lateef Shinwari",
    template: "%s | Al Lateef Shinwari",
  },
  description: "Traditional, Tasty, Always Fresh",
};

// Root layout shared by the (site) and (admin) route groups. lang is "en" until site language is decided (01 open question 7).
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn(inter.variable, playfair.variable)}>
      <body>{children}</body>
    </html>
  );
}
