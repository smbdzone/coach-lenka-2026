"use client";

import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { FC } from "react";
import ArrowRightSectionAnimated from "../shared/common/arrowRightAnimate/ArrowRightSectionAnimated";

interface ServiceDetailProps {
  title: string;
  highlight: string;
  imageSrc: string;
  badgeText?: string[];
  description: string[];
}

const ServiceDetail: FC<ServiceDetailProps> = ({
  title,
  highlight,
  imageSrc,

  description,
}) => {
  return (
    <section className="bg-[#272727] text-white pt-4 sm:pt-10  px-3 sm:px-15 flex  ">
      <div className="container mx-auto sm:px-3 lg:px-8">
        <div className="space-y-4 mb-3 sm:mb-8">
          <h1 className="text-[19px] md:text-[30px] lg:text-[40px] font-[700] leading-tight">
            {title} <br />{" "}
            <span className="text-[rgba(241,92,54,1)]">{highlight}</span>
          </h1>

          {/* Arrow indicators */}
          <ArrowRightSectionAnimated />
        </div>
        <div className="grid sm:grid-cols-2 gap-8  items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="space-y-4 text-gray-300 text-[12px] lg:text-lg leading-relaxed lg:max-w-xl">
              {description.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          {/* Right Content - App Preview */}
          <div className="relative flex justify-center ">
            <div className="relative">
              <Image
                src={imageSrc}
                alt={`${title} preview`}
                width={450}
                height={400}
                className="shadow-2xl rounded-lg"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceDetail;
