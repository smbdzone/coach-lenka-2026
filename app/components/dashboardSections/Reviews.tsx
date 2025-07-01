import React from "react";
import { FaStar } from "react-icons/fa6";

type ReviewType = {
  name: string;
  rating: number;
  text: string;
  logo: string;
};

type ReviewProps = {
  review: ReviewType;
  index: number;
  isLast: boolean;
  date?: string; // Optional date prop if needed
};

const Reviews: React.FC<ReviewProps> = ({ review, index, isLast, date }) => {
  const stars = Array.from({ length: 5 }, (_, i) => (
    <FaStar
      key={i}
      className={`w-3 h-3 ${
        i < review.rating ? "text-[rgba(241,92,54,1)]" : "text-white/20"
      }`}
    />
  ));

  return (
    <div
      className={`border-b border-white/20 p-4 w-full gap-4 flex items-start ${
        isLast ? "rounded-b-xl" : ""
      }`}
    >
      {/* Avatar + Name + Stars */}
      <div className="flex items-start gap-3 flex-shrink-0 w-36">
        <img
          src={review.logo}
          alt={review.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h2 className="text-[12px] font-semibold">{review.name}</h2>
          <div className="flex items-center gap-1 mt-1">{stars}</div>
        </div>
      </div>

      {/* Review Text + Date */}
      <div className="flex flex-col flex-grow">
        <p className="text-[12px] font-normal">{review.text}</p>
        {date && <p className="text-[10px] text-gray-400 mt-1">{date}</p>}
      </div>
    </div>
  );
};

export default Reviews;
