"use client";

import { useState } from "react";
import Image from "next/image";
import { X, Plus } from "lucide-react";
import CustomSelect from "../shared/common/SelectField";
import Button from "../shared/common/Button";

interface Option {
  label: string;
  value: string;
}

export default function ClassCreationForm({
  setAddNewClass,
}: {
  setAddNewClass: (value: boolean) => void;
}) {
  const [availability, setAvailability] = useState("6AM - 7AM");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const TOptions: Option[] = [
    { label: "6AM - 7AM", value: "6AM - 7AM" },
    { label: "7AM - 9AM", value: "7AM - 9AM" },
    { label: "9AM - 12AM", value: "9AM - 12AM" },
    { label: "12PM - 4PM", value: "12PM - 4PM" },
  ];

  return (
    <div className="w-full absolute border border-white/25 top-10 right-20 max-w-3xl mx-auto p-6 bg-[#272727] rounded-lg">
      <div className="space-y-6">
        {/* Title and Availability Row */}
        <div className="flex gap-4 items-start">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Enter New Class Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-[#272727] border border-white/25  text-white placeholder-gray-400 h-12 w-full px-4 rounded-lg outline-none text-base"
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-white text-sm font-medium">
              Availability:
            </span>
            <div className="w-48">
              <CustomSelect
                options={TOptions}
                value={availability}
                onSelect={(option) => setAvailability(option.value)}
              />
            </div>
          </div>
        </div>

        {/* Description */}
        <div>
          <textarea
            placeholder="Description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="bg-[#272727] border border-white/25 outline-none text-white placeholder-gray-400 min-h-32 resize-none w-full px-4 py-3 rounded text-base"
          />
        </div>

        {/* Media Section */}
        <div className="flex gap-4 items-end">
          {/* Banner Card */}
          <div className=" border border-gray-700 w-48 h-20 rounded-lg flex items-center justify-between px-4">
            <span className="text-white font-medium">Banner</span>
            <button
              className="h-6 w-6 p-0 text-red-500 hover:text-red-400 hover:bg-red-500/10 rounded"
              aria-label="Remove Banner"
            >
              <Image
                src="/images/icons/gallery.png"
                width={20}
                height={20}
                className="w-5 h-5"
                alt=""
              />
            </button>
          </div>

          {/* Image 1 Card */}
          <div className="border border-gray-700 w-48 h-20 rounded-lg flex items-center justify-between px-4">
            <span className="text-white font-medium">Image 1</span>
            <button
              className="h-6 w-6 p-0 text-red-500 hover:text-red-400 hover:bg-red-500/10 rounded"
              aria-label="Remove Image 1"
            >
              <Image
                src="/images/icons/gallery.png"
                width={20}
                height={20}
                className="w-5 h-5"
                alt=""
              />
            </button>
          </div>

          {/* Preview Image */}
          <div className="bg-gray-800 border border-gray-700 w-48 h-20 overflow-hidden rounded">
            <div className="relative h-full w-full">
              <Image
                src="/images/services/onlineClasses.png"
                alt="Class preview"
                className="object-cover"
                height={80}
                width={192}
              />
            </div>
          </div>
        </div>

        {/* Add New Class Button */}
        <div className="flex justify-end">
          <Button
            onClick={() => {
              setAddNewClass(false);
            }}
            className="bg-[rgba(241,92,54,1)] px-4 rounded-xl py-3 text-white mt-4 ml-2 flex items-center gap-2"
          >
            <Image
              src="/images/icons/plus.png"
              alt="Add Appointment"
              width={16}
              height={16}
              className="w-4 h-4"
            />
            Add New Class
          </Button>
        </div>
      </div>
    </div>
  );
}
