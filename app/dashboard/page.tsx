"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { FaStar } from "react-icons/fa6";
import { useQuery } from "@tanstack/react-query";
import StatisticsDashboard from "../components/dashboardSections/overviewSections/StatisticsDashboard";
import Stats from "../components/dashboardSections/overviewSections/Stats";
import Appointments from "../components/dashboardSections/overviewSections/Oppointments";
import Reviews from "../components/dashboardSections/Reviews";
import { fetchDashboardStats } from "@/app/services/dashboardService";

interface StatsType {
  value: string;
  label: string;
  logo: string;
}

export default function Dashboard() {
  // ✅ Use TanStack Query
  const { data, isLoading, isError } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: fetchDashboardStats,
  });

  const stats: StatsType[] = [
    {
      value: isLoading ? "..." : data?.totalClients?.toString() || "0",
      label: "Total Clients",
      logo: "/images/icons/client.png",
    },
    {
      value: isLoading ? "..." : data?.pendingAppointments?.toString() || "0",
      label: "Pending Appointments",
      logo: "/images/icons/appoinement.png",
    },
    {
      value: isLoading ? "..." : data?.totalClasses?.toString() || "0",
      label: "Total Classes",
      logo: "/images/icons/classes.png",
    },
    {
      value: isLoading ? "..." : data?.totalServices?.toString() || "0",
      label: "Total Services",
      logo: "/images/icons/servicesIcon.png",
    },
  ];

  const reviews = [
    {
      name: "Nouman",
      rating: 5,
      text: "Thank you so much, it helped a lot. I'm very thankful this is the best!",
      logo: "/images/icons/image.png",
    },
    {
      name: "Nouman",
      rating: 4,
      text: "Thank you so much, it helped a lot. I'm very thankful this is the best!",
      logo: "/images/icons/image1.png",
    },
  ];

  if (isError)
    return (
      <div className="text-center mt-10 text-red-500">
        Failed to load dashboard stats 😔
      </div>
    );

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

      {/* Appointments + Charts + Reviews */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-2">
        <div>
          <div className="rounded-xl flex justify-between items-center">
            <h1 className="text-[24px] font-semibold">New Clients</h1>
            <div className="flex items-center gap-2 mt-4">
              <Link
                href={"/dashboard/clients"}
                className="text-[15px] font-[400]"
              >
                More
              </Link>
              <ChevronRight className="w-4 h-4 inline-block text-white" />
            </div>
          </div>
          <div className="border border-white/20 rounded-xl mt-4">
            <StatisticsDashboard />
          </div>
        </div>

        <Appointments
          appointments={[
            { status: "Cancelled", count: 3, color: "bg-red-500" },
            { status: "Delayed", count: 2, color: "bg-yellow-500" },
            {
              status: "Pending",
              count: data?.pendingAppointments || 0,
              color: "bg-blue-500",
            },
            { status: "Finished", count: 10, color: "bg-green-500" },
          ]}
        />

        <div>
          <div className="rounded-xl flex justify-between items-center">
            <h1 className="text-[24px] font-semibold">Reviews</h1>
            <div className="flex items-center gap-2 mt-4">
              <Link
                href={"/dashboard/reviews"}
                className="text-[15px] font-[400]"
              >
                More
              </Link>
              <ChevronRight className="w-4 h-4 inline-block text-white" />
            </div>
          </div>

          <div className="border border-white/20 rounded-xl mt-4">
            <div className="border-b border-white/20 flex p-4 justify-between items-center">
              <h2 className="text-[15px] font-[600]">Overall Rating</h2>
              <div className="flex items-center gap-2">
                <p className="text-[15px] font-[400]">4.5</p>
                <FaStar className="w-4 h-4 inline-block text-[rgba(241,92,54,1)]" />
              </div>
            </div>
            {reviews.map((review, index) => (
              <Reviews
                key={index}
                review={review}
                index={index}
                isLast={index === reviews.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
