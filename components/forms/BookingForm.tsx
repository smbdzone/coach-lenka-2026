"use client";
import { X } from "lucide-react";
import { useForm } from "react-hook-form";
import { createBooking, BookingRequest } from "@/app/services/bookingService";
import { withToast } from "@/app/utils/toastHelper";
import { useQueryClient } from "@tanstack/react-query";
import { todayInputValue } from "@/app/utils/date";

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
  location?: "online" | "dubai" | ""; // "" = placeholder, not yet chosen
}

const FieldError = ({ message }: { message?: string }) =>
  message ? <p className="text-red-400 text-xs mt-1">{message}</p> : null;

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
    formState: { isSubmitting, errors },
  } = useForm<BookingData>({
    // Empty location keeps the disabled "Select Location" placeholder selected;
    // without it the browser would pre-select "Online".
    defaultValues: { location: "" },
  });

  const isOneSession = sessions.startsWith("1 "); // check if it's 1 session
  const today = todayInputValue();
  const notInPast = (value?: string) =>
    !value || value >= today || "Please choose today or a future date";

  // First word white, the rest orange (full title is always shown)
  const [firstWord, ...restWords] = title.split(" ");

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
    <div className="fixed inset-0 bg-black/70 flex py-6 items-center justify-center z-50">
      <div className="bg-[#191919] text-white px-6 py-4 h-full custom-scrollbar overflow-y-auto rounded-xl w-full max-w-lg relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-[rgba(241,92,54,1)] cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-2xl font-bold mb-4 pr-8">
          <span className="text-white">{firstWord}</span>{" "}
          <span className="text-[rgba(241,92,54,1)]">{restWords.join(" ")}</span>
        </h2>

        <p className="mb-1">Sessions: {sessions}</p>
        {time && isOneSession && <p className="mb-1">Time: {time}</p>}
        {date && isOneSession && <p className="mb-1">Date: {date}</p>}

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-2 grid grid-cols-2 gap-3 mt-6"
        >
          {/* Common Fields */}
          <div>
            <input
              {...register("name", { required: "Please enter your name" })}
              type="text"
              placeholder="Name"
              className="w-full px-3 py-2 rounded bg-[#272727] focus:outline-1 focus:outline-orange-600"
            />
            <FieldError message={errors.name?.message} />
          </div>
          <div>
            <input
              {...register("email", { required: "Please enter your email" })}
              type="email"
              placeholder="Email"
              className="w-full px-3 py-2 rounded bg-[#272727] focus:outline-1 focus:outline-orange-600"
            />
            <FieldError message={errors.email?.message} />
          </div>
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
                {...register("startDate", {
                  required: "Please choose a start date",
                  validate: notInPast,
                })}
                type="date"
                min={today}
                id="dateForOne"
                className="w-full col-span-2 px-3 py-2 rounded bg-[#272727] focus:outline-1 focus:outline-orange-600"
              />
              <FieldError message={errors.startDate?.message} />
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
                  {...register("startDate", {
                    required: "Please choose a date",
                    validate: notInPast,
                  })}
                  type="date"
                  min={today}
                  className="w-full px-3 py-2 rounded bg-[#272727] focus:outline-1 focus:outline-orange-600"
                />
                <FieldError message={errors.startDate?.message} />
              </div>

              <div>
                <input
                  {...register("time", { required: "Please choose a time" })}
                  type="time"
                  placeholder="Time"
                  className="w-full px-3 py-2 rounded bg-[#272727] focus:outline-1 focus:outline-orange-600"
                />
                <FieldError message={errors.time?.message} />
              </div>

              <div className="col-span-2">
                <select
                  {...register("location", {
                    required: "Please select a location",
                  })}
                  className="w-full px-3 py-2 rounded bg-[#272727] focus:outline-1 focus:outline-orange-600"
                >
                  {/* Placeholder: shown by default (defaultValues.location = ""), can't be picked */}
                  <option value="" disabled>
                    Select Location
                  </option>
                  <option value="online">Online</option>
                  <option value="dubai">In Person (Dubai)</option>
                </select>
                <FieldError message={errors.location?.message} />
              </div>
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
