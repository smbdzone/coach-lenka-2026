"use client";

import Image from "next/image";
import { FC, JSX } from "react";
import Button from "../shared/common/Button";
import ArrowRightSectionAnimated from "../shared/common/arrowRightAnimate/ArrowRightSectionAnimated";

// Feature type
interface Feature {
  id: number;
  title: string;
  image: string;
  side: "left" | "right";
}

// Helper to move last N words to new line
function wrapLastWords(text: string, numWords: number = 2): JSX.Element {
  const words = text.split(" ");
  if (words.length <= numWords) return <>{text}</>;

  const firstPart = words.slice(0, -numWords).join(" ");
  const lastPart = words.slice(-numWords).join(" ");

  return (
    <>
      {firstPart} <br /> {lastPart}
    </>
  );
}

const FeaturesSection: FC = () => {
  const features: Feature[] = [
    {
      id: 1,
      title: "Custom Fitness & Meal Plans",
      image: "/images/services/custom_fitness.png",
      side: "left",
    },
    {
      id: 2,
      title: "Home-Based Exercises",
      image: "/images/services/home_based_exercise.png",
      side: "right",
    },
    {
      id: 3,
      title: "Personalized Progress Tracking",
      image: "/images/services/personlized.png",
      side: "left",
    },
    {
      id: 4,
      title: "Meal Plans For Weight Loss, Muscle Gain",
      image: "/images/services/healthy_meal.png",
      side: "right",
    },
    {
      id: 5,
      title: "Weekly Workout Plans",
      image: "/images/services/weeklyWorkout.png",
      side: "left",
    },
    {
      id: 6,
      title: "Easy-To-Follow Healthy Eating Habits",
      image: "/images/services/eating_habits.png",
      side: "right",
    },
  ];

  const leftFeatures = features.filter((f) => f.side === "left");
  const rightFeatures = features.filter((f) => f.side === "right");

  return (
    <div className="text-white sm:py-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl sm:mx-auto">
        {/* Heading */}
        <div className="relative mt-3 flex flex-col mb-3 sm:mb-12 sm:text-center lg:text-left">
          <h1 className="text-[19px] sm:text-5xl font-bold mb-2 sm:mb-8">
            My <span className="text-[rgba(241,92,54,1)]">Services</span>
          </h1>
          <div>
            <ArrowRightSectionAnimated />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_60px_1fr] gap-y-2 sm:gap-y-12 gap-x-6 items-start">
          {/* Left Column */}
          <div className="space-y-2 sm:space-y-8">
            {leftFeatures.map((feature) => (
              <div
                key={feature.id}
                className={`flex items-center ${
                  feature.id === 5 ? "relative lg:-left-4" : ""
                } lg:justify-center gap-4 sm:gap-6`}
              >
                <Image
                  src={feature.image}
                  alt={feature.title}
                  width={60}
                  height={60}
                  className="w-7 sm:w-16 h-[28px] sm:h-auto object-cover rounded-full"
                />
                <h3 className="text-[12px] hidden sm:inline-block  sm:text-[20px] leading-tight">
                  {wrapLastWords(feature.title)}
                </h3>
                <h3 className="text-[12px] sm:hidden sm:text-[20px] leading-tight">
                  {feature.title}
                </h3>
              </div>
            ))}
          </div>

          {/* Arrows */}
          <div className="hidden h-full lg:flex flex-col items-center justify-between border-x border-white/20 py-6">
            {[1, 2, 3].map((_, i) => (
              <Image
                key={i}
                src="/images/icons/serviceArrowDown.png"
                alt="arrow"
                width={20}
                height={12}
                className="h-3 arrow"
              />
            ))}
          </div>

          {/* Right Column */}
          <div className="space-y-2 sm:space-y-8">
            {rightFeatures.map((feature) => (
              <div
                key={feature.id}
                className="flex items-center gap-4 sm:gap-6"
              >
                <Image
                  src={feature.image}
                  alt={feature.title}
                  width={60}
                  height={60}
                  className="w-7  sm:w-16 h-[28px] sm:h-auto object-cover rounded-full"
                />
                <h3 className="text-[12px] hidden sm:inline-block  sm:text-[20px] leading-tight">
                  {wrapLastWords(feature.title)}
                </h3>
                <h3 className="text-[12px] sm:hidden sm:text-[20px] leading-tight">
                  {feature.title}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center mt-8 sm:mt-16">
          <Button
            type="button"
            className="border-2 border-dashed cursor-pointer border-[rgba(241,92,54,1)] sm:text-[20px] text-white bg-transparent hover:bg-[rgba(241,92,54,1)] text-[12px] hover:text-white px-4 py-2 sm:px-8 sm:py-3 font-medium rounded-lg transition-all duration-300"
            onClick={() => (window.location.href = "/service/service-detail")}
          >
            Learn More
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection;
