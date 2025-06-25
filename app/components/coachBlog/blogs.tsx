"use client";
import React from "react";

type Blog = {
  title: string;
  description: string;
  link?: string;
};

const blogs: Blog[] = [
  {
    title: "5 Tips for a Stronger Core",
    description:
      "Build your foundation with these trainer-approved core workouts you can do anywhere.",
  },
  {
    title: "Pre-Workout Meals that Actually Work",
    description:
      "Fuel your performance with smart, simple meals designed by our in-house nutritionist.",
  },
  {
    title: "How to Stay Motivated on Lazy Days",
    description:
      "Even trainers have off days. Here’s how we reset our mindset and keep going.",
  },
];

const CoachBlog: React.FC = () => {
  return (
    <section className="pb-30 pt-10 px-6 text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-[32px] font-bold mb-10">
          Coach’s <span className="text-[rgba(241,92,54,1)]">Corner</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-between"
            >
              <h3 className="text-xl font-semibold text-[rgba(25,25,25,1)] mb-2">
                {blog.title}
              </h3>
              <p className="text-[rgba(39,39,39,1)] mb-4 text-sm">
                {blog.description}
              </p>
              <span className="text-[rgba(241,92,54,1)] text-sm font-semibold cursor-pointer">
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
