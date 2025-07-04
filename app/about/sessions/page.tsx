"use client";
import SessionCard from "@/app/components/aboutSections/SessionCard";
import React from "react";

interface sessionsProps {
  sessionNumber: number;
  sessionTitle: string;
  duration: string;
  location: string;
  price: string;
  description: string;
  onBook?: () => void;
}

const page = () => {
  const sessions: sessionsProps[] = [
    {
      sessionNumber: 1,
      sessionTitle: "Sessions",
      duration: "1 HOUR",
      location: "IN PERSON (DUBAI) / ONLINE",
      price: "AED 250",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
    {
      sessionNumber: 8,
      sessionTitle: "Sessions",
      duration: "1 HOUR",
      location: "IN PERSON (DUBAI) / ONLINE",
      price: "AED 1,520",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
    {
      sessionNumber: 12,
      sessionTitle: "Sessions",
      duration: "1 HOUR",
      location: "IN PERSON (DUBAI) / ONLINE",
      price: "AED 2,210",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
    {
      sessionNumber: 16,
      sessionTitle: "Sessions",
      duration: "1 HOUR",
      location: "IN PERSON (DUBAI) / ONLINE",
      price: "AED 2,280",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
  ];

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
              onBook={() => alert(`Booking ${session.sessionTitle}`)}
            />
          </div>
        ))}
      </section>
    </div>
  );
};

export default page;
