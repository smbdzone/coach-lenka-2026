// CalendarComp.tsx
"use client";

import * as React from "react";
import { Calendar } from "@/components/ui/calendar";

type CalendarCompProps = {
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
};

export default function CalendarComp({ date, setDate }: CalendarCompProps) {
  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      className="rounded-md bg-[#191919] text-white shadow-sm 
             [&_select]:bg-[#191919] [&_select]:text-white 
             [&_select]:border-[#333] [&_select]:rounded-md"
    />
  );
}
