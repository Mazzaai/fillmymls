import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { Providers } from "@/components/providers";

export const metadata: Metadata = {
  title: "FillMyMLS — Listing input on autopilot",
  description:
    "Draft MLS fields and disclosures from property facts and photos. You review and approve before anything is submitted.",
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
    <html lang="en">
      <body className="min-h-screen">
        <Providers>
          <SiteHeader />
          <main className="mx-auto max-w-5xl px-4 pb-16 pt-8">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
