"use client";
import React, { useState } from "react";
import InputField from "../shared/common/InputField";
import CustomSelect from "../shared/common/SelectField";
import Button from "../shared/common/Button";
import { withToast } from "@/app/utils/toastHelper";
import { contactSchema } from "@/app/schemas/contactSchema";
import * as yup from "yup";
import toast from "react-hot-toast";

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

const ContactForm: React.FC<FormProps> = ({ setSubmitted }) => {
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
    { label: "Monday", value: "Monday" },
    { label: "Tuesday", value: "Tuesday" },
    { label: "Wednesday", value: "Wednesday" },
    { label: "Thursday", value: "Thursday" },
  ];

  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    package: "",
    time: "6AM - 7AM",
    message: "",
    day: "Monday",
  });

  const [submitted, setLocalSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePackageSelect = (option: Option) =>
    setFormData((prev) => ({
      ...prev,
      package: option.value,
      time: option.value === "1" ? "6AM - 7AM" : "", // ✅ auto-fill default
      day: option.value === "1" ? "Monday" : "", // ✅ auto-fill default
    }));

  const handleTimeSelect = (option: Option) =>
    setFormData((prev) => ({ ...prev, time: option.value }));
  const handleDaySelect = (option: Option) =>
    setFormData((prev) => ({ ...prev, day: option.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // ✅ validate all fields, collect all errors
      await contactSchema.validate(formData, { abortEarly: false });

      // ✅ submit if valid
      await withToast(
        fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }).then(async (res) => {
          // Success only once the API has saved the message; otherwise show its reason
          if (!res.ok) {
            const data = await res.json().catch(() => ({}));
            throw new Error(data.error || "Failed to send message.");
          }
          return res.json();
        }),
        {
          loading: "Sending your message...",
          success: "Message sent successfully! 🎉",
          error: "Failed to send message.",
        }
      );

      setLocalSubmitted(true);
      setSubmitted(true);
    } catch (err: any) {
      if (err instanceof yup.ValidationError) {
        // ✅ show all validation errors as toasts
        err.errors.forEach((message) => toast.error(message));
      } else {
        // withToast has already shown the error toast for a failed send
        console.error("Contact form error:", err);
      }
    }
  };
  if (submitted) {
    return (
      <div className="space-y-10 flex items-center justify-center flex-col p-10 text-white text-center min-h-screen w-full max-w-4xl mx-auto">
        <h2 className="text-[30px] font-bold">Thank you for submitting! 🎉</h2>
        <p className="text-[23px]">We will reach out to you soon. 😊</p>
      </div>
    );
  }

  return (
    <form
      className="space-y-5 sm:space-y-10 w-full max-w-4xl mx-auto"
      onSubmit={handleSubmit}
    >
      {/* First & Last Name */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          name="firstName"
          label="First Name"
          value={formData.firstName}
          onChange={handleChange}
          placeholder="Enter First Name"
          className="w-full border border-gray-600 text-white rounded px-3 py-2"
        />
        <InputField
          name="lastName"
          label="Last Name"
          value={formData.lastName}
          onChange={handleChange}
          placeholder="Enter Last Name"
          className="w-full border border-gray-600 text-white rounded px-3 py-2"
        />
      </div>

      {/* Email & Phone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          name="email"
          label="Email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter Email"
          className="w-full border border-gray-600 text-white rounded px-3 py-2"
        />
        <InputField
          name="phone"
          label="Phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Enter Phone Number"
          className="w-full border border-gray-600 text-white rounded px-3 py-2"
        />
      </div>

      {/* Subject */}
      <InputField
        name="subject"
        label="Subject"
        value={formData.subject}
        onChange={handleChange}
        placeholder="Enter Your Subject"
        className="w-full border border-gray-600 text-white rounded px-3 py-2"
      />

      {/* Package & Time */}
      <div
        className={`grid grid-cols-1 ${
          formData.package === "1" ? "md:grid-cols-2" : ""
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
          <>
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
          </>
        )}
      </div>

      {/* Message */}
      <div>
        <label className="block text-white text-sm mb-3">Message</label>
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
        <Button
          className="bg-[rgba(241,92,54,1)] hover:bg-orange-600 text-white px-4 sm:px-3 py-2 rounded-lg font-medium text-[12px] sm:text-[14px]"
          type="submit"
          // disabled={
          //   !formData.firstName || !formData.lastName || !formData.email
          // }
        >
          Send Your Message
        </Button>
      </div>
    </form>
  );
};

export default ContactForm;
