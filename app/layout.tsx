import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import StickyConsultationButton from "./components/StickyConsultationButton"; // ✅ Sticky button

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Leeds Private Hospital",
  description: "Excellence in Cosmetic and Reconstructive Surgery",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`
          ${geistSans.variable} ${geistMono.variable} 
          antialiased relative 
          scroll-smooth
          pb-[120px]    /* 👈 Safe space for sticky consultation button */
        `}
      >
        {/* ---------- Main Page Content ---------- */}
        <main>{children}</main>

        {/* ---------- Sticky Consultation Button ---------- */}
        <StickyConsultationButton />
      </body>
    </html>
  );
}
