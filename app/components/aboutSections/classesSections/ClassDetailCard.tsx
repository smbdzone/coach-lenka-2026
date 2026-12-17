"use client";
import React, { FC, useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import ArrowRightSectionAnimated from "@/app/components/shared/common/arrowRightAnimate/ArrowRightSectionAnimated";
import Button from "@/app/components/shared/common/Button";
import BookingForm from "@/components/forms/BookingForm";
import { fetchClassById } from "@/app/services/classService";
import toast from "react-hot-toast";
import { todayInputValue, isPastDate } from "@/app/utils/date";
import { CLASS_PACKAGE_PRICES_AED } from "@/app/data/prices";

// 🟢 STATIC CONSTANTS (moved outside the component)
// Labels read e.g. "8 Sessions - AED 1520"; prices live in app/data/prices.ts
const PACKAGES = (["1", "8", "12", "16"] as const).map((count) => ({
  label: `${count} Sessions - AED ${CLASS_PACKAGE_PRICES_AED[count]}`,
  count,
}));

interface ClassDetailCardProps {
  id: number;
}

const ClassDetailCard: FC<ClassDetailCardProps> = ({ id }) => {
  // ------------------------ HOOKS
  const [classData, setClassData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedPackage, setSelectedPackage] = useState<any>(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [packageDropdownOpen, setPackageDropdownOpen] = useState(false);
  const [timeDropdownOpen, setTimeDropdownOpen] = useState(false);
  const [daysDropdownOpen, setDaysDropdownOpen] = useState(false);
  const [isOneSession, setIsOneSession] = useState(true);
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [showBooking, setShowBooking] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const [timeSlots, setTimeSlots] = useState<string[]>([]);

  useEffect(() => {
    if (classData?.timeSlots?.length) {
      setTimeSlots(classData.timeSlots);
    } else {
      setTimeSlots([]); // fallback
    }
  }, [classData]);

  // ------------------------ FETCH CLASS DATA
  useEffect(() => {
    const loadClass = async () => {
      try {
        setLoading(true);
        const data = await fetchClassById(id);
        setClassData(data || {});
      } catch (err: any) {
        console.error("❌ Error loading class:", err);
        setError(err.message || "Failed to load class details");
      } finally {
        setLoading(false);
      }
    };
    loadClass();
  }, [id]);

  // ------------------------ INITIAL PACKAGE (RUNS ONCE)
  useEffect(() => {
    if (!selectedPackage) {
      const initialPkg = PACKAGES[0];
      setSelectedPackage(initialPkg);
      setSelectedTime(classData?.timeSlots?.[0] || "");
    }
  }, [selectedPackage, classData?.timeSlots]);

  // 🟢 Update available time slots whenever selectedDate changes
  useEffect(() => {
    const fetchAvailableTimes = async () => {
      if (!selectedDate || !classData?.id) return;

      try {
        const res = await fetch(
          `/api/classes/${classData.id}/booked-times?date=${selectedDate}`
        );
        const data = await res.json();

        if (res.ok) {
          const bookedTimes = data.bookedTimes || [];
          const available: string[] = classData.timeSlots.filter(
            (slot: string) => !bookedTimes.includes(slot)
          );
          setTimeSlots(available);
          // Keep the chosen slot only if it's still free; otherwise pick the
          // first free one, or nothing when the day is fully booked.
          setSelectedTime((prev) =>
            available.includes(prev) ? prev : available[0] || ""
          );
        } else {
          console.error("❌ Error:", data.error);
          setTimeSlots(classData.timeSlots || []);
        }
      } catch (err) {
        console.error("❌ Failed to fetch available times:", err);
        setTimeSlots(classData.timeSlots || []);
      }
    };

    fetchAvailableTimes();
  }, [selectedDate, classData]);

  // ------------------------ CONDITIONAL RENDER (AFTER ALL HOOKS)
  if (loading)
    return (
      <div className="text-white p-8 bg-[#272727]">
        Loading class details...
      </div>
    );
  if (error)
    return <div className="text-red-400 p-8 bg-[#272727]">Error: {error}</div>;
  if (!classData) return <div className="text-white p-8">Class not found.</div>;

  // ------------------------ STATIC CONTENT
  const images = [classData.bannerUrl, classData.imageUrl].filter(Boolean);

  let mainTitle = classData.title || "";
  let subTitle = "";
  const words = mainTitle.split(" ");
  if (words.length === 3) {
    mainTitle = `${words[0]} ${words[1]}`;
    subTitle = words[2];
  } else if (words.length === 2) {
    mainTitle = words[0];
    subTitle = words[1];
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
        "This single session is perfect for those who want to try out the training experience or get a quick, personalized workout.",
      description2:
        "We’ll focus on your specific needs — whether that’s mobility, posture correction, or a strong calorie burn.",
      description3:
        "A great starting point for exploring how personal training can fit into your lifestyle without a long-term commitment.",
    },
    "8": {
      duration: "8 Sessions",
      description:
        "The 8-session package is a great way to kickstart your fitness journey.",
      description2:
        "Each workout is carefully programmed for progression, so you steadily improve with every session.",
      description3:
        "This is the sweet spot for turning motivation into real, visible results — with expert accountability.",
    },
    "12": {
      duration: "12 Sessions",
      description:
        "With 12 sessions, you'll benefit from structured programming tailored to your goals.",
      description2:
        "Your coach will track your progress, adjust plans as needed, and keep you accountable throughout.",
      description3:
        "Ideal for clients ready to make a solid commitment toward lifestyle transformation.",
    },
    "16": {
      duration: "16 Sessions",
      description:
        "This comprehensive 16-session package is designed for full transformation.",
      description2:
        "Expect deep personalization, regular assessments, and full support in and out of the gym.",
      description3:
        "This package empowers you to reach your peak with long-term structure, purpose, and expert coaching support.",
    },
  };

  const currentDetails = packageDetails[selectedPackage?.count || "1"];

  const handlePackageSelection = (pkg: any) => {
    setSelectedPackage(pkg);
    // timeSlots holds only the free slots once a date is chosen
    setSelectedTime(timeSlots[0] || "");
    setPackageDropdownOpen(false);
    setIsOneSession(pkg.count === "1");
  };

  const handleTimeSelection = (time: string) => {
    setSelectedTime(time);
    setTimeDropdownOpen(false);
  };

  // ------------------------ RETURN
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

        <div className="grid sm:px-10 grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-15 xl:gap-25 items-start">
          {/* LEFT SIDE */}
          <div className="space-y-3 sm:space-y-5">
            {/* Dropdowns */}
            <div className="flex flex-wrap gap-2 sm:gap-4">
              {/* Package Dropdown */}
              <div className="relative sm:min-w-[240px] ">
                <Button
                  type="button"
                  onClick={() => setPackageDropdownOpen(!packageDropdownOpen)}
                  className="cursor-pointer text-[10px] sm:text-[16px] sm:min-w-[240px] bg-[#191919] text-white px-2 sm:px-4 py-3 rounded-lg flex justify-between items-center"
                >
                  <span>{selectedPackage?.label}</span>
                  <ChevronDown className="sm:w-5 sm:h-5 w-4 h-4 ml-2" />
                </Button>
                {packageDropdownOpen && (
                  <div className="absolute left-0 w-full px-2 sm:px-3 py-4 mt-1 bg-[#191919] rounded-lg z-10">
                    {PACKAGES.map((pkg, index) => (
                      <Button
                        key={index}
                        type="button"
                        onClick={() => handlePackageSelection(pkg)}
                        className="w-full text-[10px] sm:text-[16px] text-left px-1 sm:px-4 py-3 text-white hover:bg-[url('/images/background_shapes/selectBorder.png')] hover:bg-no-repeat hover:bg-[length:100%_100%] hover:bg-center"
                      >
                        {pkg.label}
                      </Button>
                    ))}
                  </div>
                )}
              </div>

              {/* Date Input */}
              {isOneSession && (
                <div className="relative min-w-max">
                  <input
                    type="date"
                    value={selectedDate}
                    min={todayInputValue()}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    placeholder="Select Date"
                    className={`cursor-pointer text-[10px] sm:text-[16px] bg-[#191919] ${
                      selectedDate ? "text-white" : "text-gray-400"
                    } px-4 py-3 font-normal rounded-lg min-w-[140px]`}
                    onFocus={(e) =>
                      e.target.showPicker ? e.target.showPicker() : null
                    }
                  />
                </div>
              )}
            </div>

            {/* Time Dropdown */}
            {isOneSession && (
              <div className="relative max-w-[150px]">
                <Button
                  type="button"
                  onClick={() => setTimeDropdownOpen(!timeDropdownOpen)}
                  className="cursor-pointer text-[10px] sm:text-[16px] bg-[#191919] text-white px-3 py-3 font-normal rounded-lg flex justify-between items-center min-w-[140px]"
                >
                  <span>{selectedTime || "Select Time"}</span>
                  <ChevronDown className="sm:w-5 sm:h-5 w-4 h-4 ml-2" />
                </Button>
                {timeDropdownOpen && (
                  <div className="absolute left-0 right-0 px-3 py-4 mt-1 bg-[#191919] rounded-lg z-10">
                    {timeSlots.map((time, index) => (
                      <Button
                        key={index}
                        type="button"
                        onClick={() => handleTimeSelection(time)}
                        className="w-full text-left text-[10px] sm:text-[14px] px-4 py-2 text-white hover:bg-[url('/images/background_shapes/selectBorder.png')] hover:bg-no-repeat hover:bg-[length:100%_100%] hover:bg-center"
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                )}
                {selectedDate && timeSlots.length === 0 && (
                  <p className="text-red-400 text-[12px] sm:text-[14px] mt-2 whitespace-nowrap">
                    No free slots on this date
                  </p>
                )}
              </div>
            )}

            {/* Duration */}
            <p className="sm:text-[30px] text-[19px] lg:text-[50px] font-[600]">
              {currentDetails.duration}
            </p>

            {/* Location */}
            <p className="text-[15px] lg:text-[24px] font-[500]">
              <span className="font-[700]">LOCATION</span>
              {classData.title?.toLowerCase().includes("online")
                ? ": Online"
                : ": In person (Dubai)"}
            </p>

            {/* Images (mobile) */}
            {/* {classData.bannerUrl && (
              <Image
                src={classData.bannerUrl}
                alt={`${classData.title} banner`}
                width={500}
                height={300}
                unoptimized
                className="object-cover rounded-lg sm:h-[300px] sm:w-[450px]"
              />
            )}

            {classData.imageUrl && (
              <Image
                src={classData.imageUrl}
                alt={`${classData.title} image`}
                width={500}
                height={300}
                unoptimized
                className="object-cover rounded-lg sm:h-[300px] sm:w-[450px]"
              />
            )} */}

            {/* Description */}
            <div className="text-gray-400 leading-relaxed text-[12px] sm:text-[16px]">
              <p>{classData.description}</p>
              <p className="mt-4">{currentDetails.description}</p>
              <p className="mt-4">{currentDetails.description2}</p>
              <p className="mt-4">{currentDetails.description3}</p>
            </div>

            {/* Book Now */}
            <Button
              type="button"
              onClick={() => {
                if (isOneSession) {
                  if (!selectedDate && !selectedTime) {
                    toast.error(
                      "Please select a date and time before booking."
                    );
                    return;
                  } else if (!selectedDate) {
                    toast.error("Please select a date before booking.");
                    return;
                  } else if (isPastDate(selectedDate)) {
                    toast.error("Please choose today or a future date.");
                    return;
                  } else if (timeSlots.length === 0) {
                    toast.error("No free slots on this date");
                    return;
                  } else if (!selectedTime) {
                    toast.error("Please select a time before booking.");
                    return;
                  }
                }

                // ✅ Only show booking popup if validation passes
                setShowBooking(true);
              }}
              className="bg-[rgba(241,92,54,1)] hover:bg-orange-600 text-white text-[12px] sm:text-[16px] font-semibold sm:px-8 px-3 py-2 sm:py-3 rounded-full transition-colors"
            >
              Book Now
            </Button>
          </div>
          {/* RIGHT SIDE - Images (desktop) */}
          <div className="relative hidden lg:flex flex-col gap-5 sm:gap-10">
            {/* Banner Image */}
            {classData.bannerUrl && (
              <Image
                src={classData.bannerUrl}
                alt={`${classData.title} banner`}
                width={500}
                height={300}
                unoptimized
                className="object-cover rounded-lg sm:h-[300px] sm:w-[450px]"
              />
            )}

            {/* Secondary Class Image */}
            {classData.imageUrl && (
              <Image
                src={classData.imageUrl}
                alt={`${classData.title} image`}
                width={500}
                height={300}
                unoptimized
                className="object-cover rounded-lg sm:h-[300px] sm:w-[450px]"
              />
            )}
          </div>
        </div>
      </div>

      {/* Booking Popup */}
      {showBooking && (
        <BookingForm
          onClose={() => setShowBooking(false)}
          onBookingSuccess={async () => {
            try {
              const updatedData = await fetchClassById(id);
              setClassData(updatedData);
              setSelectedTime("");
              setSelectedDate("");
            } catch (error) {
              console.error("❌ Failed to refresh class data:", error);
            }
          }}
          title={classData.title}
          sessions={selectedPackage?.label}
          time={isOneSession ? selectedTime : undefined}
          price={selectedPackage?.label.split("AED ")[1]}
          date={isOneSession ? selectedDate : undefined}
          bookingType="class"
        />
      )}
    </div>
  );
};

export default ClassDetailCard;
