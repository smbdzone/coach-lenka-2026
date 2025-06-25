// app/components/LayoutWrapper.tsx
"use client";

import { usePathname } from "next/navigation";
import HeaderSection from "./Header/HeaderSection";
import Footer from "./footer/Footer";
import React from "react";

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const hideLayout = pathname === "/login" || pathname === "/signup";

  return (
    <>
      {!hideLayout && (
        <header className="px-6 py-4 lg:px-16 bg-[#272727] text-white">
          <HeaderSection />
        </header>
      )}
      <main>{children}</main>
      {!hideLayout && <Footer />}
    </>
  );
}
