import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { FloatingActions } from "@/components/common/floating-actions";
import { company } from "@/lib/constants";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${company.name} | Premium Gulf Logistics & Freight Solutions`,
    template: `%s | ${company.name}`,
  },
  description:
    "Gujjar Transport delivers premium logistics, freight, and distribution services with reliability, precision, and modern coverage across all 6 GCC countries. Based in Sohar, Oman.",
  keywords: [
    "logistics Oman",
    "freight transport GCC",
    "Gujjar Transport",
    "cross-border shipping",
    "Sohar logistics",
    "Gulf logistics company",
    "FTL LTL transport",
    "heavy equipment transport",
    "temperature controlled freight",
    "reefer transport Oman",
  ],
  metadataBase: new URL("https://gujjartransport.com"),
  openGraph: {
    title: `${company.name} | Premium Gulf Logistics`,
    description:
      "Premium logistics services built for dependable freight movement and modern supply chains across the GCC.",
    url: "https://gujjartransport.com",
    siteName: company.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${company.name} | Premium Gulf Logistics`,
    description:
      "Premium logistics services built for dependable freight movement and modern supply chains across the GCC.",
  },
  icons: {
    icon: [
      { url: "/icon.png" },
      { url: "/favicon.png" },
      { url: "/favicon.ico" },
    ],
    apple: [
      { url: "/apple-icon.png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-[#0F172A]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
