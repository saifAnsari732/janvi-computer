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
  title: "Janvi Computer & Accessories | Premium Tech Ecosystem",
  description: "Trusted computer shop in Dudahi, Kushinagar. Explore high-performance laptops, custom liquid gaming PCs, certified accessories, and master diagnostic repairs with standard warranty.",
  keywords: ["Computer Shop Dudahi", "Laptops Kushinagar", "Gaming PC repair", "Janvi Computer Accessories", "motherboard repair Uttar Pradesh"],
  authors: [{ name: "Janvi Computer & Accessories" }],
  robots: "index, follow",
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
      <body className="min-h-full flex flex-col bg-white">{children}</body>
    </html>
  );
}
