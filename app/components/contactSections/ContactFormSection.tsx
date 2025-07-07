"use client";
import { useState } from "react";

import ContactForm from "./ContactForm";
import Form from "./Form";

import { Facebook, Instagram, ArrowRight } from "lucide-react";

interface ContactHeader {
  label: string;
  value: string;
}
const contactHeaders: ContactHeader[] = [
  {
    label: "You can Email us here",
    value: "lenka@coachlenkadubai.com",
  },
  {
    label: "Give us a call on",
    value: "+971 52 653 88 61",
  },
  {
    label: "Work Hours",
    value: "6:00 am - 10:00 pm",
  },
];

export default function ContactFormSection() {
  const [submitted, setSubmitted] = useState<boolean>(false); // <-- NEW
  return (
    <div className="xl:min-h-screen flex xl:items-center sm:px-3 justify-center">
      <div className="w-full grid lg:grid-cols-2 gap-4 sm:gap-7 xl:gap-12 items-start">
        {/* Left Side */}
        <div className="space-y-8">
          {/* Header */}
          <div className="mb-3 sm:mb-10">
            <h1 className="text-[15px] sm:text-[25px]  lg:text-[35px] xlg:text-[40px] font-bold mb-2 sm:mb-4">
              <span className="text-white">Contact </span>
              <span className="text-[rgba(241,92,54,1)]">Form</span>
            </h1>
            <p className="text-gray-300 text-[12px] sm:text-lg">
              Fill out the form below & one of our friendly team members will
              get back to you shortly. 👍
            </p>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-white text-[15px] sm:text-xl font-semibold mb-2 sm:mb-4">
              Follow Us on Social Media
            </h3>
            <div className="flex gap-1 sm:gap-4 mb-6 sm:mb-10 lg:mb-25">
              {[Facebook, Instagram].map((Icon, i) => (
                <div
                  key={i}
                  className="sm:w-12 sm:h-12 w-6 h-6 border-2 border-dashed border-gray-600 rounded-lg flex items-center justify-center hover:bg-black hover:border-orange-500 transition-colors cursor-pointer"
                >
                  <Icon className="sm:w-6 sm:h-6 w-3 h-3 text-white" />
                </div>
              ))}
              {/* TikTok SVG */}
              <div className="sm:w-12 sm:h-12 w-6 h-6 border-2 border-dashed border-gray-600 rounded-lg flex items-center justify-center hover:bg-black hover:border-orange-500 transition-colors cursor-pointer">
                <svg
                  className="sm:w-6 sm:h-6 w-3 h-3 text-white"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-2 sm:space-y-4">
            {contactHeaders.map((item, idx) => (
              <div
                key={idx}
                className="border-2 border-transparent cursor-pointer transition-all duration-200 hover:border-dashed hover:border-[rgba(241,92,54,1)] rounded-lg p-4 bg-[#191919] h-[80px] sm:h-[120px] flex items-center justify-between"
              >
                <div>
                  <p className="text-[rgba(255, 255, 255, 1)] text-[12px]  sm:text-[16px]">
                    {item.label}
                  </p>
                  <p className="text-white font-semibold text-[14px] sm:text-[18px]">
                    {item.value}
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-[rgba(255, 255, 255, 1)]" />
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - Form */}
        <div
          className={` rounded-2xl ${
            submitted
              ? "min-h-screen h-full border-[2px] border-dashed border-[rgba(241,92,54,1)]"
              : "p-2 py-4 sm:py-6 sm:px-5 lg:py-8 lg:px-6 xl:px-8  bg-[#191919]"
          }`}
        >
          {/* ...form code remains unchanged... */}
          <ContactForm setSubmitted={setSubmitted} />
        </div>
      </div>
    </div>
  );
}
