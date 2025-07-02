"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const sidebarItems = [
  {
    label: "Overview",
    path: "/dashboard",
    logo: "/images/icons/overviewWhite.png",
    hoverLogo: "/images/icons/overview.png",
  },
  {
    label: "Clients",
    path: "/dashboard/clients",
    logo: "/images/icons/client.png",
    hoverLogo: "/images/icons/clientsRed.png",
  },
  {
    label: "Appointments",
    path: "/dashboard/appointments",
    logo: "/images/icons/appoinement.png",
    hoverLogo: "/images/icons/appointmentRed.png",
  },
  {
    label: "Classes",
    path: "/dashboard/classes",
    logo: "/images/icons/classes.png",
    hoverLogo: "/images/icons/classesRed.png",
  },
  {
    label: "Services",
    path: "/dashboard/services",
    logo: "/images/icons/servicesIcon.png",
    hoverLogo: "/images/icons/serviceRed.png",
  },
  {
    label: "Settings",
    path: "/dashboard/settings",
    logo: "/images/icons/settings.png",
    hoverLogo: "/images/icons/settingsRed.png",
  },
];

const Sidebar = () => {
  const pathname = usePathname();

  return (
    <nav className="flex-1">
      {sidebarItems.map((item, index) => {
        const isActive =
          item.path === "/dashboard/settings"
            ? pathname.startsWith("/dashboard/settings")
            : pathname === item.path;

        return (
          <Link
            href={item.path}
            key={index}
            className={`group relative px-4 py-2 rounded-md mb-4 flex items-center gap-2 cursor-pointer overflow-hidden
              ${
                isActive
                  ? "opacity-100 text-[rgba(241,92,54,1)] bg-[url('/images/background_shapes/dashboardListBorder.png')] bg-no-repeat bg-[length:100%_100%] transition-all duration-200 rounded-md"
                  : "text-white hover:text-[rgba(241,92,54,1)]"
              }
            `}
          >
            {/* Hover background image as pseudo background */}
            {!isActive && (
              <div className="absolute inset-0 z-0 group-hover:opacity-100 opacity-0 bg-[url('/images/background_shapes/dashboardListBorder.png')] bg-no-repeat bg-[length:100%_100%] transition-all duration-200 rounded-md" />
            )}

            {/* Content with icon and label */}
            <div className="relative z-10 flex items-center gap-2">
              <div className="relative w-5 h-5">
                <Image
                  src={item.logo}
                  alt={item.label}
                  width={60}
                  height={60}
                  className={`object-contain absolute top-0 left-0 ${
                    isActive ? "opacity-0" : "group-hover:opacity-0"
                  }`}
                  style={{ height: "20px", width: "60px" }} // ✅ Maintain aspect ratio
                />
                <Image
                  src={item.hoverLogo}
                  alt={`${item.label} Hover`}
                  width={60}
                  height={60}
                  className={`object-contain absolute top-0 left-0 ${
                    isActive
                      ? "opacity-100"
                      : "opacity-0 group-hover:opacity-100"
                  }`}
                  style={{ height: "20px", width: "60px" }} // ✅ Maintain aspect ratio
                />
              </div>
              <p>{item.label}</p>
            </div>
          </Link>
        );
      })}
    </nav>
  );
};

export default Sidebar;
