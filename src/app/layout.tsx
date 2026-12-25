import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import { getSiteUrl, siteConfig } from "@/lib/site";
import "./globals.css";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-hanken",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bricolage",
  weight: ["600", "700"],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Virtual Butler Cleaning in Dubai | Prestige Cleans DXB",
    template: "%s | Prestige Cleans DXB",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "virtual butler cleaning Dubai",
    "home cleaning Dubai",
    "apartment cleaning Dubai",
    "villa cleaning Dubai",
    "office cleaning Dubai",
    "Prestige Cleans DXB",
    "cleaning company Dubai",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: "/",
    siteName: siteConfig.name,
    title: "Virtual Butler Cleaning in Dubai | Prestige Cleans DXB",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Virtual Butler Cleaning in Dubai | Prestige Cleans DXB",
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "cleaning services",
};

export const viewport: Viewport = {
  themeColor: "#0B1C52",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${hanken.variable} ${bricolage.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white font-sans text-navy">
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
