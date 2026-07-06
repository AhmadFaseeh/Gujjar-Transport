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
    default: `${company.name} | Premium Logistics Solutions`,
    template: `%s | ${company.name}`,
  },
  description:
    "Gujjar Transport delivers premium logistics, freight, and distribution services with reliability, precision, and modern coverage.",
  keywords: [
    "logistics",
    "freight transport",
    "warehousing",
    "distribution",
    "Gujjar Transport",
  ],
  metadataBase: new URL("https://gujjartransport.com"),
  openGraph: {
    title: `${company.name} | Premium Logistics Solutions`,
    description:
      "Premium logistics services built for dependable freight movement and modern supply chains.",
    url: "https://gujjartransport.com",
    siteName: company.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${company.name} | Premium Logistics Solutions`,
    description:
      "Premium logistics services built for dependable freight movement and modern supply chains.",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png" }],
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
      <body className="flex min-h-full flex-col bg-[#f8f6ef] text-[#10231b]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
