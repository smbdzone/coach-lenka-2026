import React from "react";
import Image from "next/image";

const ContactHaveQuestion: React.FC = () => {
  const words: string[] = ["TRAINING", "DEDICATION", "CONSISTENCY"];

  return (
    <div className="flex relative px-3 sm:px-6 mt-3 sm:mt-6 lg:px-12 flex-row items-center lg:mt-10 xl:mt-10">
      {/* ANIMATED STRIPS - placed behind image using lower z-index and adjusted top */}
      <div className="absolute top-[75px] sm:top-[250px] right-[-250px] sm:right-[-270px] lg:top-[250px] lg:right-[-500px] xl:right-[-580px] w-full -rotate-[35deg] pointer-events-none z-10">
        {/* BACK STRIP */}
        <div className="relative w-full h-[15px] sm:h-[25px] lg:h-[30px] -rotate-3 -left-55 sm:-left-50 bg-[#333946] flex items-center">
          <div className="animate-marquee whitespace-nowrap flex items-center">
            {Array(20)
              .fill(0)
              .map((_, i) => (
                <span
                  key={i}
                  className="mx-4 text-[8px] sm:text-xs text-white font-bold tracking-widest flex gap-6 items-center"
                >
                  <div className="bg-[#F15C36] sm:w-2 sm:h-2 w-1 h-1 rounded-full" />{" "}
                  {words[i % words.length]}
                </span>
              ))}
          </div>
        </div>

        {/* FRONT STRIP */}
        <div className="relative w-full   h-[15px] sm:h-[25px]  lg:h-[30px] rotate-11 -left-12 sm:left-20 lg:left-15 bg-white flex items-center">
          <div className="animate-marquee-reverse whitespace-nowrap flex items-center">
            {Array(20)
              .fill(0)
              .map((_, i) => (
                <span
                  key={i}
                  className="mx-4 text-[8px] sm:text-xs text-black font-bold tracking-widest flex gap-6 items-center"
                >
                  <div className="bg-[#F15C36] sm:w-2 sm:h-2 w-1 h-1 rounded-full" />{" "}
                  {words[i % words.length]}
                </span>
              ))}
          </div>
        </div>
      </div>

      {/* TEXT SECTION */}
      <div className="pb-5 sm:pb-15 lg:pb-20  sm:px-4 z-20">
        <h1 className="text-[15px] sm:text-[25px]  lg:text-[35px] xlg:text-[40px] font-[600] text-white">
          <span className="text-[#F15C36]">Have Questions</span> or want to get
          in touch with us?
        </h1>
        <div className="flex items-center w-[100px] sm:w-[200px] h-[25px] sm:h-[35px] lg:h-[45px] justify-around mt-2 sm:mt-4 p-1 sm:p-2 border-y border-white/25">
          {[1, 2, 3].map((_, index) => (
            <Image
              key={index}
              src="/images/icons/angleRight.png"
              alt="angle right"
              height={16}
              width={16}
              className="lg:w-4 sm:w-3 h-2 w-2 sm:h-3 lg:h-4 object-contain text-white"
            />
          ))}
        </div>
        <p className="text-[10px] sm:text-[14px] lg:text-[16px] xlg:text-[18px] text-[rgba(255,255,255,1)] mt-2 sm:mt-4">
          We’d love to hear from you! Feel free to reach out through any of the
          following methods.
        </p>
      </div>

      {/* IMAGE SECTION */}
      <div className="w-full h-[180px] sm:h-[270px] lg:top-4 lg:w-[900px] xlg:w-[940px] z-30 lg:h-[380px] xl:h-[380px] relative">
        <Image
          src="/images/trainer/contact_image_1.png"
          alt="Contact Have Question"
          className="w-full h-full lg:object-contain object-center "
          width={900}
          height={400}
        />
      </div>
    </div>
  );
};

export default ContactHaveQuestion;
