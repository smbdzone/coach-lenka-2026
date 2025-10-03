import type React from "react";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import LayoutWrapper from "./components/shared/layout/LayoutWrapper";
import { Toaster } from "react-hot-toast";

// Load Poppins with CSS variable
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Coach Lenka | Personal Fitness Training",
  description:
    "Unleash your inner strength with personalized training and nutrition plans by Coach Lenka",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${poppins.variable} `}>
      <body className="font-poppins">
        <LayoutWrapper>{children}</LayoutWrapper>
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
