import React from "react";
import Image from "next/image";
import Button from "../shared/common/Button";

interface ContactConsultationProps {
  classes?: boolean;
}

const ContactConsultation: React.FC<ContactConsultationProps> = ({
  classes,
}) => {
  const words: string[] = ["TRAINING", "DEDICATION", "CONSISTENCY"];

  return (
    <div className="bg-[rgba(241,92,54,1)] p-6 rounded-lg relative overflow-hidden">
      <div
        className={`flex items-center px-6 ${
          classes ? "lg:px-12" : "lg:px-17"
        } bg-[url(/images/background_shapes/contactBorder.png)] bg-[length:100%_100%] bg-no-repeat bg-center`}
      >
        <div className="flex flex-col gap-4">
          <h1 className="text-[42px] font-bold">Get a free Consultation</h1>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry is standard dummy text
            ever since the 1500s, when an unknown printe
          </p>
          <div className="flex items-center gap-4 mt-4">
            <Button
              type="button"
              className="bg-[rgba(25,25,25,1)] text-[16px] font-semibold cursor-pointer p-4 px-10 rounded-[10px] text-white"
            >
              Email Us
            </Button>
            <Button
              type="button"
              className="border-[2px] py-3 rounded-[10px] text-[16px] cursor-pointer font-semibold px-10 text-black border-dashed border-[rgba(255,255,255,1)]"
            >
              Call Us
            </Button>
          </div>
        </div>

        <div
          className={`w-full ${classes ? "right-5" : ""} h-full relative top-6`}
        >
          <Image
            src="/images/trainer/contactWomanConsulation.png"
            alt="consultation woman"
            width={classes ? 300 : 350}
            height={classes ? 300 : 350}
            className="object-cover"
          />
          <div className="absolute -top-8 left-30 rotate-10 -translate-x-1/2">
            <div className="relative inline-block bg-white text-black px-4 py-3 rounded-xl shadow-md text-sm font-semibold">
              Hey, it is free for you!
              <div className="absolute right-6 -bottom-2 -translate-x-1/2 w-0 h-0 border-l-10 border-r-10 border-t-[12px] border-l-transparent border-r-transparent border-t-white"></div>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`absolute top-[350px] ${
          classes
            ? "right-[-565px] -rotate-[110deg]"
            : "right-[-580px] -rotate-[110deg]"
        } w-full  pointer-events-none z-50`}
      >
        {/* BACK STRIP */}
        <div className="relative w-full h-[40px] -rotate-16 left-15 bottom-10 bg-[#333946] flex items-center">
          <div className="animate-marquee whitespace-nowrap flex items-center">
            {Array(20)
              .fill(0)
              .map((_, i) => (
                <span
                  key={i}
                  className="mx-4 text-xs text-white font-bold tracking-widest flex gap-6 items-center"
                >
                  <div className="bg-[#F15C36] w-2 h-2 rounded-full" />
                  {words[i % words.length]}
                </span>
              ))}
          </div>
        </div>

        {/* FRONT STRIP */}
        <div className="relative w-full h-[40px] -rotate-8 left-15 bg-white flex items-center -mt-25">
          <div className="animate-marquee-reverse whitespace-nowrap flex items-center">
            {Array(20)
              .fill(0)
              .map((_, i) => (
                <span
                  key={i}
                  className="mx-4 text-xs text-black font-bold tracking-widest flex gap-6 items-center"
                >
                  <div className="bg-[#F15C36] w-2 h-2 rounded-full" />
                  {words[i % words.length]}
                </span>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactConsultation;
