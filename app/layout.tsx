import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit, Playfair_Display } from "next/font/google";
import { MetaPixel } from "@/components/MetaPixel";
import { SiteShell } from "@/components/SiteShell";
import { DEFAULT_DESCRIPTION, DEFAULT_SHARE_IMAGE } from "@/lib/seo";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "Sparkle Jewellery | Handcrafted Gold & Diamond Jewellery",
    template: "%s | Sparkle Jewellery",
  },
  description: DEFAULT_DESCRIPTION,
  icons: { icon: "/brand/mark-dark.png" },
  openGraph: {
    siteName: "Sparkle Jewellery",
    locale: "en_IN",
    type: "website",
    images: [DEFAULT_SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    images: [DEFAULT_SHARE_IMAGE],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${outfit.variable} ${playfair.variable}`}>
      <body>
        <SiteShell>{children}</SiteShell>
        <MetaPixel />
      </body>
    </html>
  );
}
