import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { SmoothScroll } from "@/lib/lenis";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { Navbar } from "@/components/layout/Navbar";
import "@/styles/globals.css";

// Headline editorial font
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

// Clean body font
const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kiko's Coffee and Co — Cozy Lounge, Specialty Coffee & Sports Screening",
  description: "Visit Kiko's Coffee and Co at 64 Avenue d'Afrique, Menzah 5, Tunis. A cozy specialty coffee shop, vinyl record music lounge, and live sports screening spot. Sip. Relax. Enjoy.",
  keywords: "Kikos Coffee, Specialty Coffee Tunis, Cozy Cafe Menzah 5, Vinyl Lounge Tunis, Sports Screening Cafe, Tunisian Cafe, Mocktails",
  authors: [{ name: "Kiko's Coffee and Co" }],
  openGraph: {
    title: "Kiko's Coffee and Co — Specialty Coffee & Lounge in Tunis",
    description: "Cozy specialty coffee shop, lounge & sports screening spot in Menzah 5. Come for coffee, stay for the vibe ✨",
    url: "https://kikoscoffee.co",
    siteName: "Kiko's Coffee and Co",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-cream text-ink font-sans selection:bg-emerald selection:text-cream">
        <SmoothScroll>
          <CustomCursor />
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            {children}
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
