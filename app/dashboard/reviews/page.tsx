"use client";

"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { FaStar, FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import Reviews from "@/app/components/dashboardSections/Reviews";
import Button from "@/app/components/shared/common/Button";
import { Calendar } from "lucide-react";
import CalendarComp from "@/app/components/shared/common/Calender";

interface ReviewType {
  name: string;
  rating: number;
  text: string;
  logo: string;
  date: string; // Optional date field
}
const Page = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [reviewsPerPage, setReviewsPerPage] = useState<number>(5);
  const [showCalendar, setShowCalendar] = useState<boolean>(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date(),
  );
  const [selectedFilter, setSelectedFilter] = useState<
    "7days" | "30days" | "custom" | "all"
  >("all");

  const reviews: ReviewType[] = [
    {
      name: "Nouman",
      rating: 5,
      text: "Thank you so much, it helped a lot. I'm very thankful this is the best!",
      logo: "/images/icons/image.png",
      date: "June 30, 2025 at 10:15 AM",
    },
    {
      name: "Ayesha",
      rating: 4,
      text: "This was life-changing. Can't thank you enough!",
      logo: "/images/icons/image1.png",
      date: "June 29, 2025 at 4:45 PM",
    },
    {
      name: "Ali",
      rating: 5,
      text: "Really good experience overall, would recommend.",
      logo: "/images/icons/image.png",
      date: "June 28, 2025 at 9:30 AM",
    },
    {
      name: "Zainab",
      rating: 5,
      text: "Absolutely loved it! Great guidance and support.",
      logo: "/images/icons/image1.png",
      date: "June 27, 2025 at 2:00 PM",
    },
    {
      name: "Ahmed",
      rating: 3,
      text: "Helpful, but could be a little more detailed.",
      logo: "/images/icons/image.png",
      date: "June 27, 2025 at 6:20 PM",
    },
    {
      name: "Fatima",
      rating: 5,
      text: "Perfect for what I needed. Thank you!",
      logo: "/images/icons/image1.png",
      date: "June 27, 2025 at 11:10 AM",
    },
    {
      name: "Omar",
      rating: 4,
      text: "Good stuff, very easy to understand.",
      logo: "/images/icons/image.png",
      date: "June 26, 2025 at 1:45 PM",
    },
    {
      name: "Sara",
      rating: 5,
      text: "Extremely satisfied, I learned a lot.",
      logo: "/images/icons/image1.png",
      date: "June 25, 2025 at 3:30 PM",
    },
    {
      name: "Bilal",
      rating: 5,
      text: "Brilliant support and fantastic results!",
      logo: "/images/icons/image.png",
      date: "June 25, 2025 at 9:20 AM",
    },
    {
      name: "Yasmin",
      rating: 4,
      text: "Definitely worth it, thank you again!",
      logo: "/images/icons/image1.png",
      date: "June 24, 2025 at 2:05 PM",
    },
    {
      name: "Tariq",
      rating: 5,
      text: "I’ve seen real improvement. Highly recommend!",
      logo: "/images/icons/image.png",
      date: "June 23, 2025 at 10:10 AM",
    },
    {
      name: "Hina",
      rating: 3,
      text: "Not bad, though some areas can improve.",
      logo: "/images/icons/image1.png",
      date: "June 23, 2025 at 4:45 PM",
    },
    {
      name: "Zara",
      rating: 4,
      text: "Very useful and clear guidance!",
      logo: "/images/icons/image.png",
      date: "June 22, 2025 at 11:55 AM",
    },
    {
      name: "Imran",
      rating: 5,
      text: "Loved everything about it!",
      logo: "/images/icons/image1.png",
      date: "June 21, 2025 at 8:25 AM",
    },
    {
      name: "Kiran",
      rating: 5,
      text: "Really appreciated the structured plan.",
      logo: "/images/icons/image.png",
      date: "June 21, 2025 at 12:00 PM",
    },
    {
      name: "Danish",
      rating: 4,
      text: "Very well organized. Thanks!",
      logo: "/images/icons/image1.png",
      date: "June 20, 2025 at 3:10 PM",
    },
    {
      name: "Mehwish",
      rating: 5,
      text: "Exactly what I needed!",
      logo: "/images/icons/image.png",
      date: "June 19, 2025 at 10:40 AM",
    },
    {
      name: "Faisal",
      rating: 5,
      text: "Great insights, very motivating.",
      logo: "/images/icons/image1.png",
      date: "June 18, 2025 at 2:20 PM",
    },
    {
      name: "Lubna",
      rating: 4,
      text: "Helped me get back on track.",
      logo: "/images/icons/image.png",
      date: "June 17, 2025 at 1:30 PM",
    },
    {
      name: "Jamal",
      rating: 5,
      text: "Simple, effective and professional.",
      logo: "/images/icons/image1.png",
      date: "June 17, 2025 at 9:00 AM",
    },
    {
      name: "Areeba",
      rating: 4,
      text: "Very useful experience!",
      logo: "/images/icons/image.png",
      date: "June 16, 2025 at 10:15 AM",
    },
    {
      name: "Raza",
      rating: 5,
      text: "Thank you! This changed my perspective.",
      logo: "/images/icons/image1.png",
      date: "June 16, 2025 at 4:50 PM",
    },
    {
      name: "Hassan",
      rating: 4,
      text: "Pretty solid advice throughout.",
      logo: "/images/icons/image.png",
      date: "June 15, 2025 at 1:00 PM",
    },
    {
      name: "Sana",
      rating: 5,
      text: "Amazing transformation. Highly satisfied!",
      logo: "/images/icons/image1.png",
      date: "June 14, 2025 at 11:30 AM",
    },
    {
      name: "Nida",
      rating: 5,
      text: "Super helpful and kind support.",
      logo: "/images/icons/image.png",
      date: "June 14, 2025 at 5:15 PM",
    },
    {
      name: "Umer",
      rating: 4,
      text: "It works. Simple as that.",
      logo: "/images/icons/image1.png",
      date: "June 13, 2025 at 8:10 AM",
    },
    {
      name: "Amna",
      rating: 5,
      text: "Your help meant a lot!",
      logo: "/images/icons/image.png",
      date: "June 12, 2025 at 3:45 PM",
    },
    {
      name: "Farhan",
      rating: 5,
      text: "Very professional and courteous service.",
      logo: "/images/icons/image1.png",
      date: "June 12, 2025 at 9:50 AM",
    },
    {
      name: "Iqra",
      rating: 4,
      text: "Good guidance. Worth the time.",
      logo: "/images/icons/image.png",
      date: "June 11, 2025 at 11:00 AM",
    },
    {
      name: "Shahid",
      rating: 5,
      text: "Amazing value and friendly team.",
      logo: "/images/icons/image1.png",
      date: "June 10, 2025 at 2:30 PM",
    },
    {
      name: "Sadia",
      rating: 4,
      text: "It’s very helpful. I appreciate it.",
      logo: "/images/icons/image.png",
      date: "June 9, 2025 at 12:15 PM",
    },
    {
      name: "Arsalan",
      rating: 5,
      text: "This exceeded my expectations!",
      logo: "/images/icons/image1.png",
      date: "June 8, 2025 at 3:00 PM",
    },
    {
      name: "Hiba",
      rating: 5,
      text: "Just what I was looking for.",
      logo: "/images/icons/image.png",
      date: "June 7, 2025 at 10:10 AM",
    },
    {
      name: "Waqar",
      rating: 3,
      text: "Okay, but could improve interface.",
      logo: "/images/icons/image1.png",
      date: "June 7, 2025 at 5:00 PM",
    },
    {
      name: "Mahnoor",
      rating: 4,
      text: "Very easy to follow, thanks!",
      logo: "/images/icons/image.png",
      date: "June 6, 2025 at 11:35 AM",
    },
    {
      name: "Rehan",
      rating: 5,
      text: "Amazing work! Highly recommend.",
      logo: "/images/icons/image1.png",
      date: "June 5, 2025 at 1:25 PM",
    },
    {
      name: "Anum",
      rating: 5,
      text: "Loved the design and clarity.",
      logo: "/images/icons/image.png",
      date: "June 4, 2025 at 9:00 AM",
    },
    {
      name: "Noman",
      rating: 4,
      text: "Awesome results and support.",
      logo: "/images/icons/image1.png",
      date: "June 4, 2025 at 2:40 PM",
    },
    {
      name: "Laiba",
      rating: 5,
      text: "Truly the best I've come across!",
      logo: "/images/icons/image.png",
      date: "June 3, 2025 at 10:30 AM",
    },
    {
      name: "Kamran",
      rating: 1,
      text: "Well worth it. Thank you!",
      logo: "/images/icons/image1.png",
      date: "June 2, 2025 at 1:45 PM",
    },
  ];

  const handleFilterClick = (filter: "7days" | "30days" | "custom") => {
    setSelectedFilter(filter);
    setCurrentPage(1);
    if (filter !== "custom") {
      setShowCalendar(false);
    }
  };

  const toggleCalendar = () => {
    setShowCalendar(!showCalendar);
    setSelectedFilter("custom");
  };

  const parseReviewDate = (dateStr: string): Date => {
    const [datePart, timePart] = dateStr.split(" at ");
    const isoString = new Date(`${datePart} ${timePart}`).toISOString();
    return new Date(isoString);
  };
  const filteredReviews = reviews.filter((review) => {
    const reviewDate = parseReviewDate(review.date);
    const now = new Date();

    if (selectedFilter === "7days") {
      const sevenDaysAgo = new Date(now);
      sevenDaysAgo.setDate(now.getDate() - 7);
      return reviewDate >= sevenDaysAgo && reviewDate <= now;
    }

    if (selectedFilter === "30days") {
      const thirtyDaysAgo = new Date(now);
      thirtyDaysAgo.setDate(now.getDate() - 30);
      return reviewDate >= thirtyDaysAgo && reviewDate <= now;
    }

    if (selectedFilter === "custom" && selectedDate) {
      return (
        reviewDate.getFullYear() === selectedDate.getFullYear() &&
        reviewDate.getMonth() === selectedDate.getMonth() &&
        reviewDate.getDate() === selectedDate.getDate()
      );
    }

    return true;
  });

  const totalPages = Math.ceil(filteredReviews.length / reviewsPerPage);
  const startIndex = (currentPage - 1) * reviewsPerPage;
  const currentReviews = filteredReviews.slice(
    startIndex,
    startIndex + reviewsPerPage,
  );

  const averageRating = (
    filteredReviews.reduce((acc, review) => acc + review.rating, 0) /
    (filteredReviews.length || 1)
  ).toFixed(1);

  const ratingCounts = [5, 4, 3, 2, 1].map((star) => {
    const count = filteredReviews.filter((r) => r.rating === star).length;
    const percentage = ((count / filteredReviews.length) * 100).toFixed(1);
    return { star, count, percentage };
  });

  useEffect(() => {
    if (selectedFilter === "custom" && selectedDate) {
      const today = new Date();
      if (selectedDate > today) {
        setSelectedDate(today);
      }
    }
    setShowCalendar(false);
  }, [selectedDate]);

  return (
    <div className="px-10">
      {/* Header */}
      <div className="flex justify-between">
        <h1 className="text-[30px] font-bold">Reviews</h1>
        <div className="flex gap-2">
          <Button
            type="button"
            className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-700 bg-transparent"
          >
            <Image
              src="/images/icons/bell.png"
              alt="Notifications"
              width={20}
              height={20}
              className="w-5 h-5"
            />
          </Button>
          <Button
            type="button"
            className="w-9 h-9 rounded-full border border-gray-700 bg-transparent"
          >
            LK
          </Button>
        </div>
      </div>

      {/* Average Rating */}
      <div>
        <h2 className="text-[24px] font-[600]">Average Ratings</h2>
        <div className="flex items-center gap-2 mt-4">
          <p className="text-[30px] font-bold">{averageRating}</p>
          <FaStar className="w-7 h-7 text-[rgba(241,92,54,1)]" />
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-6 relative">
        <div></div>
        <div className="flex items-center justify-between">
          <div>
            <Button
              type="button"
              onClick={() => handleFilterClick("7days")}
              className={`hover:text-[rgba(241,92,54,1)] bg-[#272727] hover:bg-transparent border-white/20 border-1 ${
                selectedFilter === "7days"
                  ? "border-[rgba(241,92,54,1)] text-[rgba(241,92,54,1)]"
                  : "text-white"
              } px-4 py-2 rounded-full`}
            >
              7 Days
            </Button>
            <Button
              type="button"
              onClick={() => handleFilterClick("30days")}
              className={`ml-2 hover:text-[rgba(241,92,54,1)] bg-[#272727] hover:bg-transparent border-white/20 border-1 ${
                selectedFilter === "30days"
                  ? "border-[rgba(241,92,54,1)] text-[rgba(241,92,54,1)]"
                  : "text-white"
              } px-4 py-2 rounded-full`}
            >
              30 Days
            </Button>
          </div>
          <Button
            onClick={toggleCalendar}
            className={`ml-2 flex items-center gap-2 hover:text-[rgba(241,92,54,1)] bg-[#272727] hover:bg-transparent border-white/20 border-1 ${
              selectedFilter === "custom"
                ? "border-[rgba(241,92,54,1)] text-[rgba(241,92,54,1)]"
                : "text-white"
            } px-4 py-2 rounded-full`}
          >
            <Calendar className="h-4 w-4" /> Custom
          </Button>
        </div>

        {/* Calendar Popover */}
        {showCalendar && selectedFilter === "custom" && (
          <div className="absolute top-20 right-10 z-50">
            <CalendarComp date={selectedDate} setDate={setSelectedDate} />
          </div>
        )}
      </div>

      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Ratings Breakdown */}
        <div className="mt-6 space-y-2">
          {ratingCounts.map(({ star, percentage }) => (
            <div key={star} className="flex items-center gap-4">
              <p className="w-16">{star} stars</p>
              <div className="flex-1 h-1 bg-[rgba(80,80,80,1)] rounded">
                <div
                  className="h-1 bg-[rgba(241,92,54,1)] rounded"
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
              <p className="w-12 text-right">{percentage}%</p>
            </div>
          ))}
        </div>

        {/* Reviews Section */}
        <div className="mt-4">
          {currentReviews.length > 0 ? (
            <div className="border border-white/20 rounded-xl">
              {currentReviews.map((review, index) => (
                <Reviews
                  key={startIndex + index}
                  review={review}
                  index={startIndex + index}
                  isLast={index === currentReviews.length - 1}
                  date={review.date}
                />
              ))}
            </div>
          ) : (
            <div className="border-t border-white/20 pt-4">
              <p className="text-sm text-white/80">No reviews to show</p>
            </div>
          )}

          {/* Pagination */}
          <div className="flex justify-end items-center gap-4 mt-4 flex-wrap">
            <div className="flex items-center gap-3">
              <label
                htmlFor="perPage"
                className="text-[13px] text-white font-[500]"
              >
                Reviews per page:
              </label>
              <select
                id="perPage"
                value={reviewsPerPage}
                onChange={(e) => {
                  setReviewsPerPage(parseInt(e.target.value));
                  setCurrentPage(1);
                }}
                className="text-sm border rounded px-1 py-1 bg-[#272727] border-gray-600 text-white"
              >
                {[5, 10, 15, 20].map((num) => (
                  <option key={num} value={num}>
                    {num}
                  </option>
                ))}
              </select>
            </div>

            <Button
              onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex items-center gap-2 px-2 py-1 border rounded text-sm disabled:opacity-30"
              type="button"
            >
              <FaArrowLeft />
            </Button>

            <Button
              onClick={() =>
                currentPage < totalPages && setCurrentPage(currentPage + 1)
              }
              type="button"
              disabled={currentPage === totalPages}
              className="flex items-center gap-2 px-2 py-1 border rounded text-sm disabled:opacity-30"
            >
              <FaArrowRight />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
