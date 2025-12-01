import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rexall Payment Portal",
  description:
    "Secure Rexall Pharmacy invoice payments with Cloud SQL-backed record keeping.",
  openGraph: {
    title: "Rexall Payment Portal",
    description:
      "Submit Rexall Pharmacy invoice payments online with real-time confirmations and enterprise-grade security.",
    url: "https://payments.rexall.ca/",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[var(--rexall-cream)] text-[var(--foreground)]`}
      >
        {children}
      </body>
    </html>
  );
}
