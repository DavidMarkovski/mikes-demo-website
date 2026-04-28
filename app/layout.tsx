import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Mike's Demolition · Partial demolition, site cleans & bin hire · Brunswick · Point Cook · South Yarra",
  description:
    "Owner-operated demolition out of Brunswick, Point Cook and South Yarra. Partial demolition, site cleans, rubbish removal and bin hire across Melbourne. 25+ years on the tools.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="hazard" />
        <Header />
        {children}
        <div className="hazard" />
        <Footer />
      </body>
    </html>
  );
}
