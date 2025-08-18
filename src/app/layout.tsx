// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
// import Script from "next/script"; // ✅ Import Script from next/script
// import Analytics from "@/components/Analytics"; // Import
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Reply Master AI - Your Ultimate Facebook Page Manager",
  description:
    "Reply Master AI instantly replies to comments,detects negativity, and notifies admins – all in real time.",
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
        {/* <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=G-3V97YX8G2M`}
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-3V97YX8G2M', {
              page_path: window.location.pathname,
            });
          `}
        </Script> */}
      </head>
      <body className={inter.className}>
        {children}
        {/* <Analytics /> ✅ Tracks route changes */}
      </body>
    </html>
  );
}
