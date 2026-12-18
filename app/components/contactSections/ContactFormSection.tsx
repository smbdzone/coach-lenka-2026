"use client";
import { useState } from "react";

import ContactForm from "./ContactForm";
import Form from "./Form";

import { ArrowRight } from "lucide-react";

interface ContactHeader {
  label: string;
  value: string;
  href?: string; // mailto:/tel: link; cards without one are plain info
}
const contactHeaders: ContactHeader[] = [
  {
    label: "You can Email us here",
    value: "lenka@coachlenkadubai.com",
    href: "mailto:lenka@coachlenkadubai.com",
  },
  {
    label: "Give us a call on",
    value: "+971 52 653 88 61",
    href: "tel:+971526538861",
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

          {/* Social media icons removed until real profile URLs are available */}
          <div className="mb-6 sm:mb-10 lg:mb-25" />

          {/* Contact Info: email and phone cards open mail/dialer; work hours is info only */}
          <div className="space-y-2 sm:space-y-4">
            {contactHeaders.map((item, idx) => {
              const content = (
                <>
                  <div>
                    <p className="text-[rgba(255, 255, 255, 1)] text-[12px]  sm:text-[16px]">
                      {item.label}
                    </p>
                    <p className="text-white font-semibold text-[14px] sm:text-[18px]">
                      {item.value}
                    </p>
                  </div>
                  {item.href && (
                    <ArrowRight className="w-5 h-5 text-[rgba(255, 255, 255, 1)]" />
                  )}
                </>
              );
              const cardClass =
                "border-2 border-transparent transition-all duration-200 rounded-lg p-4 bg-[#191919] h-[80px] sm:h-[120px] flex items-center justify-between";
              return item.href ? (
                <a
                  key={idx}
                  href={item.href}
                  className={`${cardClass} cursor-pointer hover:border-dashed hover:border-[rgba(241,92,54,1)]`}
                >
                  {content}
                </a>
              ) : (
                <div key={idx} className={cardClass}>
                  {content}
                </div>
              );
            })}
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
