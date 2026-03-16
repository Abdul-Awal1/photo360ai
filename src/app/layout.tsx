// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter, Urbanist, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-urbanist",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Photo 360 AI",
  description:
    "Photo 360 AI is an intelligent image enhancement platform that delivers high-quality photo processing with AI-powered precision.",
  applicationName: "Photo 360 AI",
  icons: {
    icon: [
      { url: "/logo-1.svg", sizes: "16x16", type: "image/svg+xml" },
      { url: "/logo-1.svg", sizes: "32x32", type: "image/svg+xml" },
      { url: "/logo-1.svg", sizes: "48x48", type: "image/svg+xml" },
    ],
    shortcut: "/logo-1.svg",
    apple: "/logo-1.svg",
  },
  openGraph: {
    title: "Photo 360 AI",
    description: "AI-powered photo enhancement made simple.",
    siteName: "Photo 360 AI",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Photo 360 AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Photo 360 AI",
    description: "AI-powered photo enhancement made simple.",
    images: ["/og-image.png"],
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} ${urbanist.variable} ${poppins.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
