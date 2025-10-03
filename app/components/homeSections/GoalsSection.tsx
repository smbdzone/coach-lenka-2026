"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Image from "next/image";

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

const GoalsSection = () => {
  const width = useWindowWidth();

  const isSmallTablet = width > 374 && width < 630;

  return (
    <div className="flex flex-col md:flex-row sm:gap-40 gap-5 md:gap-10 pb-3">
      <div className="w-full sm:inline-block hidden  md:w-1/2 sm:-right-10 md:left-0  lg:left-5 bottom-1  relative h-[370px] sm:h-[400px] lg:h-[490px]">
        <div
          className={`absolute top-0 ${
            isSmallTablet ? "left-10" : ""
          } sm:left-10 md:-left-10 sm:w-[370px] lg:w-[500px] w-[300px] h-[350px]  sm:h-[500px] overflow-hidden rounded-full`}
        >
          <div className="absolute top-0 -left-4 w-full h-[470px]  lg:h-[740px] overflow-visible">
            <Image
              src="/images/trainer/home_image_2.png"
              alt="Athletic woman holding kettlebell"
              width={470}
              height={630}
              className="relative left-39 sm:left-50 md:left-50  lg:left-1/2 -translate-x-1/2 w-auto h-[500px] sm:h-[770px] z-20"
            />
          </div>
        </div>

        <div
          className={`absolute ${
            isSmallTablet ? "left-15" : "left-5"
          } top-25  sm:left-10 md:-left-5  md:top-40 lg:top-18 lg:left-0 w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] md:w-[340px] md:h-[340px]  lg:w-[430px] lg:h-[430px]  rounded-full  border-2 bg-[#333946] border-[#333946] z-10 pointer-events-none`}
        />
      </div>
      <div className="relative">
        {/* <div className="absolute -top-2  md:left-60 left-50 z-20">
          <Image
            src="/images/icons/aroowRightUp.png"
            alt=""
            width={20}
            height={20}
            className="w-5 h-5"
          />
        </div> */}
        <h2 className="text-[19px] sm:text-4xl md:text-[44px] lg:text-[50px] font-hanson font-bold mb-2 sm:mb-4">
          Reach your
          <br />
          body <span className="text-[#FF5733]">Goals</span>
        </h2>
        <div className="w-full sm:hidden  md:w-1/2 sm:-right-10 md:left-0  lg:left-5 bottom-1  relative h-[370px] sm:h-[400px] lg:h-[490px]">
          <div
            className={`absolute top-0 ${
              isSmallTablet ? "left-10" : ""
            } sm:left-10 md:-left-10 sm:w-[370px] lg:w-[500px] w-[300px] h-[350px]  sm:h-[500px] overflow-hidden rounded-full`}
          >
            <div className="absolute top-0 -left-4 w-full h-[470px]  lg:h-[740px] overflow-visible">
              <Image
                src="/images/trainer/home_image_2.png"
                alt="Athletic woman holding kettlebell"
                width={470}
                height={630}
                className="relative left-39 sm:left-50 md:left-50  lg:left-1/2 -translate-x-1/2 w-auto h-[500px] sm:h-[770px] z-20"
              />
            </div>
          </div>

          <div
            className={`absolute ${
              isSmallTablet ? "left-15" : "left-5"
            } top-25  sm:left-10 md:-left-5  md:top-40 lg:top-18 lg:left-0 w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] md:w-[340px] md:h-[340px]  lg:w-[430px] lg:h-[430px]  rounded-full  border-2 bg-[#333946] border-[#333946] z-10 pointer-events-none`}
          />
        </div>

        <p className="text-gray-300 text-[15px] sm:text-[20px] mb-4 max-w-md">
          Personalized Training & Nutrition Plans Designed to Perfectly Align
          with Your Lifestyle, Fitness Goals, and Daily Routine for Sustainable
          Results.
        </p>
        <div className="space-y-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="sm:w-10 sm:h-10 w-8 h-8 ">
              <div className="relative">
                <Image
                  src="/images/icons/circle.png"
                  alt="Circle"
                  width={40}
                  height={40}
                  className="w-7 h-7 sm:w-10 sm:h-10 "
                />
                <Image
                  src="/images/icons/tick.png"
                  alt="Tick"
                  width={30}
                  height={30}
                  className="absolute -top-1.5 sm:-top-2 w-6 h-6 sm:w-8 sm:h-8 left-2"
                />
              </div>
            </div>
            <span className="text-[15px] sm:text-[20px]">
              Certified Personal Trainer
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="sm:w-10 sm:h-10 w-8 h-8 ">
              <div className="relative">
                <Image
                  src="/images/icons/circle.png"
                  alt="Circle"
                  width={40}
                  height={40}
                  className="w-7 h-7 sm:w-10 sm:h-10 "
                />
                <Image
                  src="/images/icons/tick.png"
                  alt="Tick"
                  width={30}
                  height={30}
                  className="absolute -top-1.5 sm:-top-2 w-6 h-6 sm:w-8 sm:h-8 left-2"
                />
              </div>
            </div>
            <span className="text-[15px] sm:text-[20px]">
              Customized Workout & Diet Plans
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="sm:w-10 sm:h-10 w-8 h-8  ">
              <div className="relative">
                <Image
                  src="/images/icons/circle.png"
                  alt="Circle"
                  width={40}
                  height={40}
                  className="w-7 h-7 sm:w-10 sm:h-10 "
                />
                <Image
                  src="/images/icons/tick.png"
                  alt="Tick"
                  width={30}
                  height={30}
                  className="absolute -top-1.5 sm:-top-2 w-6 h-6 sm:w-8 sm:h-8 left-2"
                />
              </div>
            </div>
            <span className="text-[15px] sm:text-[20px]">
              100+ Client Transformations
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="sm:w-10 sm:h-10 w-8 h-8  ">
              <div className="relative">
                <Image
                  src="/images/icons/circle.png"
                  alt="Circle"
                  width={40}
                  height={40}
                  className="w-7 h-7 sm:w-10 sm:h-10 "
                />
                <Image
                  src="/images/icons/tick.png"
                  alt="Tick"
                  width={30}
                  height={30}
                  className="absolute -top-1.5 sm:-top-2 w-6 h-6 sm:w-8 sm:h-8 left-2"
                />
              </div>
            </div>
            <span className="text-[15px] sm:text-[20px]">
              Train Anytime, Anywhere
            </span>
          </div>
        </div>
        <div className="flex items-center justify-center sm:justify-start gap-3 sm:gap-6 mt-4">
          <Link
            href="/service/classes"
            className="inline-flex items-center text-[12px] gap-2 bg-transparent hover:bg-[#FF5733]/10 text-white border border-white rounded-full px-3 sm:px-6 py-3 transition-all"
          >
            BOOK A FREE CONSULTATION
            <Image
              src="/images/icons/topRightCornerArrow.png"
              alt=""
              width={15}
              height={15}
              className="w-3 h-3 sm:w-4 sm:h-4 "
            />
          </Link>
        </div>

        <div className="relative right-4 hidden  mt-1">
          <Image
            src="/images/icons/aroowRightDown.png"
            alt="right corner arrow"
            width={20}
            height={20}
            className="w-5 h-5"
          />
        </div>
      </div>
    </div>
  );
};

export default GoalsSection;
