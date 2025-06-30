"use client";

import Image from "next/image";
import { FC, JSX } from "react";
import ArrowRightSectionAnimated from "../shared/common/arrowRightAnimate/ArrowRightSectionAnimated";
import Link from "next/link";
import Button from "../shared/common/Button";

// Feature type
interface Feature {
  title: string;
  image: string;
  hasDropdown?: boolean;
}

// Helper to move last N words to new line
function wrapLastWords(text: string, numWords: number = 2): JSX.Element {
  const words = text.split(" ");
  if (words.length <= 2) return <>{text}</>;

  const firstPart = words.slice(0, -numWords).join(" ");
  const lastPart = words.slice(-numWords).join(" ");

  return (
    <>
      {firstPart} <br /> {lastPart}
    </>
  );
}

const FeaturesSection: FC = () => {
  const leftFeatures: Feature[] = [
    {
      title: "Custom Fitness & Meal Plans",
      image: "/images/services/custom_fitness.png",
    },
    {
      title: "Personalized Progress Tracking",
      image: "/images/services/personlized.png",
    },
    {
      title: "Weekly Workout Plans",
      image: "/images/services/weeklyWorkout.png",
    },
  ];

  const rightFeatures: Feature[] = [
    {
      title: "Home-Based Exercises",
      image: "/images/services/home_based_exercise.png",
    },
    {
      title: "Meal Plans For Weight Loss, Muscle Gain",
      image: "/images/services/healthy_meal.png",
    },
    {
      title: "Easy-To-Follow Healthy Eating Habits",
      image: "/images/services/eating_habits.png",
    },
  ];

  return (
    <div className="text-white px-8 py-5 relative overflow-hidden min-h-screen">
      {/* Header */}
      <div className="max-w-6xl mx-auto">
        <div className="relative mb-12 mt-5 px-4 lg:px-12 ">
          <h1 className="text-5xl lg:text-[42px] font-semibold leading-tight mb-3">
            My <span className="text-[rgba(241,92,54,1)]">Services</span>
          </h1>
          <ArrowRightSectionAnimated />
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-[400px_80px_500px] relative left-5   items-center justify-center">
          {/* Left Column */}
          <div className="space-y-8">
            {leftFeatures.map((feature, index) => (
              <div key={index} className="flex items-center gap-4 group">
                <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-gray-700 transition-colors">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    width={80}
                    height={80}
                    className="rounded-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-[20px]">
                    {wrapLastWords(feature.title, 2)}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {/* Center Column - Arrows */}
          <div className="hidden lg:flex flex-col items-center justify-between overflow-hidden border-x border-white/25 py-7 space-y-24">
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
          <div className="space-y-8">
            {rightFeatures.map((feature, index) => (
              <div key={index} className="flex items-center ml-20 gap-4 ">
                <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-gray-700 transition-colors">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    width={80}
                    height={80}
                    quality={100}
                    className="rounded-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-[20px]">
                    {wrapLastWords(feature.title, 2)}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
        <Link
          href={"/service/service-detail"}
          className="flex justify-center mr-15 mt-8"
        >
          <Button
            type="button"
            className="border-2 border-dashed cursor-pointer border-[rgba(241,92,54,1)] text-white bg-transparent hover:bg-[rgba(241,92,54,1)] hover:text-white px-6 py-3 text-lg font-medium rounded-lg transition-all duration-300"
          >
            Learn More
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default FeaturesSection;
