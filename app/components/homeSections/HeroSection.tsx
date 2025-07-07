"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";

// Custom hook to get window width
const useWindowWidth = () => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    setWidth(window.innerWidth); // set initially
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return width;
};

const HeroSection = () => {
  const width = useWindowWidth();

  // Example usage: adjust text size conditionally (you can remove if not needed)
  const textSize = width < 425 ? "text-[20px]" : "text-[20px]";
  const imagePosition = width < 425 ? "top-2" : "";

  const newTextSize = width < 375 ? "text-[18px]" : "text-[20px]";

  const whichTextSize = width < 375 ? newTextSize : textSize;

  return (
    <div className="flex items-center justify-between sm:py-5 sm:px-4 container mx-auto flex-row ">
      {/* Text Section */}
      <div className="w-1/2 text-left">
        <h1
          className={`font-extrabold leading-tight relative left-5 tracking-wide ${whichTextSize}  sm:text-[35px] md:text-[38px] lg:text-[52px] `}
        >
          <span className="text-white">UNLEASH</span>
          <br />
          YOUR
          <br />
          INNER
          <br />
          STRENGTH <span className="text-yellow-400 hidden sm:inline">💪</span>
        </h1>
      </div>

      {/* Image Section */}
      <div className="w-1/2 flex  sm:hidden">
        <div
          className={`relative right-3 ${imagePosition} h-[320px] top-3 sm:h-[280px] md:h-[340px] lg:h-[400px] w-[500px]`}
        >
          <Image
            src="/images/trainer/home_image_1.png"
            alt="Fitness coach"
            className="w-[280px] h-[240px] sm:hidden"
            priority
            width={400}
            height={400}
          />
        </div>
      </div>
      <div className="w-[500px] mt-8 lg:mt-0 relative z-0 hidden sm:inline-block">
        <div className="relative md:top-3 lg:top-0 h-[400px] w-full">
          <Image
            src="/images/trainer/home_image_1.png"
            alt="Fitness coach"
            fill
            className="object-contain object-right"
            priority
          />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
