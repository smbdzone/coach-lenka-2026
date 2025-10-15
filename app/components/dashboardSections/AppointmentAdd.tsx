"use client";
import { Search, Plus, ChevronDown, X } from "lucide-react";
import CustomSelect from "../shared/common/SelectField";
import { useState } from "react";
import Button from "../shared/common/Button";
import Image from "next/image";

interface Option {
  label: string;
  value: string;
}

export default function AddAppointment({
  setAddNewAppointment,
}: {
  setAddNewAppointment: (value: boolean) => void;
}) {
  const POptions: Option[] = [
    { label: "16 Sessions - AED 2580", value: "16" },
    { label: "12 Sessions - AED 2210", value: "12" },
    { label: "8 Sessions - AED 1520", value: "8" },
    { label: "1 Sessions - AED 250", value: "1" },
  ];
  const TOptions: Option[] = [
    { label: "6AM - 7AM", value: "6AM - 7AM" },
    { label: "7AM - 9AM", value: "7AM - 9AM" },
    { label: "9AM - 12AM", value: "9AM - 12AM" },
    { label: "12PM - 4PM", value: "12PM - 4PM" },
  ];

  const [formData, setFormData] = useState({
    session: "",
    time: "",
  });

  const handleSessionSelect = (option: Option) => {
    setFormData((prev) => ({
      ...prev,
      session: option.value,
    }));
  };

  const handleTimeSelect = (option: Option) => {
    setFormData((prev) => ({
      ...prev,
      time: option.value,
    }));
  };

  return (
    <div className="bg-[#272727] w-[700px] z-50 p-6 rounded-lg">
      <div className="flex justify-end mb-5">
        <X
          onClick={() => setAddNewAppointment(false)}
          className="cursor-pointer text-gray-400 hover:text-[#f15c36] transition-colors duration-200"
        />
      </div>

      <div className="flex items-center justify-between gap-4 mb-6">
        {/* Search Input */}
        <div className="relative flex-1 max-w-xl">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Search User"
            className="pl-10 border border-gray-700 text-gray-300 rounded-full h-12 w-full outline-none text-base box-border"
          />
        </div>

        {/* Sessions Dropdown */}
        <div className="relative min-w-[200px]">
          <CustomSelect
            options={POptions}
            onSelect={handleSessionSelect}
            value={formData.session}
          />
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 h-4 w-4" />
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        {/* Time Slot Dropdown */}
        <div className="relative min-w-[140px]">
          <CustomSelect
            options={TOptions}
            onSelect={handleTimeSelect}
            value={formData.time}
          />
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 h-4 w-4" />
        </div>

        {/* New Appointment Button */}
        <Button
          onClick={() => setAddNewAppointment(false)}
          className="bg-[rgba(241,92,54,1)] px-4 rounded-xl py-3 text-white mt-4 ml-2 flex items-center gap-2"
        >
          <Image
            src="/images/icons/plus.png"
            alt="Add Appointment"
            width={16}
            height={16}
            className="w-4 h-4"
          />
          Add Appointment
        </Button>
      </div>
    </div>
  );
}
