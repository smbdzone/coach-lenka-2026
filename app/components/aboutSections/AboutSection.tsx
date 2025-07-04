"use client";
import React, { useState } from "react";
import Image from "next/image";

const aboutList: string[] = [
  "European Certified Personal Trainer / REPs UAE",
  "Powerlifter️ - 52kg IPF",
  "Strength Coach",
];

const words: string[] = ["TRAINING", "DEDICATION", "CONSISTENCY"];

const AboutSection: React.FC = () => {
  const [openAbout, setOpenAbout] = useState(false);

  return (
    <div>
      <div
        style={{
          backgroundImage: `url(${
            openAbout
              ? "images/background_shapes/about_border.png"
              : "images/background_shapes/about_border-Sm.png"
          })`,
        }}
        className={`bg-center bg-no-repeat hidden sm:block bg-[length:100%_100%] ${
          openAbout ? "max-h-[480px] lg:max-h-[520px]" : ""
        }`}
      >
        <div className="lg:px-15 px-7 py-1 gap-4">
          {!openAbout && (
            <div className="flex items-center justify-between relative z-10">
              <h1 className="text-[44px] font-extrabold">About Me</h1>
              <Image
                src="/images/icons/vectorDown.png"
                alt="expand"
                width={24}
                height={12}
                className="w-6 h-3 cursor-pointer"
                onClick={() => setOpenAbout(true)}
              />
            </div>
          )}

          {openAbout && (
            <div className="z-10 flex  relative flex-row ">
              <div className="absolute top-6 -right-2">
                <Image
                  src="/images/icons/vectorUp.png"
                  alt="collapse"
                  width={24}
                  height={12}
                  className="w-6 h-3 cursor-pointer"
                  onClick={() => setOpenAbout(false)}
                />
              </div>

              {/* Text content */}
              <div className="flex flex-col gap-4 mt-7 lg:mt-15 lg:w-1/2 z-10">
                <h1 className="text-[35px] lg:text-[44px] font-extrabold">
                  About Me
                </h1>
                <div>
                  <h3 className="text-[22px] lg:text-[27.48px]">
                    Hi, I’m Lenka. Your Fitness Coach! 👋
                  </h3>
                  <p className="text-[17.59px] text-white/50">
                    With over{" "}
                    <span className="font-semibold">
                      10 years of experience
                    </span>
                    , I specialize in helping clients achieve their goals
                    through personalized fitness plans.
                  </p>
                </div>
                <ul className="text-[17.59px] text-white space-x-2 lg:space-y-4">
                  {aboutList.map((item, i) => (
                    <li className="flex items-center gap-2" key={item}>
                      <div className="w-10 h-10 relative">
                        <Image
                          src="/images/icons/circle.png"
                          alt="circle"
                          width={40}
                          height={40}
                        />
                        <Image
                          src="/images/icons/whiteTick.png"
                          alt="tick"
                          width={25}
                          height={25}
                          className="absolute -top-1 left-3"
                        />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Image Section */}
              <div className="relative w-full lg:w-1/2 lg:-top-1 top-10 left-4 -ml-15 -z-10">
                <Image
                  src="/images/trainer/home_image_3.png"
                  alt="about image"
                  width={500}
                  height={550}
                  className="lg:w-[500px] max-h-[400px] w-[600px] lg:object-cover lg:object-top lg:max-h-[550px]"
                />
              </div>

              {/* Animated Strips */}
              <div className="absolute hidden lg:inline-block top-[330px] right-[-600px] w-full -rotate-[50deg] lg:-rotate-[35deg] pointer-events-none z-50">
                {/* BACK STRIP */}
                <div className="relative w-full h-[30px] -rotate-6 bottom-10 bg-[#333946] flex items-center">
                  <div className="animate-marquee whitespace-nowrap flex items-center">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <span
                        key={`back-strip-${i}`}
                        className="mx-4 text-xs text-white tracking-widest flex gap-6 items-center"
                      >
                        <div className="bg-[#F15C36] w-1 h-1 rounded-full" />
                        {words[i % words.length]}
                      </span>
                    ))}
                  </div>
                </div>

                {/* FRONT STRIP */}
                <div className="relative w-full h-[30px] rotate-5 bg-white flex items-center -mt-10">
                  <div className="animate-marquee-reverse whitespace-nowrap flex items-center">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <span
                        key={`front-strip-${i}`}
                        className="mx-4 text-xs text-black tracking-widest flex gap-6 items-center"
                      >
                        <div className="bg-[#F15C36] w-1 h-1 rounded-full" />
                        {words[i % words.length]}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div
        className={`
        border-2 border-dashed block sm:hidden border-black rounded transition-all duration-500
        ${openAbout ? "max-h-[1200px] md:max-h-[520px]" : ""}
        bg-none 
      `}
      >
        <div className="px-3 sm:px-8 py-1 sm:py-6 gap-4 max-w-7xl mx-auto">
          {/* Collapsed */}
          {!openAbout && (
            <div className="flex items-center justify-between relative z-10">
              <h1 className="text-[19px] sm:text-[44px] font-extrabold">
                About Me
              </h1>
              <Image
                src="/images/icons/vectorDown.png"
                alt="expand"
                width={24}
                height={12}
                className=" sm:w-6 sm:h-3 w-4 h-2 cursor-pointer"
                onClick={() => setOpenAbout(true)}
              />
            </div>
          )}

          {/* Expanded */}
          {openAbout && (
            <div className="relative z-10 flex flex-col lg:flex-row sm:gap-6">
              {/* Collapse Button */}
              <div className="absolute top-6 right-1 lg:top-6 lg:-right-2 z-50">
                <Image
                  src="/images/icons/vectorUp.png"
                  alt="collapse"
                  width={24}
                  height={12}
                  className=" sm:w-6 sm:h-3 w-4 h-2 cursor-pointer"
                  onClick={() => setOpenAbout(false)}
                />
              </div>

              {/* Text Column */}
              <div className="flex flex-col gap-4 mt-4 lg:w-1/2 z-10">
                <h1 className="text-[19px] sm:text-[44px] font-extrabold">
                  About Me
                </h1>
                <div>
                  <h3 className="text-[15px] sm:text-[27px]">
                    Hi, I’m Lenka. Your Fitness Coach! 👋
                  </h3>
                  <p className="text-[15px] sm:text-[17px] text-white/50">
                    With over{" "}
                    <span className="font-semibold">
                      10 years of experience
                    </span>
                    , I specialize in helping clients achieve their goals
                    through personalized fitness plans.
                  </p>
                </div>

                <ul className="text-[12px] sm:text-[17px] text-white space-y-1">
                  {aboutList.map((item) => (
                    <li className="flex items-center gap-1" key={item}>
                      {/* Icon wrapper */}
                      <div className="relative w-10 h-10 flex items-center justify-center shrink-0">
                        <Image
                          src="/images/icons/circle.png"
                          alt="circle"
                          width={40}
                          height={40}
                          className="w-7 h-7"
                        />
                        <Image
                          src="/images/icons/whiteTick.png"
                          alt="tick"
                          width={24}
                          height={24}
                          className="absolute bottom-4 left-3 w-6 h-6"
                        />
                      </div>

                      {/* Text content */}
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Image Column */}
              <div className="relative top-8 sm:top-0 w-full lg:w-1/2 flex justify-center">
                <Image
                  src="/images/trainer/home_image_3.png"
                  alt="about image"
                  width={500}
                  height={550}
                  className="max-w-[300px] sm:max-w-[400px] md:max-w-[500px] w-full  object-cover object-top"
                />
              </div>

              {/* Strips (only on md and up) */}
              <div className="absolute top-[90%] left-1/2 -translate-x-1/2 w-[150vw] -rotate-[35deg] pointer-events-none z-50">
                {/* Back Strip */}
                <div className="relative w-full h-[30px] -rotate-6 bg-[#333946] flex items-center">
                  <div className="animate-marquee whitespace-nowrap flex items-center">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <span
                        key={`back-strip-${i}`}
                        className="mx-4 text-xs text-white tracking-widest flex gap-6 items-center"
                      >
                        <div className="bg-[#F15C36] w-1 h-1 rounded-full" />
                        {words[i % words.length]}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Front Strip */}
                <div className="relative w-full h-[30px] rotate-5 bg-white flex items-center -mt-6">
                  <div className="animate-marquee-reverse whitespace-nowrap flex items-center">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <span
                        key={`front-strip-${i}`}
                        className="mx-4 text-xs text-black tracking-widest flex gap-6 items-center"
                      >
                        <div className="bg-[#F15C36] w-1 h-1 rounded-full" />
                        {words[i % words.length]}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
