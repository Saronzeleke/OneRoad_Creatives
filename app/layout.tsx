import type { Metadata, Viewport } from "next";
import { Manrope, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/hooks/use-auth";
import { ThemeProvider } from "@/hooks/use-theme";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://oneroadcreatives.com"),
  title: {
    default: "OneRoad Creatives | Professional Photography & Videography",
    template: "%s | OneRoad Creatives",
  },
  description:
    "Professional photography and videography for weddings, events, portraits, and commercial work. Award-winning creative team in Ethiopia.",
  keywords: [
    "photography",
    "videography",
    "wedding photography",
    "event photography",
    "professional photographer",
    "film production",
    "Ethiopia",
  ],
  authors: [
    {
      name: "OneRoad Creatives",
      url: "https://oneroadcreatives.com",
    },
  ],
  creator: "OneRoad Creatives",
  publisher: "OneRoad Creatives",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://oneroadcreatives.com",
    siteName: "OneRoad Creatives",
    title: "OneRoad Creatives | Professional Photography & Videography",
    description:
      "Professional photography and videography for weddings, events, portraits, and commercial work.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "OneRoad Creatives",
      },
    ],
  },
  verification: {
          google: 'Dz21jTKhmwL_oRJrDLAeAtRNh355j8lCO9y56XGhQbs'
          },
  twitter: {
    card: "summary_large_image",
    site: "@oneroadcreatives",
    title: "OneRoad Creatives",
    description: "Professional photography and videography",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${cormorantGaramond.variable}`} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />

        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href="https://oneroadcreatives.com" />
      </head>
      <body className={manrope.className}>
        <ThemeProvider>
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
