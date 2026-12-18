"use client";
import React, { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";

type Option = { label: string; value: string };

interface CustomSelectProps {
  options: Option[];
  onSelect: (option: Option) => void;
  value?: string; // Controlled value from parent (optional)
  /** Shown (greyed out) while nothing is selected. It is not a choosable option. */
  placeholder?: string;
}

// Displays the option matching `value`. When `value` is empty it shows the
// placeholder instead of silently displaying the first option, so what the
// user sees always matches what gets submitted.
const CustomSelect = ({
  options,
  onSelect,
  value,
  placeholder = "Select an option",
}: CustomSelectProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selected, setSelected] = useState<Option | null>(
    options.find((opt) => opt.value === value) ?? null
  );

  // Sync internal state with external value if provided
  useEffect(() => {
    setSelected(options.find((opt) => opt.value === value) ?? null);
  }, [value, options]);

  const handleSelect = (option: Option) => {
    setSelected(option);
    setIsOpen(false);
    onSelect(option); // ✅ Update parent state
  };

  return (
    <div className="relative w-full  text-white font-medium text-sm">
      {/* Trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        type="button"
        className="w-full px-4 py-3 border border-white/20   bg-[#191919]  rounded-lg flex justify-between items-center"
      >
        <span className={selected ? "" : "text-gray-400"}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown className="w-4 h-4 text-white ml-2" />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute mt-1 w-full p-2 border border-white/20 bg-[#191919] rounded z-10 shadow-lg">
          {options.map((option) => (
            <div
              key={option.value}
              onClick={() => handleSelect(option)}
              className={`px-4 py-3 cursor-pointer border-2 rounded border-transparent hover:border-[rgba(241,92,54,1)] hover:border-dashed ${
                selected?.value === option.value
                  ? "border border-dashed border-[#F15C36] rounded"
                  : ""
              }`}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomSelect;
