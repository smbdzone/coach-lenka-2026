"use client";
import React, { useState } from "react";
import CustomSelect from "../shared/common/SelectField";

interface Option {
  label: string;
  value: string;
}
interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  package: string;
  time: string;
  message: string;
  day: string;
}

interface FormProps {
  setSubmitted: (submitted: boolean) => void;
}

const Form: React.FC<FormProps> = ({ setSubmitted }) => {
  const POptions: Option[] = [
    { label: "16 Sessions - AED 2580", value: "16" },
    { label: "12 Sessions - AED 2210", value: "12" },
    { label: "8 Sessions - AED 1520", value: "8" },
    { label: "1 Sessions - AED 250", value: "1" },
  ];

  const TOptions: Option[] = [
    { label: "6AM - 7AM", value: "6AM - 7AM" },
    { label: "7AM - 9AM", value: "7AM - 9AM" },
    { label: "9AM - 12PM", value: "9AM - 12PM" },
    { label: "12PM - 4PM", value: "12PM - 4PM" },
  ];

  const DOptions: Option[] = [
    {
      label: "Monday",
      value: "Monday",
    },
    {
      label: "Tuesday",
      value: "Tuesday",
    },
    {
      label: "Wednesday",
      value: "Wednesday",
    },
    {
      label: "Thursday",
      value: "Thursday",
    },
  ];

  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    package: "",
    time: "",
    message: "",
    day: "",
  });

  const [submitted, setLocalSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePackageSelect = (option: Option) => {
    setFormData((prev) => ({
      ...prev,
      package: option.value,
    }));
  };

  const handleTimeSelect = (option: Option) => {
    setFormData((prev) => ({
      ...prev,
      time: option.value,
    }));
  };

  const handleDaySelect = (option: Option) => {
    setFormData((prev) => ({
      ...prev,
      day: option.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLocalSubmitted(true);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="space-y-10 flex items-center justify-center flex-col p-10 text-white text-center min-h-screen  h-full w-full max-w-4xl mx-auto">
        <h2 className="text-[30px] font-bold text-white mb-4">
          Thank you for submitting! 🎉
        </h2>
        <p className="text-[rgba(255,255,255,1)] text-[23px]">
          We will reach out to you soon. 😊
        </p>
      </div>
    );
  }

  return (
    <form
      className="space-y-10 w-full max-w-4xl mx-auto"
      onSubmit={handleSubmit}
    >
      {/* First & Last Name */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-4">
        <div>
          <label className="block text-white text-sm mb-3">First Name</label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="Enter First Name"
            className="w-full border border-gray-600 text-white rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-white text-sm mb-3">Last Name</label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Enter Last Name"
            className="w-full border border-gray-600 text-white rounded px-3 py-2"
          />
        </div>
      </div>

      {/* Email & Phone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-white text-sm mb-3">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter Email"
            className="w-full border border-gray-600 text-white rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-white text-sm mb-3">Phone</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter Phone Number"
            className="w-full border border-gray-600 text-white rounded px-3 py-2"
          />
        </div>
      </div>

      {/* Subject */}
      <div>
        <label className="block text-white text-sm mb-3">Subject</label>
        <input
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          placeholder="Enter Your Subject"
          className="w-full border border-gray-600 text-white rounded px-3 py-2"
        />
      </div>

      {/* Package & Time */}
      <div
        className={`grid grid-cols-1 ${
          formData.package !== "1" ? " w-full" : "md:grid-cols-2"
        } gap-4`}
      >
        <div>
          <label className="block text-white text-sm mb-3">
            Choose Package
          </label>
          <CustomSelect
            options={POptions}
            onSelect={handlePackageSelect}
            value={formData.package}
            placeholder="Select a package"
          />
        </div>
        {formData.package === "1" && (
          <div>
            <label className="block text-white text-sm mb-3">
              Preferred Time
            </label>
            <CustomSelect
              options={TOptions}
              onSelect={handleTimeSelect}
              value={formData.time}
                placeholder="Select a time"
            />
          </div>
        )}
        {formData.package === "1" && (
          <div>
            <label className="block text-white text-sm mb-3">
              Preferred Day
            </label>
            <CustomSelect
              options={DOptions}
              onSelect={handleDaySelect}
              value={formData.day}
                placeholder="Select a day"
            />
          </div>
        )}
      </div>

      {/* Message */}
      <div>
        <label className="block text-white text-sm sm:mb-3">Message</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Enter Your Message Here..."
          rows={6}
          className="w-full border border-gray-600 text-white rounded px-3 py-2 resize-none"
        />
      </div>

      {/* Submit Button */}
      <div className="flex justify-center">
        <button
          type="submit"
          className="bg-[#f15c36] hover:bg-orange-600 text-white px-4 sm:px-8 py-3 rounded-lg font-semibold text-[12px] sm:text-lg"
        >
          Send Your Message
        </button>
      </div>
    </form>
  );
};

export default Form;
