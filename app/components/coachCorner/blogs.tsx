"use client";
import React from "react";
import Image from "next/image";

type Blog = {
  title: string;
  description: string;
  image: string;
};

const blogs: Blog[] = [
  {
    title: "How to Stay Motivated on Lazy Days",
    description:
      "Even trainers have off days. Here’s how we reset our mindset and keep going.",
    image: "/images/services/mistake.jpg",
  },
  {
    title: "Pre-Workout Meals that Actually Work",
    description:
      "Fuel your performance with smart, simple meals designed by our in-house nutritionist.",
    image: "/images/services/nutrition.jpg",
  },
  {
    title: "5 Tips for a Stronger Core",
    description:
      "Build your foundation with these trainer-approved core workouts you can do anywhere.",
    image: "/images/services/streching.jpg",
  },
];

const CoachBlog: React.FC = () => {
  return (
    <section className="pb-10 sm:pb-30 pt-4 sm:pt-10  sm:px-6 text-white">
      <div className="sm:max-w-6xl sm:mx-auto">
        <h2 className="text-[19px] sm:text-[32px] font-bold mb-4 sm:mb-10">
          Coach’s <span className="text-[rgba(241,92,54,1)]">Corner</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
          {blogs.map((blog, idx) => (
            <div
              key={idx}
              className="bg-[#191919] rounded-2xl shadow-lg p-6 flex flex-col justify-between"
            >
              <div className="mb-4 rounded-xl overflow-hidden">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  width={400}
                  height={200}
                  className="object-cover w-full h-[200px]"
                />
              </div>
              <h3 className="text-[18px] sm:text-xl font-semibold  mb-2">
                {blog.title}
              </h3>
              <p className=" mb-4 text-[12px] sm:text-sm">{blog.description}</p>
              <span className="text-[rgba(241,92,54,1)] text-[12px] sm:text-sm font-semibold cursor-pointer">
                Read More →
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoachBlog;
