import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Work_Sans } from "next/font/google";
import { SiteHeader } from "@/components/federation/site-header";
import { SiteFooter } from "@/components/federation/site-footer";
import { brand } from "@/lib/pakistan-guide-content";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: "Pakistan Öğrenci Rehberi | Resmi İşlemler, Üniversiteler ve Yaşam",
  description: brand.description,
  openGraph: {
    siteName: brand.name,
    type: "website",
    title: "Pakistan Öğrenci Rehberi | Resmi İşlemler, Üniversiteler ve Yaşam",
    description: brand.description,
    url: brand.url,
  },
  twitter: {
    card: "summary_large_image",
    title: brand.name,
    description: brand.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${plusJakartaSans.variable} ${workSans.variable} ${inter.variable}`}>
      <body className="antialiased selection:bg-primary/20 selection:text-primary">
        <SiteHeader />
        <main id="top">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
