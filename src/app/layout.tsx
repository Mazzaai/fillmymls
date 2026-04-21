import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { Providers } from "@/components/providers";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "FillMyMLS — Listing input on autopilot",
  description:
    "FillMyMLS helps agents draft MLS-ready field packages and disclosure scaffolds with large type, clear steps, and approvals before anything is final.",
  icons: {
    icon: "/brand-mark.png",
    apple: "/brand-mark.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`min-h-screen font-sans ${inter.className}`}>
        <Providers>
          <SiteHeader />
          <main className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
