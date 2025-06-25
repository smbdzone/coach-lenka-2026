"use client";
import React, { FC, useState } from "react";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import ContactConsultation from "@/app/components/contact/ContactConsultation";
import ArrowRightSectionAnimated from "@/app/components/customResusableComponents.jsx/ArrowRightSectionAnimated";

interface Class {
  id: number;
  title: string;
  images: string[];
}

interface ClassDetailCardProps {
  id: number;
}

const ClassDetailCard: FC<ClassDetailCardProps> = ({ id }) => {
  const classes: Class[] = [
    {
      id: 1,
      title: "Strength Power Training",
      images: ["/classes/strength.png", "/classes/strength2.png"],
    },
    {
      id: 2,
      title: "Weight Loss",
      images: ["/classes/weightLoose1.png", "/classes/weightLoose.png"],
    },
    {
      id: 3,
      title: "Functional Training",
      images: [
        "/classes/functionalTrainnning2.png",
        "/classes/functionalTrainning.png",
      ],
    },
    {
      id: 4,
      title: "Online Training",
      images: ["/classes/onlineClasses.png", "/classes/onlineTrainning2.png"],
    },
  ];

  const classData = classes.find((cls) => cls.id === id);

  if (!classData) {
    return <div className="text-white p-8">Class not found.</div>;
  }

  const packages = [
    "1 Sessions - AED 250",
    "8 Sessions - AED 1520",
    "12 Sessions - AED 2210",
    "16 Sessions - AED 2580",
  ];

  const timeSlots = ["12PM - 4PM", "9AM - 12PM", "7AM - 9AM", "6AM - 7AM"];

  const [selectedPackage, setSelectedPackage] = useState(packages[0]);
  const [selectedTime, setSelectedTime] = useState(timeSlots[0]);
  const [packageDropdownOpen, setPackageDropdownOpen] = useState(false);
  const [timeDropdownOpen, setTimeDropdownOpen] = useState(false);

  const [mainTitle, ...restTitle] = classData.title.split(" ");

  // Dynamic details for session packages
  const packageDetails: Record<
    string,
    { duration: string; description: string; description2: string }
  > = {
    "1": {
      duration: "1 Hour",
      description:
        "This single session is perfect for those who want to try out the training experience or get a quick, personalized workout. You'll receive guidance on form, technique, and a focused routine tailored to your goals. Ideal for beginners or anyone needing a refresher or expert advice before committing to a longer plan.",
      description2:
        "We’ll focus on your specific needs — whether that’s mobility, posture correction, or a strong calorie burn. You’ll walk away with clarity on how to train smarter, even after just one session. ",
    },
    "8": {
      duration: "8 Sessions",
      description:
        "The 8-session package is a great way to kickstart your fitness journey. Over the course of 8 sessions, you'll establish foundational techniques, build consistency, and begin to see measurable progress. Perfect for those looking to tone, increase strength, or start forming healthy habits with professional support.",
      description2:
        "Each workout is carefully programmed for progression, so you steadily improve with every session. You’ll also receive feedback and lifestyle tips to stay on track between workouts.",
    },
    "12": {
      duration: "12 Sessions",
      description:
        "With 12 sessions, you'll benefit from structured programming tailored to your individual goals. Whether you're aiming for weight loss, muscle gain, or improved endurance, this plan offers enough time to build momentum, refine technique, and elevate your performance.",
      description2:
        "Your coach will track your progress, adjust plans as needed, and keep you accountable throughout. This is where habits begin to stick, and real physical change becomes visible.",
    },
    "16": {
      duration: "16 Sessions",
      description:
        "This comprehensive 16-session package is designed for full transformation. You’ll work closely with the coach across all areas — strength training, mobility, endurance, and nutrition guidance. Ideal for those committed to serious results, this program emphasizes long-term consistency, progress tracking, and holistic improvement both physically and mentally.",
      description2:
        "Expect deep personalization, regular assessments, and full support in and out of the gym. From weekly plans to mindset coaching, every aspect is built for sustainable change.",
    },
  };

  // Extract session count from selectedPackage string
  const selectedSessionCount = selectedPackage.split(" ")[0];
  const currentDetails = packageDetails[selectedSessionCount] || {};

  const handlePackageSelection = (pkg: string) => {
    setSelectedPackage(pkg);
    if (pkg === packages[0]) setSelectedTime(timeSlots[0]);
    else if (pkg === packages[1]) setSelectedTime(timeSlots[1]);
    else if (pkg === packages[2]) setSelectedTime(timeSlots[2]);
    else if (pkg === packages[3]) setSelectedTime(timeSlots[3]);
    setPackageDropdownOpen(false);
  };

  const handleTimeSelection = (time: string) => {
    setSelectedTime(time);
    if (time === timeSlots[0]) setSelectedPackage(packages[0]);
    else if (time === timeSlots[1]) setSelectedPackage(packages[1]);
    else if (time === timeSlots[2]) setSelectedPackage(packages[2]);
    else if (time === timeSlots[3]) setSelectedPackage(packages[3]);
    setTimeDropdownOpen(false);
  };

  return (
    <div className="bg-[#272727] min-h-screen p-8">
      <div className="max-w-9xl">
        <div className="mb-10 px-10">
          <h1 className="text-5xl lg:text-[48px] font-bold leading-tight mb-2">
            <span className="text-white">{mainTitle}</span>
            <br />
            <span className="text-[rgba(241,92,54,1)]">
              {restTitle.join(" ")}
            </span>
          </h1>
          <ArrowRightSectionAnimated />
        </div>

        <div className="grid px-10 grid-cols-1 lg:grid-cols-2 gap-25 items-start">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Dropdowns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Package */}
              <div className="relative">
                <button
                  onClick={() => setPackageDropdownOpen(!packageDropdownOpen)}
                  className="w-full bg-[#191919] cursor-pointer text-white px-4 py-3 rounded-lg flex justify-between items-center"
                >
                  <span>{selectedPackage}</span>
                  <ChevronDown className="w-5 h-5" />
                </button>
                {packageDropdownOpen && (
                  <div className="absolute top-full left-0 right-0 px-3 py-4 mt-1 bg-[#191919] rounded-lg overflow-hidden z-10">
                    {packages.map((pkg, index) => (
                      <button
                        key={index}
                        onClick={() => handlePackageSelection(pkg)}
                        className="w-full text-left cursor-pointer  px-4 py-3 text-white hover:bg-[url('/classes/selectBorder.png')] hover:bg-no-repeat hover:bg-[length:100%_100%] hover:bg-center"
                      >
                        {pkg}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Time */}
              <div className="relative">
                <button
                  onClick={() => setTimeDropdownOpen(!timeDropdownOpen)}
                  className="w-full bg-[#191919] cursor-pointer text-white px-4 py-3 rounded-lg flex justify-between items-center"
                >
                  <span>{selectedTime}</span>
                  <ChevronDown className="w-5 h-5" />
                </button>
                {timeDropdownOpen && (
                  <div className="absolute top-full left-0 right-0 px-3 py-4 mt-1 bg-[#191919] rounded-lg overflow-hidden z-10">
                    {timeSlots.map((time, index) => (
                      <button
                        key={index}
                        onClick={() => handleTimeSelection(time)}
                        className="w-full text-left cursor-pointer px-4 py-3 text-white hover:bg-[url('/classes/selectBorder.png')] hover:bg-no-repeat hover:bg-[length:100%_100%] hover:bg-center"
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Dynamic Duration */}
            <p className="text-[50px] font-[600]">{currentDetails.duration}</p>

            {/* Location */}
            <p className="text-[24px] font-[500]">
              <span className="font-[700]">LOCATION</span>: In person (Dubai)
            </p>

            {/* Dynamic Description */}
            <div className="text-gray-400 leading-relaxed text-[16px]">
              <p>{currentDetails.description}</p>
              <p className="mt-4">{currentDetails.description2}</p>
            </div>

            {/* Button */}
            <button className="bg-[rgba(241,92,54,1)] hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-full transition-colors">
              Book Now
            </button>
          </div>

          {/* Right Column - Images */}
          <div className="space-y-4 relative left-8">
            {classData.images.map((imgSrc, i) => (
              <div key={i}>
                <Image
                  src={imgSrc}
                  alt={`${classData.title} image ${i + 1}`}
                  width={500}
                  height={200}
                  className="rounded-lg object-cover h-[270px] w-[450px]"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="my-25 px-16 relative -left-8">
          <ContactConsultation />
        </div>
      </div>
    </div>
  );
};

export default ClassDetailCard;
