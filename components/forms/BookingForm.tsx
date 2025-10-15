"use client";
import { X } from "lucide-react";
import { useForm } from "react-hook-form";
import { createBooking, BookingRequest } from "@/app/services/bookingService";
import { withToast } from "@/app/utils/toastHelper";
import { useQueryClient } from "@tanstack/react-query";

interface BookingFormProps {
  onClose: () => void;
  onBookingSuccess?: () => void | Promise<void>;
  title: string;
  sessions: string;
  time?: string;
  price: string;
  date?: string;
  bookingType: "class" | "session";
}

interface BookingData {
  name: string;
  email: string;
  phone?: string;
  startDate?: string;
  message?: string;
  time?: string;
  location?: "online" | "dubai";
}

export default function BookingForm({
  onClose,
  onBookingSuccess,
  bookingType,
  title,
  sessions,
  time,
  date,
  price,
}: BookingFormProps) {
  const queryClient = useQueryClient();
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<BookingData>();

  const isOneSession = sessions.startsWith("1 "); // check if it's 1 session

  const onSubmit = async (data: BookingData) => {
    const bookingData: BookingRequest & { bookingType: "class" | "session" } = {
      ...data,
      sessions,
      classTitle: title,
      startDate:
        bookingType === "class" && isOneSession ? date : data.startDate,
      price,
      ...(bookingType === "session" && {
        time: data.time,
        location: data.location,
      }),
      ...(bookingType === "class" && {
        time: isOneSession ? time : undefined,
      }),
      bookingType,
    };

    try {
      await withToast(createBooking(bookingData), {
        loading: "Submitting booking...",
        success: "Booking submitted successfully! 🎉",
        error: "Failed to submit booking ❌",
      });

      // ✅ Auto-refresh the appointments on dashboard
      await queryClient.invalidateQueries({ queryKey: ["appointments"] });

      // ✅ Refresh local class data (already implemented)
      if (onBookingSuccess) await onBookingSuccess();

      onClose();
    } catch (error) {
      console.error("❌ Booking failed:", error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex py-6 items-center justify-center z-50">
      <div className="bg-[#191919] text-white px-6 py-4 h-full custom-scrollbar overflow-y-auto rounded-xl w-full max-w-lg relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-[rgba(241,92,54,1)] cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-2xl font-bold mb-4">
          <span className="text-white">{title.split(" ")[0]}</span>{" "}
          <span className="text-[rgba(241,92,54,1)]">
            {title.split(" ")[1]}
          </span>
        </h2>

        <p className="mb-1">Sessions: {sessions}</p>
        {time && isOneSession && <p className="mb-1">Time: {time}</p>}
        {date && isOneSession && <p className="mb-1">Date: {date}</p>}

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-2 grid grid-cols-2 gap-3 mt-6"
        >
          {/* Common Fields */}
          <input
            {...register("name", { required: true })}
            type="text"
            placeholder="Name"
            className="w-full px-3 py-2 rounded bg-[#272727] focus:outline-1 focus:outline-orange-600"
          />
          <input
            {...register("email", { required: true })}
            type="email"
            placeholder="Email"
            className="w-full px-3 py-2 rounded bg-[#272727] focus:outline-1 focus:outline-orange-600"
          />
          <input
            {...register("phone")}
            type="text"
            placeholder="Phone (optional)"
            className="w-full px-3 py-2 rounded bg-[#272727] focus:outline-1 focus:outline-orange-600"
          />

          {/* Fields for CLASS bookings */}
          {bookingType === "class" && !isOneSession && (
            <div>
              <label htmlFor="dateForOne" className="text-[#888686]">
                Preferred First Class
              </label>
              <input
                {...register("startDate", { required: true })}
                type="date"
                id="dateForOne"
                className="w-full col-span-2 px-3 py-2 rounded bg-[#272727] focus:outline-1 focus:outline-orange-600"
              />
            </div>
          )}

          {/* Fields for SESSION bookings */}
          {bookingType === "session" && (
            <>
              <div className="col-span-2">
                <label className="text-[#888686]">
                  Preferred 1st Session Date
                </label>
                <input
                  {...register("startDate", { required: true })}
                  type="date"
                  className="w-full px-3 py-2 rounded bg-[#272727] focus:outline-1 focus:outline-orange-600"
                />
              </div>

              <input
                {...register("time", { required: true })}
                type="time"
                placeholder="Time"
                className="w-full px-3 py-2 rounded bg-[#272727] focus:outline-1 focus:outline-orange-600"
              />

              <select
                {...register("location", { required: true })}
                className="w-full col-span-2 px-3 py-2 rounded bg-[#272727] focus:outline-1 focus:outline-orange-600"
              >
                <option value="">Select Location</option>
                <option value="online">Online</option>
                <option value="dubai">In Person (Dubai)</option>
              </select>
            </>
          )}

          {/* Common message field */}
          <textarea
            {...register("message")}
            placeholder="Message (optional)"
            className="w-full col-span-2 px-3 py-2 rounded bg-[#272727] focus:outline-1 focus:outline-orange-600"
            rows={3}
          ></textarea>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`col-span-2 w-full mt-3 py-2 rounded-lg font-semibold cursor-pointer ${
              isSubmitting
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-orange-600 hover:bg-[rgba(241,92,54,1)]"
            }`}
          >
            {isSubmitting ? "Submitting..." : "Submit Booking"}
          </button>
        </form>
      </div>
    </div>
  );
}
