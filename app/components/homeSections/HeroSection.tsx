import React from "react";
import Image from "next/image";

const HeroSection = () => {
  return (
    <div className="container mx-auto px-4  pt-10 lg:pt-7 flex flex-col  lg:flex-row items-center">
      <div className="lg:w-1/2 z-10">
        <h1 className="text-4xl md:text-6xl lg:text-[58px] relative bottom-4 font-extrabold leading-tight tracking-wider">
          UNLEASH
          <br />
          YOUR
          <br />
          INNER
          <br />
          STRENGTH <span className="text-yellow-400">💪</span>
        </h1>
      </div>
      <div className="w-[500px] mt-8 lg:mt-0 relative z-0">
        <div className="relative h-[400px] w-full">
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
