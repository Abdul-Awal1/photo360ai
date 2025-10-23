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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon-32x32.png",
    apple: "/apple-touch-icon.png",
  },

  openGraph: {
    title: "Reply Master AI - Your Ultimate Social Page Manager",
    description:
      "Reply Master AI instantly replies to comments, handles customer messages, detects negativity, and notifies admins – all in real time. Automate Facebook & Instagram replies, reduce workload, and increase sales 24/7.",
    url: "https://replymaster.ai/",
    siteName: "Reply Master AI",
    images: [
      {
        url: "https://replymaster.ai/favicon-800x600.png", // Must be an absolute URL
        width: 800,
        height: 600,
      },
      {
        url: "https://replymaster.ai/favicon-1800x1600.png", // Must be an absolute URL
        width: 1800,
        height: 1600,
        alt: "Reply Master AI - Automate Facebook & Instagram replies",
      },
    ],
    type: "website",
  },

  // ✅ Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Reply Master AI - Your Ultimate Social Page Manager",
    description:
      "Automate Facebook & Instagram replies, reduce workload, and increase sales 24/7.",
    images: ["https://replymaster.ai/favicon-1800x1600.png"], // Same as OG image
    // creator: "@your_twitter_handle",
  },

  // ✅ Web App Manifest for Android/PWA
  manifest: "/manifest.json",
  // ✅ Theme colors (PWA + mobile browsers)
  // themeColor: "#ffffff",
  applicationName: "Reply Master AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta
          name="facebook-domain-verification"
          content="l5hlksh8it0cu1fnyn69qut08he1b2"
        />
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
        {/* Hotjar Tracking Code */}
        <Script id="hotjar" strategy="afterInteractive">
          {`
            (function(h,o,t,j,a,r){
                h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
                h._hjSettings={hjid:6509870,hjsv:6};
                a=o.getElementsByTagName('head')[0];
                r=o.createElement('script');r.async=1;
                r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
                a.appendChild(r);
            })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
          `}
        </Script>
        <Script
          id="clarity-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r); t.async=1; t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "tunlh3010v");
            `,
          }}
        />

        {/* ✅ Add Meta Pixel */}
        <MetaPixel />
      </head>

      <body className={inter.className}>
        {children}
        {/* ✅ Wrap Analytics in Suspense */}
        <Suspense fallback={null}>
          <Analytics />
        </Suspense>
      </body>
    </html>
  );
}
