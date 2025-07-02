import React from "react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface FeatureCardProps {
  title: string;
  description: string;
  Icon: string;
  href?: string; // Optional prop for navigation
}

const SettingsCard: React.FC<FeatureCardProps> = ({
  title,
  description,
  Icon,
  href = "#", // Default to "#" if no href is provided
}) => {
  return (
    <Link
      href={href}
      className=" border border-white/20 hover:bg-gray-750 transition-colors cursor-pointer group rounded-lg p-6"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8  flex items-center justify-center">
              <Image
                src={Icon}
                alt={title}
                width={24}
                height={24}
                className="w-6 h-6 "
              />
            </div>
            <h3 className="text-white text-lg font-medium">{title}</h3>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
        </div>
        <div className="flex border rounded-full border-white/20 items-center justify-center w-7 h-7 ">
          <ArrowRight className="w-5 h-5 text-white " />
        </div>
      </div>
    </Link>
  );
};

export default SettingsCard;
