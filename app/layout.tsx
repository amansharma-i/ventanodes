import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import Script from "next/script";
import { ThemeProvider } from "@/components/theme-provider";
import { CookieConsent } from "@/components/cookie-consent";
import {
  getOrganizationSchema,
  getWebSiteSchema,
  getLocalBusinessSchema,
} from "@/lib/structured-data";
import "./globals.css";

import { WhatsAppButton } from "@/components/whatsapp-button";
const BASE_URL = "https://ventanodes.com";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8F7FC" },
    { media: "(prefers-color-scheme: dark)", color: "#0F0D1A" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "VentaNodes — Cozy Game & App Hosting from Delhi, India",
    template: "%s | VentaNodes",
  },
  description:
    "Low-latency game hosting for Minecraft, Rust, GTA5, Palworld, Discord bots, web apps, and more. Udyam Registered & Verified. Delhi, India node. Instant setup.",
  keywords: [
    "game hosting",
    "Minecraft hosting India",
    "Rust server hosting",
    "GTA5 hosting",
    "Palworld server",
    "Discord bot hosting",
    "VPS hosting India",
    "web hosting Delhi",
    "application hosting",
    "cozy hosting",
    "VentaNodes",
  ],
  authors: [{ name: "VentaNodes", url: BASE_URL }],
  creator: "VentaNodes",
  publisher: "VentaNodes",
  category: "technology",
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BASE_URL,
    siteName: "VentaNodes",
    title: "VentaNodes — Cozy Game & App Hosting from Delhi, India",
    description:
      "Low-latency game hosting for Minecraft, Rust, GTA5, Palworld, Discord bots, and more. Udyam Registered & Verified.",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "VentaNodes — Cozy Hosting",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VentaNodes — Cozy Game & App Hosting",
    description:
      "Low-latency hosting from Delhi, India. Minecraft, Rust, GTA5, Palworld, Discord bots, and more.",
    images: ["/images/og-image.png"],
  },
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${outfit.variable} dark`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/images/logo-mark.png" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getOrganizationSchema()).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getWebSiteSchema()).replace(/</g, "\\u003c"),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getLocalBusinessSchema()).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />
      </head>
      <body className="font-sans antialiased min-h-dvh">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <CookieConsent />
        </ThemeProvider>
        <WhatsAppButton />

      </body>
    </html>
  );
}