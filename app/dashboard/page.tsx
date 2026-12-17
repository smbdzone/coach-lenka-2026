"use client";

import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import Stats from "../components/dashboardSections/overviewSections/Stats";
import Appointments from "../components/dashboardSections/overviewSections/Oppointments";
import { fetchDashboardStats } from "@/app/services/dashboardService";

interface StatsType {
  value: string;
  label: string;
  logo: string;
}

// "pending" -> "Pending", "In Progress" stays as is
const formatStatus = (status: string) =>
  status ? status.charAt(0).toUpperCase() + status.slice(1) : "Unknown";

export default function Dashboard() {
  // ✅ Use TanStack Query
  const { data, isLoading, isError } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: fetchDashboardStats,
  });

  const show = (value?: number) =>
    isLoading ? "..." : (value ?? 0).toString();

  const stats: StatsType[] = [
    {
      value: show(data?.totalCustomers),
      label: "Total Clients",
      logo: "/images/icons/client.png",
    },
    {
      value: show(data?.totalBookings),
      label: "Total Bookings",
      logo: "/images/icons/appoinement.png",
    },
    {
      value: show(data?.upcomingBookings),
      label: "Upcoming Bookings",
      logo: "/images/icons/appoinement.png",
    },
    {
      value: show(data?.activeClasses),
      label: "Active Classes",
      logo: "/images/icons/classes.png",
    },
  ];

  if (isError)
    return (
      <div className="text-center mt-10 text-red-500">
        Failed to load dashboard stats 😔
      </div>
    );

  const bookingsByStatus = (data?.bookingsByStatus || []).map((row) => ({
    status: formatStatus(row.status),
    count: row.count,
    color: "",
  }));

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between">
        <h1 className="text-[30px] font-bold">Overview</h1>
        <div className="flex gap-2">
          <button className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-700 bg-transparent">
            <Image
              src="/images/icons/bell.png"
              alt="Notifications"
              width={20}
              height={20}
              className="w-5 h-5"
            />
          </button>
          <button className="w-9 h-9 rounded-full border border-gray-700 bg-transparent">
            LK
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-5 mb-4">
        {stats.map((stat, index) => (
          <Stats stat={stat} key={index} />
        ))}
      </div>

      {/* Class bookings by status (real counts only) */}
      {bookingsByStatus.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-2">
          <Appointments appointments={bookingsByStatus} />
        </div>
      )}
    </div>
  );
}
