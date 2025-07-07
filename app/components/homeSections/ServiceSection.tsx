"use client";

import Image from "next/image";
import Button from "../shared/common/Button";

interface Service {
  id: number;
  title: string;
  icon: string;
  side: "left" | "right";
}

export default function ServicesSection() {
  const services: Service[] = [
    {
      id: 1,
      title: "Custom Fitness & Meal Plans",
      icon: "/images/icons/custom meal plan icon 1.png",
      side: "left",
    },
    {
      id: 2,
      title: "Home-Based Exercises",
      icon: "/images/icons/home based exercise icon 1.png",
      side: "right",
    },
    {
      id: 3,
      title: "Personalized Progress Tracking",
      icon: "/images/icons/progress tracking icon 1.png",
      side: "left",
    },
    {
      id: 4,
      title: "Meal Plans For Weight Loss, Muscle Gain",
      icon: "/images/icons/meal plans for weight loss icons 1.png",
      side: "right",
    },
    {
      id: 5,
      title: "Weekly Workout Plans",
      icon: "/images/icons/weekly workout plans icon.png",
      side: "left",
    },
    {
      id: 6,
      title: "Easy-To-Follow Healthy Eating Habits",
      icon: "/images/icons/healthy eating.png",
      side: "right",
    },
  ];

  const leftServices = services.filter((s) => s.side === "left");
  const rightServices = services.filter((s) => s.side === "right");

  return (
    <div className="text-white sm:py-6  md:px-12 relative overflow-hidden">
      <div className="max-w-7xl sm:mx-auto">
        {/* Heading */}
        <div className="relative mb-8 sm:mb-16 sm:text-center lg:text-left">
          <h1 className="text-[19px]  sm:text-5xl font-bold mb-8">
            My <span className="text-[rgba(241,92,54,1)]">Services</span>
          </h1>
          <div className="hidden lg:block 2xl:hidden absolute top-0 right-28 xl:right-58 2xl:right-72">
            <Image
              src="/images/icons/arrowLeftDown.png"
              alt="Decorative Arrow"
              width={340}
              height={128}
            />
          </div>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_60px_1fr] gap-y-4 sm:gap-y-12 gap-x-6 items-start">
          {/* Left Column */}
          <div className="space-y-4 sm:space-y-8">
            {leftServices.map((service) => (
              <div
                key={service.id}
                className="flex  items-center gap-4 sm:gap-6"
              >
                <div className="min-w-[60px] w-12 h-12  sm:w-20 sm:h-20 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition">
                  <Image
                    src={service.icon}
                    alt="icon"
                    width={60}
                    height={60}
                    className="w-9 sm:w-16 h-[40px] sm:h-[60px] relative bottom-1"
                  />
                </div>
                <h3 className="text-[15px] sm:text-[20px] leading-tight">
                  {service.title}
                </h3>
              </div>
            ))}
          </div>

          {/* Center Arrows */}
          <div className="hidden h-full lg:flex flex-col items-center justify-between border-x border-white/20 py-6">
            {[1, 2, 3].map((_, i) => (
              <Image
                width={20}
                height={12}
                key={i}
                src="/images/icons/serviceArrowDown.png"
                alt="arrow"
                className="h-3 arrow"
              />
            ))}
          </div>

          {/* Right Column */}
          <div className="space-y-4 sm:space-y-8">
            {rightServices.map((service) => (
              <div
                key={service.id}
                className="flex items-center gap-4 sm:gap-6"
              >
                <div className="min-w-[60px] w-12 h-12 sm:w-20 sm:h-20 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition">
                  <Image
                    src={service.icon}
                    alt="icon"
                    width={60}
                    height={60}
                    className="w-9 sm:w-16 h-[40px] sm:h-[60px] relative bottom-1"
                  />
                </div>
                <h3 className="text-[15px] sm:text-[20px] leading-tight">
                  {service.title}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center mt-8 sm:mt-16">
          <Button
            type="button"
            className="border-2 border-dashed cursor-pointer border-[rgba(241,92,54,1)] sm:text-[20px] text-white bg-transparent hover:bg-[rgba(241,92,54,1)] text-[12px] hover:text-white px-8 py-3 text-lg font-medium rounded-lg transition-all duration-300"
            onClick={() => (window.location.href = "/service/service-detail")}
          >
            Learn More
          </Button>
        </div>
      </div>
    </div>
  );
}
