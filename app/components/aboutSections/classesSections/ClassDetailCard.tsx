"use client";
import React, { FC, useState } from "react";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import ArrowRightSectionAnimated from "@/app/components/shared/common/arrowRightAnimate/ArrowRightSectionAnimated";
import Button from "@/app/components/shared/common/Button";
import BookingForm from "@/components/forms/BookingForm";

interface Class {
  id: number;
  title: string;
  images: string[];
}

interface ClassDetailCardProps {
  id: number;
}
const getTomorrowDate = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split("T")[0]; // YYYY-MM-DD
};

const ClassDetailCard: FC<ClassDetailCardProps> = ({ id }) => {
  const classes: Class[] = [
    {
      id: 1,
      title: "Strength Power Training",
      images: [
        "/images/services/strength.png",
        "/images/services/strength2.png",
      ],
    },
    {
      id: 2,
      title: "Weight Loss",
      images: [
        "/images/services/weightLoose1.png",
        "/images/services/weightLoose.png",
      ],
    },
    {
      id: 3,
      title: "Functional Training",
      images: [
        "/images/services/functionalTrainnning2.png",
        "/images/services/functionalTrainning.png",
      ],
    },
    {
      id: 4,
      title: "Online Training",
      images: [
        "/images/services/onlineClasses.png",
        "/images/services/onlineTrainning2.png",
      ],
    },
  ];

  const classData = classes.find((cls) => cls.id === id);
  if (!classData) return <div className="text-white p-8">Class not found.</div>;

  const packages = [
    { label: "1 Sessions - AED 250", count: "1" },
    { label: "8 Sessions - AED 1520", count: "8" },
    { label: "12 Sessions - AED 2210", count: "12" },
    { label: "16 Sessions - AED 2580", count: "16" },
  ];

  const timeSlots = ["12PM - 4PM", "9AM - 12PM", "7AM - 9AM", "6AM - 7AM"];
  const daysSlots = ["Monday", "Tuesday", "Wednesday", "Thursday"];

  const timeMap = new Map(packages.map((p, i) => [p.label, timeSlots[i]]));

  const [selectedPackage, setSelectedPackage] = useState(packages[0]);
  const [selectedTime, setSelectedTime] = useState(
    timeMap.get(packages[0].label) || timeSlots[0]
  );
  const [packageDropdownOpen, setPackageDropdownOpen] = useState(false);
  const [timeDropdownOpen, setTimeDropdownOpen] = useState(false);
  const [daysDropdownOpen, setDaysDropdownOpen] = useState(false);
  const [isOneSession, setIsOneSession] = useState(true);
  const [selectedDay, setSelectedDay] = useState(daysSlots[0]);
  const [showBooking, setShowBooking] = useState(false);
  const [selectedDate, setSelectedDate] = useState(getTomorrowDate());

  let mainTitle = classData.title;
  let subTitle = "";

  const words = classData.title.split(" ");

  if (words.length === 3) {
    mainTitle = `${words[0]} ${words[1]}`; // First two words white
    subTitle = words[2]; // Last word orange
  } else if (words.length === 2) {
    mainTitle = words[0]; // First word white
    subTitle = words[1]; // Second word orange
  } else {
    mainTitle = classData.title; // All white
    subTitle = ""; // No orange part
  }

  const packageDetails: Record<
    string,
    {
      duration: string;
      description: string;
      description2: string;
      description3: string;
    }
  > = {
    "1": {
      duration: "1 Hour",
      description:
        "This single session is perfect for those who want to try out the training experience or get a quick, personalized workout. You'll receive guidance on form, technique, and a focused routine tailored to your goals. Ideal for beginners or anyone needing a refresher or expert advice before committing to a longer plan.",
      description2:
        "We’ll focus on your specific needs — whether that’s mobility, posture correction, or a strong calorie burn. You’ll walk away with clarity on how to train smarter, even after just one session.",
      description3:
        "A great starting point for exploring how personal training can fit into your lifestyle without a long-term commitment. You’ll walk away with clarity on how to train smarter, even after just one session.",
    },
    "8": {
      duration: "8 Sessions",
      description:
        "The 8-session package is a great way to kickstart your fitness journey. Over the course of 8 sessions, you'll establish foundational techniques, build consistency, and begin to see measurable progress. Perfect for those looking to tone, increase strength, or start forming healthy habits with professional support.",
      description2:
        "Each workout is carefully programmed for progression, so you steadily improve with every session. You’ll also receive feedback and lifestyle tips to stay on track between workouts.",
      description3:
        "This is the sweet spot for turning motivation into real, visible results — with expert accountability. You’ll walk away with clarity on how to train smarter, even after just one session.",
    },
    "12": {
      duration: "12 Sessions",
      description:
        "With 12 sessions, you'll benefit from structured programming tailored to your individual goals. Whether you're aiming for weight loss, muscle gain, or improved endurance, this plan offers enough time to build momentum, refine technique, and elevate your performance.",
      description2:
        "Your coach will track your progress, adjust plans as needed, and keep you accountable throughout. This is where habits begin to stick, and real physical change becomes visible.",
      description3:
        "Ideal for clients ready to make a solid commitment toward lifestyle transformation.You’ll walk away with clarity on how to train smarter, even after just one session.",
    },
    "16": {
      duration: "16 Sessions",
      description:
        "This comprehensive 16-session package is designed for full transformation. You’ll work closely with the coach across all areas — strength training, mobility, endurance, and nutrition guidance. Ideal for those committed to serious results, this program emphasizes long-term consistency, progress tracking, and holistic improvement both physically and mentally.",
      description2:
        "Expect deep personalization, regular assessments, and full support in and out of the gym. From weekly plans to mindset coaching, every aspect is built for sustainable change.",
      description3:
        "This package empowers you to reach your peak with long-term structure, purpose, and expert coaching support every step of the way.",
    },
  };

  const currentDetails = packageDetails[selectedPackage.count];

  const handlePackageSelection = (pkg: typeof selectedPackage) => {
    setSelectedPackage(pkg);
    setSelectedTime(timeMap.get(pkg.label) || timeSlots[0]);
    setPackageDropdownOpen(false);

    if (pkg.count === "1") {
      setIsOneSession(pkg.count === "1");
    } else {
      setIsOneSession(false);
    }
  };

  const handleTimeSelection = (time: string) => {
    setSelectedTime(time);
    setTimeDropdownOpen(false);
  };

  return (
    <div className="bg-[#272727] min-h-screen px-3 py-4 sm:p-8">
      <div className="sm:max-w-screen-xl sm:mx-auto">
        <div className="lg:mb-10 mb-2 sm:px-10">
          <h1 className="sm:text-[30px] text-[19px] lg:text-[48px] font-bold leading-tight mb-2">
            <span className="text-white">{mainTitle}</span>
            <br />
            <span className="text-[rgba(241,92,54,1)]">{subTitle}</span>
          </h1>
          <ArrowRightSectionAnimated classes={true} />
        </div>

        <div className="grid sm:px-10 grid-cols-1 lg:grid-cols-2 gap-3  sm:gap-15 xl:gap-25 items-start">
          {/* Left Column */}
          <div className="space-y-3 sm:space-y-5">
            {/* Dropdowns */}
            <div className="flex flex-wrap gap-2 sm:gap-4">
              {/* Package */}
              <div className="flex flex-row sm:flex-row  sm:items-center gap-4">
                <div className="relative sm:min-w-[240px] ">
                  <Button
                    type="button"
                    onClick={() => setPackageDropdownOpen(!packageDropdownOpen)}
                    className="cursor-pointer text-[10px] sm:text-[16px] sm:min-w-[240px] bg-[#191919] text-white px-2 sm:px-4 py-3 rounded-lg flex justify-between items-center "
                    aria-expanded={packageDropdownOpen}
                  >
                    <span>{selectedPackage.label}</span>
                    <ChevronDown className="sm:w-5 sm:h-5 w-4 h-4 ml-2" />
                  </Button>
                  {packageDropdownOpen && (
                    <div className="absolute  left-0 w-full right-0 px-2 sm:px-3 py-4 mt-1 bg-[#191919] rounded-lg z-10">
                      {packages.map((pkg, index) => (
                        <Button
                          type="button"
                          key={index}
                          onClick={() => handlePackageSelection(pkg)}
                          className="w-full text-[10px] sm:text-[16px] text-left px-1 sm:px-4 py-3 text-white hover:bg-[url('/images/background_shapes/selectBorder.png')] hover:bg-no-repeat hover:bg-[length:100%_100%] hover:bg-center"
                        >
                          {pkg.label}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Day Dropdown */}
                {/* {isOneSession && (
                  <div className="relative min-w-max">
                    <Button
                      type="button"
                      onClick={() => setDaysDropdownOpen(!daysDropdownOpen)}
                      className="cursor-pointer text-[10px] sm:text-[16px] bg-[#191919] text-white px-4 py-3 rounded-lg flex justify-between items-center sm:min-w-[140px]"
                      aria-expanded={daysDropdownOpen}
                    >
                      <span>{selectedDay}</span>
                      <ChevronDown className="sm:w-5 sm:h-5 w-4 h-4  ml-2" />
                    </Button>
                    {daysDropdownOpen && (
                      <div className="absolute left-0 right-0 px-3 py-4 mt-1 bg-[#191919] rounded-lg z-10">
                        {daysSlots.map((day, index) => (
                          <Button
                            type="button"
                            key={index}
                            onClick={() => {
                              setSelectedDay(day);
                              setDaysDropdownOpen(false);
                            }}
                            className="w-full text-[10px]  sm:text-[16px] text-left px-2 sm:px-4 py-3 text-10px text-white hover:bg-[url('/images/background_shapes/selectBorder.png')] hover:bg-no-repeat hover:bg-[length:100%_100%] hover:bg-center"
                          >
                            {day}
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>
                )} */}
                {/* Date Input */}
                {isOneSession && (
                  <div className="relative min-w-max">
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="cursor-pointer text-[10px] sm:text-[16px] bg-[#191919] text-white px-4 py-3 font-normal rounded-lg min-w-[140px]"
                    />
                  </div>
                )}
              </div>

              {/* Time Dropdown */}
              {isOneSession && (
                <div className="relative min-w-max">
                  <Button
                    type="button"
                    onClick={() => setTimeDropdownOpen(!timeDropdownOpen)}
                    className="cursor-pointer  text-[10px] sm:text-[16px] bg-[#191919] text-white px-4 py-3 font-normal rounded-lg flex justify-between items-center min-w-[140px]"
                    aria-expanded={timeDropdownOpen}
                  >
                    <span>{selectedTime}</span>
                    <ChevronDown className="sm:w-5 sm:h-5 w-4 h-4 ml-2" />
                  </Button>
                  {timeDropdownOpen && (
                    <div className="absolute left-0 right-0 px-3 py-4 mt-1 bg-[#191919] rounded-lg z-10">
                      {timeSlots.map((time, index) => (
                        <Button
                          type="button"
                          key={index}
                          onClick={() => handleTimeSelection(time)}
                          className="w-full text-left  text-[10px] sm:text-[16px] px-4 py-3 text-white hover:bg-[url('/images/background_shapes/selectBorder.png')] hover:bg-no-repeat hover:bg-[length:100%_100%] hover:bg-center"
                        >
                          {time}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Dynamic Duration */}
            <p className="sm:text-[30px] text-[19px] lg:text-[50px] font-[600]">
              {currentDetails.duration}
            </p>

            {/* Location */}
            <p className="text-[15] lg:text-[24px] font-[500]">
              <span className="font-[700]">LOCATION</span>
              {classData.title === "Online Training"
                ? ": Online"
                : ": In person (Dubai)"}
            </p>
            <div className=" relative flex lg:hidden flex-col sm:flex-row gap-5 sm:gap-10 lg:flex-col  sm:left-8">
              {classData.images.map((imgSrc, i) => (
                <div key={i}>
                  <Image
                    src={imgSrc}
                    alt={`${classData.title} image ${i + 1}`}
                    width={500}
                    height={230}
                    className=" md:object-cover rounded-lg sm:h-[300px] sm:w-[450px]"
                  />
                </div>
              ))}
            </div>

            {/* Dynamic Description */}
            <div className="text-gray-400 leading-relaxed text-[12px] sm:text-[16px]">
              <p>{currentDetails.description}</p>
              <p className="mt-4">{currentDetails.description2}</p>
              <p className="mt-4">{currentDetails.description3}</p>
            </div>

            {/* Button */}
            <Button
              type="button"
              onClick={() => setShowBooking(true)}
              className="bg-[rgba(241,92,54,1)] hover:bg-orange-600 text-white text-[12px] sm:text-[16px] font-semibold  sm:px-8 px-3 py-2 sm:py-3 rounded-full transition-colors"
            >
              Book Now
            </Button>
          </div>
          {/* Right Column - Images */}
          <div className=" relative hidden lg:flex flex-col sm:flex-row gap-5 sm:gap-10 lg:flex-col  sm:left-8">
            {classData.images.map((imgSrc, i) => (
              <div key={i}>
                <Image
                  src={imgSrc}
                  alt={`${classData.title} image ${i + 1}`}
                  width={500}
                  height={230}
                  className=" md:object-cover rounded-lg sm:h-[300px] sm:w-[450px]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Popup */}
      {showBooking && (
        <BookingForm
          onClose={() => setShowBooking(false)}
          title={classData.title}
          sessions={selectedPackage.label}
          time={isOneSession ? selectedTime : undefined}
          price={selectedPackage.label.split("AED ")[1]}
          date={isOneSession ? selectedDate : undefined}
          bookingType="class"
        />
      )}
    </div>
  );
};

export default ClassDetailCard;
