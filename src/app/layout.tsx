// src/app/layout.tsx
import { Suspense } from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script"; // ✅ Import Script from next/script
import Analytics from "@/components/Analytics"; // Import
import "./globals.css";
import MetaPixel from "@/components/common/MetaPixel";
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Reply Master AI - Your Ultimate Social Page Manager",
  description:
    "Reply Master AI instantly replies to comments, handles customer messages, detects negativity, and notifies admins – all in real time. Automate Facebook & Instagram replies, reduce workload, and increase sales 24/7.",
  keywords: [
    "Facebook auto reply AI tool",
    "Instagram comment auto reply bot",
    "WhatsApp business AI reply",
    "AI customer support automation",
    "Auto reply tool for small business",
    "AI lead generation for social media",
    "Smart chatbot for eCommerce",
    "24/7 Facebook messenger automation",
    "AI-powered comment management tool",
    "Social media auto reply software",
    "AI reply assistant for business",
    "Facebook messenger AI bot",
    "Instagram DM auto reply AI",
    "AI customer engagement tool",
    "Reply automation for online stores",
    "Smart AI chatbot for Instagram comments",
    "Auto response software for WhatsApp",
    "AI social media reply platform",
    "Customer support automation AI tool",
    "AI-driven reply tool for Facebook comments",
    "AI auto reply for Facebook",
    "Instagram auto reply chatbot",
    "AI customer support software",
    "Facebook messenger automation tool",
    "Best AI chatbot for small business",
    "AI reply bot for eCommerce",
    "24/7 customer support automation",
    "Auto comment reply tool for Facebook",
    "AI lead generation chatbot",
    "Reply automation software",
  ],
  icons: { icon: "/favicon.png" }, // Uncomment if you have a favicon
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* ✅ Google Analytics script */}
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=G-K7112H5WM0`}
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', 'G-K7112H5WM0', {
              page_path: window.location.pathname,
            });
          `}
        </Script>
      </head>
      {/* <MetaPixel /> */}
      <body className={inter.className}>
        {children}
        {/* ✅ Wrap Analytics in Suspense */}
        <Suspense fallback={null}>
          <Analytics />
        </Suspense>
        {/* ✅ Add Meta Pixel */}
      </body>
    </html>
  );
}
