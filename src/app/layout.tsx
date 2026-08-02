import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Phone } from "lucide-react";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Constellation Aviation",
  description: "Your trusted partner for aircraft sales & leasing, spare parts, and comprehensive flight support solutions worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased flex flex-col min-h-screen`}>
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        
        {/* Floating Call Button */}
        <a 
          href="tel:+35722030825"
          className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[var(--color-navy)] hover:bg-[var(--color-gold)] text-white rounded-full shadow-xl transition-all hover:scale-110 duration-300"
          aria-label="Call Us"
        >
          <Phone className="w-6 h-6" />
        </a>
      </body>
    </html>
  );
}
