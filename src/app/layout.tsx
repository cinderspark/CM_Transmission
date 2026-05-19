import Schema from "@/components/Schema";
import { ASSETS, BUSINESS, SEO_KEYWORDS } from "@/lib/constants";
import type { Metadata, Viewport } from "next";
import { Montserrat, Syncopate } from "next/font/google";
import "./globals.css";

const fontHeading = Syncopate({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const fontSans = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

/** Static shell — fonts + metadata only; no per-request work. */
export const dynamic = "force-static";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://cmtransmission.com"
  ),
  title: {
    default: `${BUSINESS.name} | Transmission Repair Irving TX`,
    template: `%s | ${BUSINESS.name}`,
  },
  description: `Premier transmission repair, brake service & auto diagnostics in Irving, TX. ${BUSINESS.address.full}. Call ${BUSINESS.phoneDisplay}. Same-week service near TX-161 & TX-183.`,
  keywords: [...SEO_KEYWORDS],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: BUSINESS.name,
    title: `${BUSINESS.name} — Transmission Repair Near Me`,
    description:
      "Honest transmission repair, brake pads, oil changes & check engine diagnostics in Irving, DFW.",
    images: [
      {
        url: ASSETS.ogImage,
        width: 1200,
        height: 630,
        alt: BUSINESS.name,
      },
      {
        url: ASSETS.logo,
        width: 512,
        height: 512,
        alt: `${BUSINESS.name} logo`,
      },
    ],
  },
  icons: {
    icon: ASSETS.logo,
    apple: ASSETS.logo,
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0b0d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fontHeading.variable} ${fontSans.variable}`}
    >
      <head>
        <link
          rel="preload"
          href="/images/logo.png"
          as="image"
          type="image/png"
        />
        <Schema />
      </head>
      <body className="overflow-x-hidden font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
