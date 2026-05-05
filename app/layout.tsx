import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CS2 Blog - Counter-Strike 2 News, Guides & Community",
  description: "Your ultimate source for Counter-Strike 2 news, gameplay guides, strategies, and community discussions. Stay updated with the latest CS2 content.",
  keywords: "CS2, Counter-Strike 2, CSGO, gaming, esports, guides, news",
  authors: [{ name: "CS2 Blog Team" }],
  openGraph: {
    title: "CS2 Blog - Counter-Strike 2 News & Guides",
    description: "Your ultimate source for Counter-Strike 2 content",
    type: "website",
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
      <body className="min-h-full flex flex-col bg-gray-900 text-gray-100">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
