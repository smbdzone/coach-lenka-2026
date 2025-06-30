import AboutSection from "@/app/components/AboutSections/AboutSection";
import React from "react";
import Image from "next/image";
import ContactConsultation from "@/app/components/contactSections/ContactConsultation";
import ArrowRightSectionAnimated from "@/app/components/shared/common/arrowRightAnimate/ArrowRightSectionAnimated";
const aboutList: string[] = [
  "European Certified Personal Trainer / REPs UAE",
  "Powerlifter️ - 52kg IPF",
  "Strength Coach",
];
const words: string[] = ["TRAINING", "DEDICATION", "CONSISTENCY"];
const AboutLenka: React.FC = () => {
  return (
    <section className=" py-10 overflow-hidden px-9 bg-[#272727]    ">
      <div className=" pl-4">
        <h1 className="text-[44px] font-extrabold">About Me</h1>
        <ArrowRightSectionAnimated />
      </div>
      <div className=" overflow-hidden w-screen  rounded-lg px-5 ">
        <div className="z-10 flex flex-col  relative lg:flex-row ">
          {/* Text content */}

          <div className="flex flex-col gap-4 mt-10 lg:w-1/2 z-10">
            <div className="mb-4">
              <h3 className="text-[27.48px] pb-1">
                Hi, I’m Lenka. Your Fitness Coach! 👋
              </h3>
              <p className="text-[17px] text-normal text-white/50">
                With over{" "}
                <span className="font-semibold">10 years of experience</span>, I
                specialize in helping clients <br /> achieve their goals through
                personalized fitness plans.
              </p>
            </div>
            <ul className="text-[17.59px] text-white space-y-4">
              {aboutList.map((item, i) => (
                <li className="flex items-center gap-2" key={item}>
                  <div className="w-10 h-10 relative">
                    <Image
                      src="/images/icons/circle.png"
                      alt="circle"
                      width={32}
                      height={32}
                      className="w-8 h-8"
                    />
                    <Image
                      src="/images/icons/whiteTick.png"
                      alt="tick"
                      width={24}
                      height={24}
                      className="absolute -top-1 left-2 w-6 h-6"
                    />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Image Section */}
          <div className="relative w-full lg:w-1/2  left-4 -z-10">
            <Image
              src="/images/trainer/home_image_3.png"
              alt="about image"
              width={500}
              height={550}
              className="w-[400px] h-full object-cover object-top max-h-[450px]"
            />
          </div>

          {/* Animated Strips */}
          <div className="absolute top-[350px] right-[-430px] w-full -rotate-[35deg] pointer-events-none z-50">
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
      </div>

      <div className="mt-80 pb-10">
        <ContactConsultation />
      </div>
    </section>
  );
};

export default AboutLenka;
