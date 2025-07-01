"use client";

import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

// Generates mock data based on selected period
const generateMockData = (period: string | Date) => {
  const generateTodayLikeData = () => {
    return Array.from({ length: 12 }, (_, i) => {
      const label = `${i * 2}h`;
      const registrations = Math.floor(Math.random() * 9); // Random 0-8
      return { time: label, registrations };
    });
  };

  if (typeof period === "string") {
    switch (period) {
      case "today":
        return Array.from({ length: 12 }, (_, i) => {
          const label = `${i * 2}h`;
          let value = 0;
          const hour1 = i * 2;
          const hour2 = hour1 + 1;
          const registrationsMap: Record<number, number> = {
            2: 3,
            4: 5,
            8: 2,
            14: 4,
            18: 1,
          };
          if (registrationsMap[hour1]) value += registrationsMap[hour1];
          if (registrationsMap[hour2]) value += registrationsMap[hour2];
          return { time: label, registrations: Math.min(value, 8) };
        });

      case "7days":
        return [
          { time: "Mon", registrations: 7 },
          { time: "Tue", registrations: 8 },
          { time: "Wed", registrations: 5 },
          { time: "Thu", registrations: 6 },
          { time: "Fri", registrations: 4 },
          { time: "Sat", registrations: 3 },
          { time: "Sun", registrations: 2 },
        ];

      case "30days":
        return Array.from({ length: 30 }, (_, i) => ({
          time: `${i + 1}`,
          registrations: Math.min(Math.floor(Math.random() * 12), 8),
        }));

      default:
        return [];
    }
  } else {
    // Use "today"-style 2-hour interval layout for custom dates
    return generateTodayLikeData();
  }
};

export default function StatisticsDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState("today");
  const [data, setData] = useState(generateMockData("today"));
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [showCalendar, setShowCalendar] = useState(false);

  const handlePeriodChange = (period: string) => {
    setSelectedPeriod(period);
    setShowCalendar(false);
    setData(generateMockData(period));
  };

  const handleCustomDateSelect = (date: Date | undefined) => {
    setDate(date);
    if (date) {
      setSelectedPeriod("custom");
      setData(generateMockData(date));
      setShowCalendar(false);
    }
  };

  return (
    <div className="w-full mx-auto border border-gray-800 rounded-2xl shadow-sm">
      {/* Period Selector */}
      <div className="flex gap-2 mb-8 px-7 py-4 relative items-start">
        {["today", "7days", "30days"].map((period) => (
          <button
            key={period}
            onClick={() => handlePeriodChange(period)}
            className={`rounded-full px-4 py-2 text-sm font-medium border transition-all ${
              selectedPeriod === period
                ? "text-[rgba(241,92,54,1)] border-orange-500"
                : "bg-transparent text-gray-300 border-white/20 hover:text-[rgba(241,92,54,1)] hover:border-[rgba(241,92,54,1)]"
            }`}
          >
            {period === "today"
              ? "Today"
              : period === "7days"
              ? "7 Days"
              : "30 Days"}
          </button>
        ))}

        <button
          onClick={() => setShowCalendar(!showCalendar)}
          className={`rounded-full px-6 py-2 text-sm font-medium bg-transparent border ${
            selectedPeriod === "custom"
              ? "text-[rgba(241,92,54,1)] border-orange-500"
              : "text-gray-300 border-gray-600 hover:bg-gray-800"
          }`}
        >
          Custom
        </button>

        {showCalendar && (
          <div className="absolute top-full mt-2 z-50">
            <Calendar
              mode="single"
              selected={date}
              onSelect={handleCustomDateSelect}
              className="rounded-md border bg-white text-black shadow-md"
              captionLayout="dropdown"
            />
          </div>
        )}
      </div>

      {/* Chart */}
      <div className="h-46">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#fff", fontSize: 12 }}
            />
            <YAxis
              domain={[0, 8]}
              ticks={[0, 1, 2, 3, 4, 5, 6, 7, 8]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#fff", fontSize: 12 }}
            />
            <Tooltip
              cursor={{ fill: "rgba(255, 255, 255, 0.1)" }}
              content={({ active, payload }) =>
                active && payload && payload.length ? (
                  <div className="bg-white text-black text-sm p-2 rounded shadow">
                    <strong>{payload[0].payload.time}</strong>
                    <div>{payload[0].value} registrations</div>
                  </div>
                ) : null
              }
            />
            <Bar
              dataKey="registrations"
              fill="#ff6b35"
              radius={[2, 2, 0, 0]}
              barSize={40}
              strokeWidth={1}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
