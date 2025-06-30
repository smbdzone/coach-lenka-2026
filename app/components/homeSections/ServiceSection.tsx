"use client";

import Image from "next/image";
import Button from "../shared/common/Button";

interface Service {
  id: number;
  title: string;
  icon: string; // URL to the icon image
  side: "left" | "right"; // Determines the column position
}
export default function ServicesSection() {
  const services: Service[] = [
    {
      id: 1,
      title: "Custom Fitness & Meal Plans",
      icon: "/images/icons/custom meal plan icon 1.png", // Placeholder - you can replace with actual icons
      side: "left",
    },
    {
      id: 2,
      title: "Home-Based Exercises",
      icon: "/images/icons/home based exercise icon 1.png", // Placeholder - you can replace with actual icons
      side: "right",
    },
    {
      id: 3,
      title: "Personalized Progress Tracking",
      icon: "/images/icons/progress tracking icon 1.png", // Placeholder - you can replace with actual icons
      side: "left",
    },
    {
      id: 4,
      title: "Meal Plans For Weight Loss, Muscle Gain",
      icon: "/images/icons/meal plans for weight loss icons 1.png", // Placeholder - you can replace with actual icons
      side: "right",
    },
    {
      id: 5,
      title: "Weekly Workout Plans",
      icon: "/images/icons/weekly workout plans icon.png", // Placeholder - you can replace with actual icons
      side: "left",
    },
    {
      id: 6,
      title: "Easy-To-Follow Healthy Eating Habits",
      icon: "/images/icons/healthy eating.png", // Placeholder - you can replace with actual icons
      side: "right",
    },
  ];

  const leftServices = services.filter((service) => service.side === "left");
  const rightServices = services.filter((service) => service.side === "right");

  return (
    <div className=" text-white p-8 relative overflow-hidden">
      {/* Header with decorative line */}
      <div className="max-w-6xl mx-auto">
        <div className="relative mb-16">
          <h1 className="text-5xl md:text-[50px] font-bold mb-8">
            My <span className="text-[rgba(241,92,54,1)]">Services</span>
          </h1>

          {/* Decorative curved line */}
          <div className="absolute top-0 right-51 w-96 h-32 hidden lg:block">
            <Image
              src={"/images/icons/arrowLeftDown.png"}
              alt="Decorative Arrow"
              width={340}
              height={128}
            />
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-[1fr_80px_1fr] gap-8 px-16 items-start">
          {/* Left Column */}
          <div className="space-y-8 ">
            {leftServices.map((service, index) => (
              <div key={service.id} className="flex items-center gap-6 group">
                <div className="w-20 h-20   bg-gray-800 rounded-full flex items-center justify-center text-2xl flex-shrink-0 hover:bg-gray-700 transition-colors">
                  <Image
                    src={service.icon}
                    alt="icon"
                    className="w-20 h-20 relative cursor-pointer  bottom-4"
                    width={80}
                    height={80}
                  />
                </div>
                <div>
                  <h3 className="text-[20px] leading-tight">{service.title}</h3>
                </div>
              </div>
            ))}
          </div>

          {/* Center Column - Arrows */}
          <div className="hidden border-x-1 border-white/25 lg:flex flex-col items-center justify-center space-y-22 py-12">
            {[1, 2, 3].map((_, index) => (
              <img
                key={index}
                src="/images/icons/serviceArrowDown.png"
                alt="service arrow down"
                className="h-3 arrow"
              />
            ))}
          </div>

          {/* Right Column */}
          <div className="space-y-8 ">
            {rightServices.map((service, index) => (
              <div key={service.id} className="flex items-center gap-6 group">
                <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center text-2xl flex-shrink-0 hover:bg-gray-700 transition-colors">
                  <Image
                    src={service.icon}
                    alt="icon"
                    className="w-20 h-20 relative bottom-4 cursor-pointer"
                    width={80}
                    height={80}
                  />
                </div>
                <div>
                  <h3 className="leading-tight text-[20px] ">
                    {service.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learn More Button */}
        <div className="flex justify-center mt-16">
          <Button
            type="button"
            className="border-2 border-dashed cursor-pointer border-[rgba(241,92,54,1)] text-white bg-transparent hover:bg-[rgba(241,92,54,1)] hover:text-white px-8 py-3 text-lg font-medium rounded-lg transition-all duration-300"
            onClick={() => (window.location.href = "/service/service-detail")}
          >
            Learn More
          </Button>
        </div>
      </div>
    </div>
  );
}
