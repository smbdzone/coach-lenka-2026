"use client";

import { useState, useEffect } from "react";
import { appointments } from "@/app/data/appointment";
import Image from "next/image";

interface CalendarDay {
  date: number;
  isCurrentMonth: boolean;
}

export default function DynamicCalendar({
  goToPreviousMonth,
  goToNextMonth,
  currentDate,
}: {
  currentDate: Date;
  goToPreviousMonth: () => void;
  goToNextMonth: () => void;
}) {
  const [calendarDays, setCalendarDays] = useState<CalendarDay[]>([]);

  useEffect(() => {
    generateCalendarDays();
  }, [currentDate]);

  const generateCalendarDays = () => {
    const startOfMonth = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      1,
    );
    const endOfMonth = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + 1,
      0,
    );
    const daysInMonth = endOfMonth.getDate();
    const startDay = startOfMonth.getDay();

    const days: CalendarDay[] = [];

    // Previous month's trailing days
    const prevMonthDays = startDay === 0 ? 6 : startDay - 1;
    const prevMonth = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      0,
    );
    const prevMonthLastDate = prevMonth.getDate();

    for (let i = prevMonthDays; i > 0; i--) {
      days.push({ date: prevMonthLastDate - i + 1, isCurrentMonth: false });
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({ date: i, isCurrentMonth: true });
    }

    // Fill next month's leading days to complete full weeks
    while (days.length % 7 !== 0) {
      days.push({
        date: days.length - daysInMonth - prevMonthDays + 1,
        isCurrentMonth: false,
      });
    }

    setCalendarDays(days);
  };

  const getEventsForDate = (day: number, month: number, year: number) => {
    return appointments.filter((appt) => {
      const parsedDate = new Date(appt.date);
      return (
        parsedDate.getDate() === day &&
        parsedDate.getMonth() === month &&
        parsedDate.getFullYear() === year
      );
    });
  };

  return (
    <div className="p-4 w-full text-white">
      {/* Header */}

      {/* Day Labels */}
      <div className="grid grid-cols-7 text-xs text-center text-white border-t border-x border-white/20 rounded-t-lg overflow-hidden">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d} className="p-7 text-[16px] text-white  bg-[#272727]  ">
            {d}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 text-xs text-white border-x border-b border-white/20 overflow-hidden rounded-b-lg">
        {calendarDays.map((day, index) => {
          const isToday =
            day.isCurrentMonth &&
            day.date === new Date().getDate() &&
            currentDate.getMonth() === new Date().getMonth() &&
            currentDate.getFullYear() === new Date().getFullYear();

          const events = day.isCurrentMonth
            ? getEventsForDate(
                day.date,
                currentDate.getMonth(),
                currentDate.getFullYear(),
              )
            : [];

          return (
            <div
              key={index}
              className={`h-[130px] p-2 border-t border-r border-[#444] ${
                isToday ? "border-white border" : ""
              } ${
                events.length > 0
                  ? "bg-[#191919]"
                  : day.isCurrentMonth
                  ? "bg-[#272727]"
                  : "bg-[#1e1e1e] text-gray-400"
              }`}
            >
              <div className="text-right text-sm font-semibold mb-1">
                {day.date}
              </div>
              <div
                id="scrollBarHidden"
                className="space-y-1 overflow-auto max-h-[100px] pr-1"
              >
                {events.length > 0 && (
                  <div className="flex flex-col gap-2">
                    {/* Participant Images (max 3) */}
                    <div className="flex items-center ">
                      {events.slice(0, 3).map((event) => (
                        <Image
                          key={event.id}
                          src={event.image}
                          alt={event.name}
                          width={28}
                          height={28}
                          className="rounded-full h-7 w-7 border border-[#333]"
                        />
                      ))}
                      {events.length > 3 && (
                        <span className="text-xs text-gray-400">
                          +{events.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Show only the first appointment’s time and name */}
                    <div className="text-left text-white">
                      <div className="text-[10px] text-gray-300 mb-1">
                        {events[0].time}
                      </div>
                      <div className="text-[11px] font-medium truncate">
                        {events[0].name}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* showing from */}
      {calendarDays.length > 0 && (
        <div className="mt-4 text-right text-sm text-gray-300">
          Showing from{" "}
          <span className="font-medium text-white">
            {new Date(
              currentDate.getFullYear(),
              currentDate.getMonth() +
                (calendarDays[0].isCurrentMonth ? 0 : -1),
              calendarDays[0].date,
            ).toLocaleDateString(undefined, {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </span>{" "}
          to{" "}
          <span className="font-medium text-white">
            {new Date(
              currentDate.getFullYear(),
              currentDate.getMonth() +
                (calendarDays[calendarDays.length - 1].isCurrentMonth ? 0 : 1),
              calendarDays[calendarDays.length - 1].date,
            ).toLocaleDateString(undefined, {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </span>
        </div>
      )}
    </div>
  );
}
