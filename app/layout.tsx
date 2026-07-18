import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFAB } from "@/components/shared/WhatsAppFAB";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "KriveonTech",
  url: "https://kriveontech.in",
  logo: "https://kriveontech.in/logo.png",
  description: "Transforming Research into Real-World Engineering Solutions.",
};

export const metadata: Metadata = {
  metadataBase: new URL('https://kriveontech.in'),
  title: "KriveonTech | Premium Software Engineering",
  description: "Transforming Research into Real-World Engineering Solutions.",
  keywords: [
    "KriveonTech",
    "Software Engineering",
    "Web Development",
    "AI Solutions",
    "Tech Startup",
    "Premium Software"
  ],
  openGraph: {
    title: "KriveonTech | Premium Software Engineering",
    description: "Transforming Research into Real-World Engineering Solutions.",
    url: 'https://kriveontech.in',
    siteName: 'KriveonTech',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "KriveonTech | Premium Software Engineering",
    description: "Transforming Research into Real-World Engineering Solutions.",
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
      className={`dark ${geistSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-foreground bg-background">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
        <WhatsAppFAB />
      </body>
    </html>
  );
}
