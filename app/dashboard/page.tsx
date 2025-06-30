"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronRight, Star } from "lucide-react";
import { FaStar } from "react-icons/fa6";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("Today");
  const [activeSection, setActiveSection] = useState("Overview");

  const sidebarItems = [
    {
      label: "Overview",
      active: false,
      logo: "/images/icons/overviewWhite.png",
      hoverLogo: "/images/icons/overview.png",
    },
    {
      label: "Clients",
      active: false,
      logo: "/images/icons/client.png",
      hoverLogo: "/images/icons/clientsRed.png",
    },
    {
      label: "Appointments",
      active: false,
      logo: "/images/icons/appoinement.png",
      hoverLogo: "/images/icons/appointmentRed.png",
    },
    {
      label: "Classes",
      active: false,
      logo: "/images/icons/classes.png",
      hoverLogo: "/images/icons/classesRed.png",
    },
    {
      label: "Services",
      active: false,
      logo: "/images/icons/servicesIcon.png",
      hoverLogo: "/images/icons/serviceRed.png",
    },
    {
      label: "Settings",
      active: false,
      logo: "/images/icons/settings.png",
      hoverLogo: "/images/icons/settingsRed.png",
    },
  ];

  const stats = [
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

  const appointments = [
    { status: "Cancelled", count: 3, color: "bg-red-500" },
    { status: "Delayed", count: 2, color: "bg-yellow-500" },
    { status: "Upcoming", count: 6, color: "bg-blue-500" },
    { status: "Finished", count: 10, color: "bg-green-500" },
  ];

  const chartData = [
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

  const maxValue = Math.max(...chartData.map((d) => d.value));

  return (
    <div className="flex h-screen text-white bg-[#272727] font-sans">
      {/* Sidebar */}
      <aside className="w-64  p-5 flex flex-col border-r-1 border-white/20">
        <div className="flex justify-center items-center mb-8 gap-2">
          <Image
            src="/images/logos/logo.png"
            alt="Logo"
            className="w-[180px] text-red-500"
            width={150}
            height={40}
          />
        </div>

        <nav className="flex-1">
          {sidebarItems.map((item, index) => (
            <div
              key={index}
              onClick={() => {
                setActiveSection(item.label);
              }}
              className={`group px-4 py-2 rounded-md mb-4 cursor-pointer  relative ${
                item.active
                  ? "bg-orange-500/10 border-2 border-dashed border-orange-500 text-orange-500"
                  : "text-white hover:bg-[url('/images/background_shapes/dashboardListBorder.png')] hover:text-[rgba(241,92,54,1)] hover:bg-no-repeat hover:bg-[length:100%_100%] hover:bg-center"
              }`}
            >
              <div className="flex items-center gap-1">
                <div className="relative w-5 h-5 mr-2">
                  {/* Default Logo */}
                  <Image
                    src={item.logo}
                    alt={item.label}
                    fill
                    className="object-contain group-hover:opacity-0 "
                  />
                  {/* Hover Logo */}
                  <Image
                    src={item.hoverLogo}
                    alt={`${item.label} Hover`}
                    fill
                    className="object-contain opacity-0 group-hover:opacity-100"
                  />
                </div>
                <p className="">{item.label}</p>
              </div>
            </div>
          ))}
        </nav>

        <div className="my-auto px-4 py-2 rounded-md  text-white cursor-pointer">
          <div className="flex items-center gap-1">
            <Image
              src="/images/icons/ic_round-logout.png"
              alt="Logout"
              className="w-5 h-5 inline-block mr-2"
              width={20}
              height={20}
            />
            <p>Logout</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-3 px-5  overflow-y-auto">
        {/* Header */}
        {/* Conditional section rendering */}
        <div className=" ">
          {activeSection === "Overview" && (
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
                  <div
                    key={index}
                    className="bg-[#191919] px-4 py-4 h-[120px] w-[220px] flex flex-col justify-between  rounded-xl "
                  >
                    <div className=" flex justify-between items-center mb-2">
                      <div className="bg-[rgba(255,255,255,0.2)] p-2 rounded-lg">
                        <Image
                          width={28}
                          height={28}
                          src={stat.logo}
                          alt={stat.label}
                          className="w-7 h-7 "
                        />
                      </div>
                      <p className="text-[30px] font-bold">{stat.value}</p>
                    </div>
                    <div className="text-sm text-white">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-8">
                <div>
                  <div className=" rounded-xl flex justify-between items-center">
                    <h1 className="text-[24px] font-semibold">New Clients</h1>
                    <div className="flex items-center gap-2 mt-4">
                      <p className="text-[15px] font-[400]">More</p>
                      <ChevronRight className="w-4 h-4 inline-block  text-white" />
                    </div>
                  </div>
                  <div className="border border-white/20 rounded-xl  mt-4">
                    <div className="p-4 flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <button className="border cursor-pointer  border-white/25 hover:text-[rgba(241,92,54,1)] hover:border-[rgba(241,92,54,1)] text-white py-2 px-4 rounded-full">
                          Today
                        </button>
                        <button className="border cursor-pointer   border-white/25 hover:text-[rgba(241,92,54,1)] hover:border-[rgba(241,92,54,1)] text-white py-2 px-4 rounded-full">
                          7 Today
                        </button>
                        <button className="border cursor-pointer  border-white/25 hover:text-[rgba(241,92,54,1)] hover:border-[rgba(241,92,54,1)] text-white py-2 px-4 rounded-full">
                          30 Today
                        </button>
                      </div>
                      <button className="border cursor-pointer  border-white/25 hover:text-[rgba(241,92,54,1)] hover:border-[rgba(241,92,54,1)] text-white py-2 px-4 rounded-full">
                        Custom
                      </button>
                    </div>
                    <div></div>
                  </div>
                </div>
                <div>
                  <div className=" rounded-xl flex justify-between items-center">
                    <h1 className="text-[24px] font-semibold">Appointments</h1>
                    <div className="flex items-center gap-2 mt-4">
                      <p className="text-[15px] font-[400]">More</p>
                      <ChevronRight className="w-4 h-4 inline-block  text-white" />
                    </div>
                  </div>
                  <div className="border border-white/20 rounded-xl  mt-4">
                    {appointments.map((appointment, index) => (
                      <div
                        key={index}
                        className={` ${
                          index % 2 !== 0 ? "bg-[#191919]" : ""
                        } border-b border-white/20 p-4 py-6 flex justify-between ${
                          index === 0 ? "rounded-t-xl" : " "
                        } items-center ${
                          index === appointments.length - 1
                            ? "rounded-b-xl"
                            : ""
                        } `}
                      >
                        <h2 className="text-[15px] font-[600]">
                          {appointment.status}
                        </h2>
                        <p className="text-[15px] font-[600] flex items-center gap-2">
                          {appointment.count}
                          <ChevronRight className="w-4 h-4 inline-block  text-white" />
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className=" rounded-xl flex justify-between items-center">
                    <h1 className="text-[24px] font-semibold">Reviews</h1>
                    <div className="flex items-center gap-2 mt-4">
                      <p className="text-[15px] font-[400]">More</p>
                      <ChevronRight className="w-4 h-4 inline-block  text-white" />
                    </div>
                  </div>
                  <div className="border border-white/20 rounded-xl  mt-4">
                    <div className="border-b border-white/20 flex p-4 justify-between items-center">
                      <h2 className="text-[15px] font-[600] ">
                        Overall Rating
                      </h2>
                      <div className="flex items-center gap-2">
                        <p className="text-[15px] font-[400]">4.5</p>
                        <FaStar className="w-4 h-4 inline-block  text-[rgba(241,92,54,1)]" />
                      </div>
                    </div>
                    {reviews.map((review, index) => (
                      <div
                        key={index}
                        className={` border-b border-white/20 p-4 gap-15 flex justify-between items-center ${
                          index === reviews.length - 1 ? "rounded-b-xl" : ""
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <img
                            src={review.logo}
                            alt={review.name}
                            className="w-12 h-12 rounded-full"
                          />
                          <div>
                            <h2 className="text-[12px] font-[600]">
                              {review.name}
                            </h2>
                            {review.rating > 4 ? (
                              <div className="flex items-center gap-1 mt-1">
                                <FaStar className="w-3 h-3   text-[rgba(241,92,54,1)]" />
                                <FaStar className="w-3 h-3  text-[rgba(241,92,54,1)]" />
                                <FaStar className="w-3 h-3 text-[rgba(241,92,54,1)]" />
                                <FaStar className="w-3 h-3  text-[rgba(241,92,54,1)]" />
                                <FaStar className="w-3 h-3  text-[rgba(241,92,54,1)]" />
                              </div>
                            ) : (
                              <div className="flex items-center gap-1 mt-1">
                                <FaStar className="w-3 h-3   text-[rgba(241,92,54,1)]" />
                                <FaStar className="w-3 h-3  text-[rgba(241,92,54,1)]" />
                                <FaStar className="w-3 h-3 text-[rgba(241,92,54,1)]" />
                                <FaStar className="w-3 h-3  text-[rgba(241,92,54,1)]" />
                                <FaStar className="w-3 h-3  text-white/20" />
                              </div>
                            )}
                          </div>
                        </div>

                        <p className="text-[12px] font-[400] ">{review.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
          {activeSection === "Clients" && (
            <div>
              <h1 className="text-[32px] font-bold">Clients</h1>
            </div>
          )}
          {activeSection === "Appointments" && (
            <div>
              <h1 className="text-[32px] font-bold">Appointments Section</h1>
            </div>
          )}
          {activeSection === "Classes" && <div>Classes Section</div>}
          {activeSection === "Services" && <div>Services Section</div>}
          {activeSection === "Settings" && <div>Settings Section</div>}
        </div>
      </main>
    </div>
  );
}
