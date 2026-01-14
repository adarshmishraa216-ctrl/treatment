import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

import StickyConsultationButton from "./components/StickyConsultationButton";
import BeforeAndAfterButton from "./components/Backtotop";   // ⭐ ADD THIS
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Face rejuvenation & contouring from £250-Leeds private hospital",
  description: "Excellence in Cosmetic and Reconstructive Surgery",
  icons: {
    icon: "/ChatGPT Image Nov 17, 2025, 04_45_04 PM.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`
          ${geistSans.variable} 
          ${geistMono.variable} 
          antialiased relative overflow-x-hidden scroll-auto min-h-screen
        `}
      >
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: {
              background: "#0D1B2A",
              color: "white",
              border: "1px solid #C29150",
              fontSize: "14px",
            },
          }}
        />

        <div className="min-h-screen pb-0">
          <main>{children}</main>
        </div>

        {/* ⭐ NEW BUTTON ABOVE CONSULTATION BUTTON */}
        <BeforeAndAfterButton />

        <StickyConsultationButton />
      </body>
    </html>
  );
}
