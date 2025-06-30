"use client";
import { FC } from "react";
import ArrowRightSectionAnimated from "../shared/common/arrowRightAnimate/ArrowRightSectionAnimated";

type SessionCardProps = {
  sessionNumber?: number;
  sessionTitle?: string;
  duration?: string;
  location?: string;
  price?: number | string;
  description?: string;
  onBook?: () => void;
};

const SessionCard: FC<SessionCardProps> = ({
  sessionNumber,
  sessionTitle,
  duration,
  location,
  price,
  description,
  onBook,
}) => {
  return (
    <div className=" text-white px-8 py-15 rounded-2xl  max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        {/* Left Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-[48px] font-extrabold text-orange-500">
              {sessionNumber}
            </span>
            <span className="text-[48px] font-extrabold">{sessionTitle}</span>
          </div>
          <ArrowRightSectionAnimated />
          <p className="text-gray-400 text-base leading-relaxed max-w-md">
            {description}
          </p>
        </div>
        {/* Right Section */}
        <div className="space-y-2 text-center md:text-right">
          <h2 className="text-[50px] font-semibold">{duration}</h2>
          <p className="text-white text-[24px] font-medium">
            LOCATION: {location}
          </p>
          <div className="text-[48px] font-extrabold mb-4">{price}</div>
          <button
            className="bg-orange-500 hover:bg-orange-600 transition-colors text-white px-8 py-3 rounded-full text-lg font-medium shadow"
            onClick={onBook}
            type="button"
          >
            Book Session
          </button>
        </div>
      </div>
    </div>
  );
};

export default SessionCard;
