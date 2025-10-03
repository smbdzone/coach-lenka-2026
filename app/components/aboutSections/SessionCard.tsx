"use client";
import { FC, useState } from "react";
import ArrowRightSectionAnimated from "../shared/common/arrowRightAnimate/ArrowRightSectionAnimated";
import BookingForm from "@/components/forms/BookingForm";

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
  const [showform, setShowform] = useState(false);
  return (
    <div className=" text-white sm:px-8 py-4 sm:py-10  lg:py-15 rounded-2xl  max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-2 sm:gap-8 items-center">
        {/* Left Section */}
        <div className="space-y-1 sm:space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-[19px] sm:text-[35px] lg:text-[48px] font-extrabold text-[rgba(241,92,54,1)]">
              {sessionNumber}
            </span>
            <span className="text-[19px] sm:text-[35px] lg:text-[48px]  font-extrabold">
              {sessionTitle}
            </span>
          </div>
          <ArrowRightSectionAnimated />
          <p className="text-gray-400 text-[12px] sm:text-[14px] lg:text-base leading-relaxed max-w-md">
            {description}
          </p>
        </div>
        {/* Right Section */}
        <div className="space-y-1 sm:text-center md:text-right">
          <h2 className="text-[15px] sm:text-[37px] lg:text-[50px] font-semibold">
            {duration}
          </h2>
          <p className="text-white text-[13px] sm:text-[21px] lg:text-[24px] font-medium">
            LOCATION: {location}
          </p>
          <div className="text-[15px] sm:text-[35px] lg:text-[48px] font-extrabold mb-1 sm:mb-4">
            {price}
          </div>
          <div className="flex justify-center md:justify-end">
            <button
              className="bg-[rgba(241,92,54,1)]  transition-colors text-white sm:px-5 px-3 text-[12px] sm:text-sm lg:px-8 py-3 rounded-full text-lg font-medium shadow"
              onClick={() => {
                setShowform(true);
              }}
              type="button"
            >
              Book Session
            </button>
          </div>
        </div>
      </div>
      {showform && (
        <BookingForm
          onClose={() => setShowform(false)}
          title={`${sessionNumber} ${sessionTitle}`} // e.g. "8 Sessions"
          sessions={`${sessionNumber} ${sessionTitle}`} // ✅ string not number
          price={String(price)}
          bookingType="session"
          // you don’t need time/day here, only in 1-session booking form
        />
      )}
    </div>
  );
};

export default SessionCard;
