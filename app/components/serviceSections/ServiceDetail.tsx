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
    <section className="bg-[#272727] text-white pt-10 pb-5 px-15 flex  ">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="space-y-4 mb-8">
          <h1 className="text-4xl md:text-5xl lg:text-[40px] font-[700] leading-tight">
            {title} <br />{" "}
            <span className="text-[rgba(241,92,54,1)]">{highlight}</span>
          </h1>

          {/* Arrow indicators */}
          <ArrowRightSectionAnimated />
        </div>
        <div className="grid lg:grid-cols-2 gap-8  items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="space-y-4 text-gray-300 text-lg leading-relaxed max-w-xl">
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
