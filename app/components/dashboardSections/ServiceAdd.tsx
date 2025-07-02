"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import Image from "next/image";

const AddServiceForm = () => {
  const [icon, setIcon] = useState<File | null>(null);
  const [image, setImage] = useState<File | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    if (!name || !icon || !image) {
      alert("Please fill in all required fields.");
      return;
    }

    // Submit logic here (API or state update)
    console.log("Service Submitted", {
      name,
      description,
      icon,
      image,
    });
  };

  return (
    <div className="flex justify-between gap-10">
      <div className="w-full max-w-md space-y-4">
        {/* Icon Upload */}
        <label className="block p-3 border border-gray-600 rounded-md text-center cursor-pointer">
          <div className="flex items-center justify-center gap-2">
            Icon{" "}
            <Image
              src="/images/icons/gallery.png"
              alt="Upload Icon"
              width={16}
              height={16}
              className="w-4 h-4"
            />
          </div>
          <input
            type="file"
            className="hidden"
            accept="image/*"
            onChange={(e) => setIcon(e.target.files?.[0] || null)}
          />
        </label>

        {/* Service Name */}
        <input
          type="text"
          placeholder="Enter New Service Name"
          className="w-full p-3 border border-gray-600 rounded-md bg-transparent text-white"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Image Upload */}
        <label className="block p-3 border border-gray-600 rounded-md text-center cursor-pointer">
          <div className="flex items-center justify-center gap-2">
            Image{" "}
            <Image
              src="/images/icons/gallery.png"
              alt="Upload Icon"
              width={16}
              height={16}
              className="w-4 h-4"
            />
          </div>
          <input
            type="file"
            className="hidden"
            accept="image/*"
            onChange={(e) => setImage(e.target.files?.[0] || null)}
          />
        </label>

        {/* Description */}
        <textarea
          placeholder="Description"
          className="w-full p-3 border border-gray-600 rounded-md bg-transparent text-white"
          rows={5}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      {/* Submit Button */}
      <div>
        <button
          onClick={handleSubmit}
          className="bg-[#F15C36] hover:bg-[#e14f2e] text-white px-5 py-2 rounded-md flex items-center gap-2"
        >
          <Plus size={16} /> Add New Service
        </button>
      </div>
    </div>
  );
};

export default AddServiceForm;
