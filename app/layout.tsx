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
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://onerodcreatives.com"),
  title: {
    default: "OneRod Creatives | Professional Photography & Videography",
    template: "%s | OneRod Creatives",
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
      name: "OneRod Creatives",
      url: "https://onerodcreatives.com",
    },
  ],
  creator: "OneRod Creatives",
  publisher: "OneRod Creatives",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://onerodcreatives.com",
    siteName: "OneRod Creatives",
    title: "OneRod Creatives | Professional Photography & Videography",
    description:
      "Professional photography and videography for weddings, events, portraits, and commercial work.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "OneRod Creatives",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@onerodcreatives",
    title: "OneRod Creatives",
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
        <link rel="canonical" href="https://onerodcreatives.com" />
      </head>
      <body className={manrope.className}>
        <ThemeProvider>
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
