// app/dashboard/layout.tsx
"use client";
import "@/app/globals.css";
import Sidebar from "@/app/components/dashboardSections/SideBar";
import Image from "next/image";
import { ReactNode } from "react";
import { usePathname } from "next/navigation";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const changeBgColor =
    pathname === "/dashboard/appointments" ||
    pathname === "/dashboard/classes " ||
    pathname === "/dashboard/settings/team"
      ? "bg-[#191919]"
      : "bg-[#272727]";
  return (
    <div className="flex h-screen text-white bg-[#272727] font-sans">
      {/* Sidebar Section */}
      <aside className="w-64 p-5 flex flex-col border-r border-white/20">
        {/* Logo */}
        <div className="flex justify-center items-center mb-8">
          <Image
            src="/images/logos/Logo.png"
            alt="Logo"
            width={150}
            height={40}
            style={{ height: "30px", width: "150px" }} // Maintain aspect ratio
          />
        </div>

        {/* Sidebar Items */}
        <Sidebar />

        {/* Logout */}
        <div className="mt-auto px-4 py-2 rounded-md text-white cursor-pointer">
          <div className="flex items-center gap-2">
            <Image
              src="/images/icons/ic_round-logout.png"
              alt="Logout"
              width={20}
              height={20}
            />
            <p>Logout</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main
        className={`flex-1 p-5 overflow-y-auto scrollBarHidden ${changeBgColor}`}
      >
        {children}
      </main>
    </div>
  );
}
