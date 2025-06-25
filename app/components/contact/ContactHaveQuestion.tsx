import React from "react";

const ContactHaveQuestion: React.FC = () => {
  const words: string[] = ["TRAINING", "DEDICATION", "CONSISTENCY"];
  return (
    <div className="flex flex-col relative px-6 lg:px-12   lg:flex-row items-center  mt-10 ">
      <div className="absolute top-[250px] right-[-650px] w-full -rotate-[35deg] pointer-events-none z-10">
        {/* BACK STRIP */}
        <div className="relative w-full h-[40px] -rotate-3 -left-50 bg-[#333946] flex items-center">
          <div className="animate-marquee whitespace-nowrap flex items-center">
            {Array(20)
              .fill(0)
              .map((_, i) => (
                <span
                  key={i}
                  className="mx-4 text-xs text-white  font-bold tracking-widest flex gap-6 items-center"
                >
                  <div className="bg-[#F15C36] w-2 h-2 rounded-full" />{" "}
                  {words[i % words.length]}
                </span>
              ))}
          </div>
        </div>

        {/* FRONT STRIP */}
        <div className="relative w-full h-[40px] rotate-11  left-15 bg-white flex items-center ">
          <div className="animate-marquee-reverse whitespace-nowrap flex items-center">
            {Array(20)
              .fill(0)
              .map((_, i) => (
                <span
                  key={i}
                  className="mx-4 text-xs text-black  font-bold tracking-widest flex gap-6 items-center"
                >
                  <div className="bg-[#F15C36] w-2 h-2 rounded-full" />{" "}
                  {words[i % words.length]}
                </span>
              ))}
          </div>
        </div>
      </div>
      <div className="pb-20 px-4 z-10">
        <h1 className="text-[32px] lg:text-[44px] font-semibold text-white">
          <span className="text-[#F15C36]">Have Questions</span> or want to get
          in touch with us?
        </h1>
        <div className="flex items-center w-[200px] h-[45px] justify-around mt-4 p-2 border-y border-white/25">
          {[1, 2, 3].map((_, index) => (
            <img key={index} src="/contact/angleRight.png" alt="angle right" />
          ))}
        </div>
        <p className="text-[18px] lg:text-[18px] text-white mt-4">
          We’d love to hear from you! Feel free to reach out through any of the
          following methods.
        </p>
      </div>
      {/* STRIPS should be ABOVE the image */}

      {/* IMAGE below the strips now */}
      <div className="w-full lg:w-[900px] z-40 h-[400px]  relative  ">
        <img
          src="/contact/woman 3.png"
          alt="Contact Have Question"
          className="w-full h-full object-cover  z-40 "
        />
      </div>
    </div>
  );
};

export default ContactHaveQuestion;
