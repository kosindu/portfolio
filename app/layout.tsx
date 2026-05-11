import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Kosindu Kasthuri | IT Operations Portfolio",
  description:
    "Editorial portfolio for Kosindu Kasthuri, an IT operations, infrastructure, and digital support professional in Norrk\u00f6ping, Sweden.",
  keywords: [
    "Kosindu Kasthuri",
    "IT Manager",
    "Site IT Operations",
    "Infrastructure",
    "Digital Support",
    "Sweden",
    "Norrk\u00f6ping"
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" }
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }]
  },
  openGraph: {
    title: "Kosindu Kasthuri | IT Operations Portfolio",
    description:
      "IT operations and infrastructure portfolio focused on site IT operations, industrial project support, compliance, and digital reporting.",
    type: "website",
    locale: "en_US"
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4f0e8"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
