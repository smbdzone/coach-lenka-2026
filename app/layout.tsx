import type React from "react";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import LayoutWrapper from "./components/shared/layout/LayoutWrapper";
import { Toaster } from "react-hot-toast";
import QueryProvider from "./components/shared/providers/QueryProvider";

// Load Poppins with CSS variable
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

const hanson = localFont({
  src: "./fonts/Hanson-Bold.ttf",
  variable: "--font-hanson",
  weight: "700",
});

export const metadata: Metadata = {
  title: "Coach Lenka | Personal Fitness Training",
  description:
    "Unleash your inner strength with personalized training and nutrition plans by Coach Lenka",
  // Client preview: keep search engines out. Remove (and public/robots.txt) at launch.
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${poppins.variable} ${hanson.variable}`}
    >
      <body className="font-poppins">
        <QueryProvider>
          <LayoutWrapper>{children}</LayoutWrapper>
          <Toaster position="top-right" />
        </QueryProvider>
      </body>
    </html>
  );
}
