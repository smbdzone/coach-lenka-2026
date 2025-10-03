"use client";
import SessionCard from "@/app/components/aboutSections/SessionCard";
import React from "react";
import { sessions } from "@/app/data/sessions";

const page = () => {
  return (
    <div className="bg-[#272727] text-white">
      <section className="w-full ">
        {sessions.map((session) => (
          <div
            key={session.sessionNumber}
            className={`relative  sm:py-12 ${
              session.sessionNumber === 12 ? "bg-[#191919]" : ""
            } ${
              session.sessionNumber === 16
                ? "px-3 sm:px-4"
                : "bg-[url('/images/background_shapes/sessionBorderBottom.png')] bg-cover bg-bottom bg-no-repeat px-3 sm:px-4 min-h-[300px] xl:min-h-[380px]"
            }`}
          >
            {/* session card */}
            <SessionCard
              sessionNumber={session.sessionNumber}
              sessionTitle={session.sessionTitle}
              duration={session.duration}
              location={session.location}
              price={session.price}
              description={session.description}
            />
          </div>
        ))}
      </section>
    </div>
  );
};

export default page;
