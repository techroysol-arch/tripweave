import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { Footer } from "@/components/footer";
import { FooterGate } from "@/components/site-footer";
import { RevealOnScroll } from "@/components/reveal-on-scroll";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Google Material Symbols (variable, FILL axis), self-hosted
const materialSymbols = localFont({
  src: "../fonts/material-symbols-outlined.woff2",
  variable: "--font-material",
  display: "block", // icons flash as raw ligature text with `swap`
  preload: true,
});

export const metadata: Metadata = {
  title: "Tripweave — Thoughtful Travel Planning",
  description:
    "Share your dates, budget, and travel style. Tripweave brings your route, stays, activities, and daily plan together in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${materialSymbols.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="flex-1">{children}</div>
        <FooterGate>
          <Footer />
        </FooterGate>
        <RevealOnScroll />
        <div className="scroll-progress" aria-hidden />
      </body>
    </html>
  );
}
