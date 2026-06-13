import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import Nav from "@/components/ui/Nav";
import Footer from "@/components/ui/Footer";
import Cursor from "@/components/ui/Cursor";
import SiteLoader from "@/components/ui/SiteLoader";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "STRIDE — Robotic footwear for impaired gait",
    template: "%s — STRIDE",
  },
  description:
    "Robotic assistive footwear with two modes: WALK robotic ankle assist and ROLL powered glide. Built for the 40 million people the mobility industry forgot.",
  openGraph: {
    title: "STRIDE — Robotic footwear for impaired gait",
    description:
      "Walk again. Then keep going. Robotic assistive footwear with WALK and ROLL modes.",
    type: "website",
    siteName: "STRIDE",
  },
};

export const viewport: Viewport = {
  themeColor: "#16181d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} bg-graphite font-body text-bone antialiased`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-graphite"
        >
          Skip to content
        </a>
        <SmoothScrollProvider>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </SmoothScrollProvider>
        <Cursor />
        <SiteLoader />
      </body>
    </html>
  );
}
