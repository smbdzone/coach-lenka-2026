"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronRight, Star } from "lucide-react";
import { FaStar } from "react-icons/fa6";
import StatisticsDashboard from "../components/dashboardSections/overviewSections/StatisticsDashboard";
import Stats from "../components/dashboardSections/overviewSections/Stats";
import Appointments from "../components/dashboardSections/overviewSections/Oppointments";
import Reviews from "../components/dashboardSections/Reviews";
import Link from "next/link";

interface StatsType {
  value: string;
  label: string;
  logo: string;
}

interface AppointmentType {
  status: string;
  count: number;
  color: string;
}

interface ChartDataType {
  day: string;
  value: number;
}

interface ReviewType {
  name: string;
  rating: number;
  text: string;
  logo: string;
  date?: string; // Optional date field
}
export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("Today");
  const [activeSection, setActiveSection] = useState("Overview");

  const stats: StatsType[] = [
    { value: "52", label: "Total Clients", logo: "/images/icons/client.png" },
    {
      value: "6",
      label: "Upcoming Appointments",
      logo: "/images/icons/appoinement.png",
    },
    { value: "4", label: "Total Classes", logo: "/images/icons/classes.png" },
    {
      value: "12",
      label: "Total Services",
      logo: "/images/icons/servicesIcon.png",
    },
  ];

  const appointments: AppointmentType[] = [
    { status: "Cancelled", count: 3, color: "bg-red-500" },
    { status: "Delayed", count: 2, color: "bg-yellow-500" },
    { status: "Upcoming", count: 6, color: "bg-blue-500" },
    { status: "Finished", count: 10, color: "bg-green-500" },
  ];

  const chartData: ChartDataType[] = [
    { day: "6th", value: 20 },
    { day: "7th", value: 35 },
    { day: "8th", value: 45 },
    { day: "9th", value: 25 },
    { day: "10th", value: 30 },
    { day: "11th", value: 40 },
    { day: "12th", value: 35 },
    { day: "13th", value: 50 },
    { day: "14th", value: 45 },
    { day: "15th", value: 55 },
    { day: "16th", value: 40 },
    { day: "17th", value: 35 },
  ];

  const reviews: ReviewType[] = [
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

  const maxValue = Math.max(...chartData.map((d) => d.value));

  return (
    <div className=" ">
      <div>
        <div className="flex justify-between ">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-2">
          <div>
            <div className=" rounded-xl flex justify-between items-center">
              <h1 className="text-[24px] font-semibold">New Clients</h1>
              <div className="flex items-center gap-2 mt-4">
                <Link
                  href={"/dashboard/clients"}
                  className="text-[15px] font-[400]"
                >
                  More
                </Link>
                <ChevronRight className="w-4 h-4 inline-block  text-white" />
              </div>
            </div>
            <div className="border border-white/20 rounded-xl  mt-4">
              <div>
                <StatisticsDashboard />
              </div>
            </div>
          </div>
          <Appointments appointments={appointments} />
          <div>
            <div className=" rounded-xl flex justify-between items-center">
              <h1 className="text-[24px] font-semibold">Reviews</h1>
              <div className="flex items-center gap-2 mt-4">
                <Link
                  href={"/dashboard/reviews"}
                  className="text-[15px] font-[400]"
                >
                  More
                </Link>
                <ChevronRight className="w-4 h-4 inline-block  text-white" />
              </div>
            </div>
            <div className="border border-white/20 rounded-xl  mt-4">
              <div className="border-b border-white/20 flex p-4 justify-between items-center">
                <h2 className="text-[15px] font-[600] ">Overall Rating</h2>
                <div className="flex items-center gap-2">
                  <p className="text-[15px] font-[400]">4.5</p>
                  <FaStar className="w-4 h-4 inline-block  text-[rgba(241,92,54,1)]" />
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
    </div>
  );
}
