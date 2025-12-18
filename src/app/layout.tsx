import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Sun Malaysia | Latest Trending News",
  description: "Malaysia\'s leading English daily newspaper, delivering trusted news, sports, business, lifestyle and in-depth stories since 1993.",
  keywords: "Malaysia news, breaking news, sports, business, lifestyle, opinion, politics, crime, entertainment",
  authors: [{ name: "The Sun Malaysia" }],
  creator: "Sun Media Corporation Sdn Bhd",
  publisher: "Sun Media Corporation Sdn Bhd",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('http://190.254.2.225:3000'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "The Sun Malaysia | Latest Trending News",
    description: "Malaysia\'s leading English daily newspaper, delivering trusted news and in-depth stories since 1993.",
    url: 'http://190.254.2.225:3000',
    siteName: 'The Sun Malaysia',
    locale: 'en_MY',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "The Sun Malaysia | Latest Trending News",
    description: "Malaysia\'s leading English daily newspaper, delivering trusted news and in-depth stories since 1993.",
    creator: '@thesunmalaysia',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased min-h-screen flex flex-col`}>
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
