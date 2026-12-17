// app/components/LayoutWrapper.tsx
"use client";

import { usePathname } from "next/navigation";
import HeaderSection from "./Header";
import React from "react";
import Footer from "./Footer";

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const hideLayout =
    pathname === "/login" ||
    pathname === "/forgot-password" ||
    pathname === "/reset-password" ||
    pathname === "/signup" ||
    pathname === "/dashboard" ||
    pathname.startsWith("/dashboard/");

  return (
    <>
      {/* header and footer are not needed on login and signup pages */}
      {!hideLayout && (
        <header className="px-3 sm:px-6 lg:px-16 bg-[#272727] text-white">
          <HeaderSection />
        </header>
      )}
      <main>{children}</main>
      {!hideLayout && <Footer />}
    </>
  );
}
