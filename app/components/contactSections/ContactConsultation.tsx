import React from "react";
import Image from "next/image";
import Link from "next/link";

interface ContactConsultationProps {
  classes?: boolean;
}

const ContactConsultation: React.FC<ContactConsultationProps> = ({
  classes,
}) => {
  const words: string[] = ["TRAINING", "DEDICATION", "CONSISTENCY"];

  return (
    <div className="bg-[rgba(241,92,54,1)] p-2 sm:p-6 rounded-lg relative overflow-hidden">
      <div
        className={`flex items-center px-2  sm:px-6 ${
          classes ? "lg:px-10 " : "lg:px-17"
        } bg-[url(/images/background_shapes/contactBorder.png)] bg-[length:100%_100%] bg-no-repeat bg-center`}
      >
        <div className="flex flex-col gap-1 sm:gap-2 xl:gap-2">
          <h1 className="text-[15px] sm:text-[27px] lg:text-[35px] xl:text-[42px] font-bold">
            Get a free Consultation
          </h1>
          <p className="text-[8px] sm:text-[12px] lg:text-[16px] xl:text-[18px] text-white">
            Not sure where to start? Book a free consultation and we&apos;ll
            talk through your goals and the plan that fits you best.
          </p>
          <div className="flex items-center  gap-3 xl:gap-4  sm:mt-2 xl:mt-4">
            {/* Both go to the contact page (email/phone details and form are there) */}
            <Link
              href="/contact"
              className="inline-block bg-[rgba(25,25,25,1)] text-[10px] sm:text-[16px]  sm:font-semibold cursor-pointer px-3 p-2 sm:p-4 sm:px-6 lg:px-10 rounded-[10px] text-white"
            >
              Email Us
            </Link>
            <Link
              href="/contact"
              className="inline-block border-[2px]  rounded-[10px] text-[10px] sm:text-[16px]  cursor-pointer sm:font-semibold px-3 p-1 sm:p-4  sm:px-6 lg:px-10 text-black border-dashed border-[rgba(255,255,255,1)]"
            >
              Call Us
            </Link>
          </div>
        </div>

        <div
          className={` w-full ${
            classes ? "sm:right-5 top-5 sm:top-0" : ""
          } h-full relative top-2 sm:top-9`}
        >
          <Image
            src="/images/trainer/contactWomanConsulation.png"
            alt="consultation woman"
            width={classes ? 300 : 350}
            height={classes ? 300 : 350}
            className="object-cover sm:inline-block hidden"
          />
          <Image
            src="/images/trainer/contactWomanConsulation.png"
            alt="consultation woman"
            width={350}
            height={350}
            className="h-[150px] sm:hidden  "
          />
          <div className="absolute -top-8 sm:left-30 rotate-10 hidden md:inline-block -translate-x-1/2">
            <div className="relative inline-block bg-white text-black lg:px-4 px-1 sm:px-3 lg:py-3 rounded-xl shadow-md text-[12px] lg:text-sm font-semibold">
              Hey, it is free for you!
              <div className="absolute right-6 -bottom-2 -translate-x-1/2 w-0 h-0 border-l-10 border-r-10 border-t-[12px] border-l-transparent border-r-transparent border-t-white"></div>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`absolute hidden md:inline-block top-[340px] lg:top-[350px] ${
          classes
            ? "right-[-565px] -rotate-[110deg]"
            : "right-[-530px] lg:right-[-580px] -rotate-[110deg]"
        } w-full  pointer-events-none z-50`}
      >
        {/* BACK STRIP */}
        <div className="relative w-full h-[25px] lg:h-[40px] -rotate-18 lg:-rotate-16 left-20 lg:left-15 bottom-10 bg-[#333946] flex items-center">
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
        <div className="relative w-full h-[25px] lg:h-[40px] -rotate-8 left-15 bg-white flex items-center -mt-25">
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
