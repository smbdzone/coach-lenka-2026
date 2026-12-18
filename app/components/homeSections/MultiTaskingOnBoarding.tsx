"use client";

import { useState, type FormEvent } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Button from "../shared/common/Button";
import { createCustomer } from "@/app/services/customerService";
import { withToast, showValidationErrors } from "@/app/utils/toastHelper";
import {
  onboardingSchema,
  OnboardingFormData,
} from "@/app/schemas/onBoardingSchema";

// Steps 1-4 are questions; step 5 is the thank-you screen, shown only after the
// sign-up has actually been saved.
const QUESTION_STEPS = 4;
const THANK_YOU_STEP = 5;

export default function MultiStepOnboarding() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    trigger,
    getFieldState,
    formState: { errors },
  } = useForm<OnboardingFormData>({
    resolver: yupResolver(onboardingSchema),
    defaultValues: {
      fullName: "",
      lastName: "",
      email: "",
      interest: "",
      workoutType: "",
      bodyType: "",
    },
    mode: "onChange",
  });

  const formData = watch();

  // "01/04" etc.: the number of question steps (the thank-you screen isn't one)
  const stepLabel = `${String(currentStep).padStart(2, "0")}/${String(
    QUESTION_STEPS
  ).padStart(2, "0")}`;

  const stepFields: Record<number, (keyof OnboardingFormData)[]> = {
    1: ["fullName", "lastName", "email"],
    2: ["interest"],
    3: ["workoutType"],
    4: ["bodyType"],
  };

  const handleNext = async () => {
    const fields = stepFields[currentStep] || [];
    const stepValid = await trigger(fields);

    if (!stepValid) {
      // Read the errors fresh after trigger(); the `errors` captured in this
      // render is stale, which made the first failed click show nothing.
      const fresh = Object.fromEntries(
        fields.map((name) => [name, getFieldState(name).error])
      );
      showValidationErrors(fresh);
    }

    if (stepValid && currentStep < QUESTION_STEPS) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Runs when "Done" is clicked on step 4. The thank-you screen is shown only
  // after the API confirms the save; on failure the visitor stays on step 4
  // and sees the error.
  const handleComplete = async (data: OnboardingFormData) => {
    try {
      setIsSubmitting(true);

      await withToast(createCustomer(data), {
        loading: "Saving your details...",
        success: "Thanks! Your details were sent 🎉",
        error: "Something went wrong while saving your details. Please try again.",
      });

      reset();
      setCurrentStep(THANK_YOU_STEP);
    } catch (error) {
      // withToast has already shown the error; stay on this step
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Full-form validation failed on submit: show the fresh errors
  const handleInvalid = (formErrors: typeof errors) => {
    showValidationErrors(formErrors);
  };

  // Enter on steps 1-3 should go to the next step, not submit the whole form
  const onFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    if (currentStep < QUESTION_STEPS) {
      e.preventDefault();
      void handleNext();
      return;
    }
    if (currentStep === THANK_YOU_STEP) {
      e.preventDefault();
      return;
    }
    void handleSubmit(handleComplete, handleInvalid)(e);
  };

  return (
    <div className=" flex items-center justify-center sm:px-4">
      <div className="w-full p-3 sm:p-6 lg:p-8 bg-[url('/images/background_shapes/Rectangle10.png')] bg-[length:100%_100%] bg-center">
        <form onSubmit={onFormSubmit}>
          {/* Step 1 */}
          {currentStep === 1 && (
            <div className="space-y-3 sm:space-y-8">
              <div className="flex justify-between items-center border-b border-white/25 py-2 sm:py-4 lg:py-6">
                <h2 className="text-[12px] md:text-[22px] lg:text-[28px] font-semibold text-white">
                  If you’re ready to start, get in touch with us!👇
                </h2>
                <p className="text-white text-[12px] sm:text-[24px]">{stepLabel}</p>
              </div>

              <div className="space-y-4 mt-2 sm:mt-4 sm:pt-8 border-b border-white/25 pb-4 sm:pb-15 lg:pb-20">
                <p className="text-white text-[9px] md:text-[20px] font-semibold mb-6">
                  Hi, 👋 what’s your name & Email?
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                  <input
                    placeholder="First Name"
                    {...register("fullName")}
                    className="bg-transparent border text-[12px] sm:text-sm border-white text-white placeholder-gray-400 rounded sm:rounded-md px-2 py-1 sm:px-3 sm:py-2"
                  />
                  <input
                    placeholder="Last Name"
                    {...register("lastName")}
                    className="bg-transparent border border-white text-[12px] sm:text-sm text-white placeholder-gray-400 rounded sm:rounded-md sm:px-3 sm:py-2 px-2 py-1"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    {...register("email")}
                    className="bg-transparent border col-span-2 text-[12px] sm:text-sm sm:col-span-1 border-white text-white placeholder-gray-400 rounded sm:rounded-md px-2 py-1 sm:px-3 sm:py-2"
                  />
                </div>
                <div className="text-red-400 text-xs">
                  {errors.fullName?.message ||
                    errors.lastName?.message ||
                    errors.email?.message}
                </div>
              </div>

              <div className="flex justify-end">
                <Button
                  onClick={handleNext}
                  type="button"
                  className="bg-[var(--color-primary)] cursor-pointer hover:bg-orange-600 w-[80px] h-[30px] sm:w-[120px] sm:h-[50px] text-white rounded-full"
                >
                  Next
                </Button>
              </div>
            </div>
          )}

          {/* Step 2 */}
          {currentStep === 2 && (
            <div className="space-y-3 sm:space-y-6">
              <div className="flex justify-between items-center border-b border-white/25 py-2 sm:py-4 lg:py-6">
                <h2 className="text-[12px] md:text-[22px] lg:text-[28px] font-semibold text-white">
                  Help us get to know you 😊
                </h2>
                <p className="text-gray-400 text-[12px] sm:text-[24px]">
                  {stepLabel}
                </p>
              </div>

              <p className="text-white text-[9px] md:text-[20px] font-semibold mb-4 lg:mb-8 ">
                Hi {formData.fullName},👋 what’s your main fitness goal?
              </p>
              <div className="flex justify-center gap-2 sm:gap-4 lg:gap-8 border-b border-white/25 pb-4 mb-4">
                {[
                  {
                    id: "weight_loss",
                    icon: "🏋️",
                    label: "Weight Loss",
                    color: "text-yellow-400",
                  },
                  {
                    id: "muscle_gain",
                    icon: "💪",
                    label: "Muscle Gain",
                    color: "text-green-400",
                  },
                  {
                    id: "strength",
                    icon: "🤸‍♂️",
                    label: "Strength",
                    color: "text-blue-400",
                  },
                  {
                    id: "general_health",
                    icon: "❤️‍🩹",
                    label: "General Health",
                    color: "text-red-400",
                  },
                ].map((option) => (
                  <Button
                    key={option.id}
                    type="button"
                    onClick={() =>
                      setValue("interest", option.id, { shouldValidate: true })
                    }
                    className={`sm:w-[150px] w-[65px] h-[65px] sm:h-[150px] lg:w-[180px] lg:h-[180px] aspect-square cursor-pointer rounded-full hover:bg-[#59342b] bg-[#191919] transition-all ${
                      formData.interest === option.id
                        ? "bg-[rgba(241,92,54,1)]"
                        : ""
                    }`}
                  >
                    <p className="mb-1">
                      <span
                        className={`text-[12px] sm:text-3xl lg:text-4xl ${option.color}`}
                      >
                        {option.icon}
                      </span>
                    </p>
                    <p className="text-white text-[6px] sm:text-sm font-normal text-center">
                      {option.label}
                    </p>
                  </Button>
                ))}
              </div>
              {errors.interest && (
                <p className="text-red-400 text-xs">
                  {errors.interest.message}
                </p>
              )}

              <div className="flex justify-between">
                <Button
                  type="button"
                  onClick={handleBack}
                  className="border border-gray-600 cursor-pointer text-white hover:bg-gray-700 w-[80px] h-[30px] sm:w-[120px] sm:h-[50px] rounded-full"
                >
                  Back
                </Button>
                <Button
                  type="button"
                  onClick={handleNext}
                  className="bg-[var(--color-primary)] cursor-pointer hover:bg-orange-600 text-white w-[80px] h-[30px] sm:w-[120px] sm:h-[50px] rounded-full"
                >
                  Next
                </Button>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {currentStep === 3 && (
            <div className="space-y-3 sm:space-y-8">
              <div className="flex justify-between items-center border-b border-white/25 py-2 sm:py-4 lg:py-6">
                <h2 className="text-[12px] md:text-[22px] lg:text-[28px] font-semibold text-white">
                  Help us get to know you 😊
                </h2>
                <p className="text-white text-[12px] sm:text-[24px]">{stepLabel}</p>
              </div>

              <p className="text-white text-[9px] md:text-[20px] font-semibold mb-4 lg:mb-8 ">
                What type of workouts interest you the most? 🤔
              </p>
              <div className="flex justify-center gap-3 sm:gap-6 mb-2 sm:mb-8 border-b border-white/25 sm:pb-4 ">
                {[
                  { id: "cardio", label: "Cardio & Endurance" },
                  { id: "functional", label: "Functional Fitness" },
                  { id: "yoga", label: "Yoga & Flexibility" },
                ].map((opt) => (
                  <div key={opt.id} className="mr-4">
                    <Button
                      type="button"
                      onClick={() =>
                        setValue("workoutType", opt.id, {
                          shouldValidate: true,
                        })
                      }
                      className={`sm:w-[150px] w-[65px] h-[65px] sm:h-[150px] lg:w-[180px] lg:h-[180px] hover:cursor-pointer ${
                        formData.workoutType === opt.id
                          ? "bg-[rgba(241,92,54,1)]"
                          : "bg-[#191919]"
                      } font-normal rounded-full hover:bg-orange-500/25 transition-all mb-3`}
                    >
                      <p className="text-white text-[8px] sm:text-[12px] font-normal">
                        {opt.label}
                      </p>
                    </Button>
                  </div>
                ))}
              </div>
              {errors.workoutType && (
                <p className="text-red-400 text-xs">
                  {errors.workoutType.message}
                </p>
              )}

              <div className="flex justify-between gap-3">
                <Button
                  type="button"
                  onClick={handleBack}
                  className="border border-gray-600 cursor-pointer text-white hover:bg-gray-700 w-[80px] h-[30px] sm:w-[120px] sm:h-[50px] rounded-full"
                >
                  Back
                </Button>
                <Button
                  type="button"
                  onClick={handleNext}
                  className="bg-[var(--color-primary)] cursor-pointer hover:bg-orange-600 text-white w-[80px] h-[30px] sm:w-[120px] sm:h-[50px] rounded-full"
                >
                  Next
                </Button>
              </div>
            </div>
          )}

          {/* Step 4 */}
          {currentStep === 4 && (
            <div className="space-y-3 sm:space-y-8">
              <div className="flex justify-between items-center border-b border-white/25 py-2 sm:py-4 lg:py-6">
                <h2 className="text-[12px] md:text-[22px] lg:text-[28px] font-semibold text-white">
                  Help us get to know you 😊
                </h2>
                <p className="text-white text-[12px] sm:text-[24px]">{stepLabel}</p>
              </div>

              <p className="text-white text-[9px] md:text-[20px] mb-2 sm:mb-4 lg:mb-8 ">
                Which one of these describes you the best?
              </p>
              <div className="flex justify-center gap-3 sm:gap-6 mb-2 sm:mb-8 border-b border-white/25 sm:pb-4 ">
                {[
                  { id: "slim", label: "Slim" },
                  { id: "athletic", label: "Athletic" },
                  { id: "curvy", label: "Curvy" },
                ].map((opt) => (
                  <div key={opt.id} className="mr-4">
                    <Button
                      type="button"
                      onClick={() =>
                        setValue("bodyType", opt.id, { shouldValidate: true })
                      }
                      className={`sm:w-[150px] w-[65px] h-[65px] sm:h-[150px] lg:w-[180px] lg:h-[180px] cursor-pointer ${
                        formData.bodyType === opt.id
                          ? "bg-[rgba(241,92,54,1)]"
                          : "bg-[#191919]"
                      } rounded-full hover:bg-orange-500/25 transition-all mb-3`}
                    >
                      <p className="text-white text-[8px] sm:text-[12px] font-normal">
                        {opt.label}
                      </p>
                    </Button>
                  </div>
                ))}
              </div>
              {errors.bodyType && (
                <p className="text-red-400 text-xs">
                  {errors.bodyType.message}
                </p>
              )}

              <div className="flex justify-between gap-3">
                <Button
                  type="button"
                  onClick={handleBack}
                  className="border border-white/20 text-white cursor-pointer hover:bg-gray-700 w-[80px] h-[30px] sm:w-[120px] sm:h-[50px] rounded-full"
                >
                  Back
                </Button>
                {/* Submits the sign-up (validates all steps, then saves) */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className={`text-white w-[80px] h-[30px] sm:w-[120px] sm:h-[50px] rounded-full ${
                    isSubmitting
                      ? "bg-gray-500 cursor-not-allowed"
                      : "bg-[var(--color-primary)] hover:bg-orange-600 cursor-pointer"
                  }`}
                >
                  {isSubmitting ? "Sending..." : "Done"}
                </Button>
              </div>
            </div>
          )}

          {/* Step 5 - Thank you (only reached after a successful save) */}
          {currentStep === THANK_YOU_STEP && (
            <div className="flex items-center justify-center sm:p-4 sm:pt-10">
              <div className="w-full rounded-lg sm:p-8">
                <div className="text-center space-y-3 sm:space-y-6">
                  <div className="space-y-2 sm:space-y-4">
                    <h1 className="text-[15px] sm:text-2xl font-semibold text-white">
                      Thank you for submitting! 🎉
                    </h1>
                    <p className="text-gray-300">
                      We will reach out to you soon. 😊
                    </p>
                  </div>

                  <div className="flex justify-center items-center sm:pt-8">
                    {/* Already saved; this only resets the form for a new sign-up */}
                    <Button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="w-[100px] h-[30px] sm:w-[140px] sm:h-[50px] mt-3 py-2 rounded-full font-semibold cursor-pointer bg-[var(--color-primary)] hover:bg-orange-600"
                    >
                      Start Over
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
