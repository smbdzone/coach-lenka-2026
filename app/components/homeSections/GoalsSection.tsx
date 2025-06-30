import Link from "next/link";
import React from "react";
import Image from "next/image";

const GoalsSection = () => {
  return (
    <div className="flex flex-col lg:flex-row  gap-8">
      <div className="lg:w-1/2 left-10 bottom-1  relative h-[490px]">
        <div className="absolute top-0 left-0 w-[500px]  h-[500px] overflow-hidden rounded-full">
          <div className="absolute top-0 left-0 w-full h-[740px] overflow-visible">
            <Image
              src="/images/trainer/home_image_2.png"
              alt="Athletic woman holding kettlebell"
              width={470}
              height={630}
              className="relative  left-1/2 -translate-x-1/2 w-auto h-[770px] z-20"
            />
          </div>
        </div>

        <div className="absolute top-18 left-9 w-[430px] h-[430px] rounded-full  border-2 bg-[#333946] border-[#333946] z-10 pointer-events-none" />
      </div>

      <div className="relative">
        <div className="absolute -top-2 right-30 z-20">
          <Image
            src="/images/icons/aroowRightUp.png"
            alt=""
            width={20}
            height={20}
            className="w-5 h-5"
          />
        </div>
        <h2 className="text-4xl md:text-[50px] font-hanson font-bold mb-4">
          Reach your
          <br />
          body <span className="text-[#FF5733]">Goals</span>
        </h2>

        <p className="text-gray-300 mb-4 max-w-md">
          Personalized Training & Nutrition Plans Designed to Perfectly Align
          with Your Lifestyle, Fitness Goals, and Daily Routine for Sustainable
          Results.
        </p>
        <div className="space-y-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 ">
              <div className="relative">
                <Image
                  src="/images/icons/circle.png"
                  alt="Circle"
                  width={40}
                  height={40}
                />
                <Image
                  src="/images/icons/tick.png"
                  alt="Tick"
                  width={30}
                  height={30}
                  className="absolute -top-2 left-2"
                />
              </div>
            </div>
            <span>Certified Personal Trainer</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 ">
              <div className="relative">
                <Image
                  src="/images/icons/circle.png"
                  alt="Circle"
                  width={40}
                  height={40}
                />
                <Image
                  src="/images/icons/tick.png"
                  alt="Tick"
                  width={30}
                  height={30}
                  className="absolute  -top-2 left-2"
                />
              </div>
            </div>
            <span>Customized Workout & Diet Plans</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 ">
              <div className="relative">
                <Image
                  src="/images/icons/circle.png"
                  alt="Circle"
                  width={40}
                  height={40}
                />
                <Image
                  src="/images/icons/tick.png"
                  alt="Tick"
                  width={30}
                  height={30}
                  className="absolute -top-2 left-2"
                />
              </div>
            </div>
            <span>100+ Client Transformations</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 ">
              <div className="relative">
                <Image
                  src="/images/icons/circle.png"
                  alt="Circle"
                  width={40}
                  height={40}
                />
                <Image
                  src="/images/icons/tick.png"
                  alt="Tick"
                  width={30}
                  height={30}
                  className="absolute -top-2 left-2"
                />
              </div>
            </div>
            <span>Train Anytime, Anywhere</span>
          </div>
        </div>
        <Link
          href="/about/classes"
          className="inline-flex items-center gap-2 bg-transparent hover:bg-[#FF5733]/10 text-white border border-white rounded-full px-6 py-3 transition-all"
        >
          BOOK A FREE CONSULTATION
          <Image
            src="/images/icons/topRightCornerArrow.png"
            alt=""
            width={15}
            height={15}
          />
        </Link>
        <div className="relative right-4 mt-1">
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
