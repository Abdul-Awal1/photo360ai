// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Reply Master AI - Your Ultimate Facebook Page Manager',
  description:
    'Reply Master AI instantly replies to comments, inbox messages, detects negativity, and notifies admins – all in real time.',
  // icons: { icon: '/favicon.ico' }, // Uncomment if you have a favicon
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
