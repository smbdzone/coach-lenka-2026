"use client";

import { useState } from "react";
import Button from "../shared/common/Button";

interface FormData {
  fullName: string;
  lastName: string;
  email: string;
  interest: string;
  workoutType: string;
  bodyType: string;
}

export default function MultiStepOnboarding() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    lastName: "",
    email: "",
    interest: "",
    workoutType: "",
    bodyType: "",
  });

  const totalSteps = 5;
  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    console.log("Form submitted:", formData);
    alert("Onboarding completed!");
    setFormData({
      fullName: "",
      lastName: "",
      email: "",
      interest: "",
      workoutType: "",
      bodyType: "",
    });
    setCurrentStep(1);
  };

  const isStep1Valid = formData.fullName && formData.lastName && formData.email;
  const isStep2Valid = formData.interest !== "";
  const isStep3Valid = formData.workoutType !== "";
  const isStep4Valid = formData.bodyType !== "";

  return (
    <div className=" flex items-center justify-center sm:px-4">
      <div className="w-full p-3 sm:p-6 lg:p-8 bg-[url('/images/background_shapes/Rectangle10.png')] bg-[length:100%_100%]  bg-center  ">
        {/* Step 1 */}
        {currentStep === 1 && (
          <div className="space-y-3 sm:space-y-8">
            <div className="flex justify-between items-center border-b border-white/25 py-2 sm:py-4 lg:py-6">
              <h2 className="text-[12px] md:text-[22px] lg:text-[28px] font-semibold text-white">
                If you’re ready to start, get in touch with us!👇
              </h2>
              <p className="text-white text-[12px] sm:text-[24px]">01/04</p>
            </div>

            <div className="space-y-4 mt-2 sm:mt-4 sm:pt-8 border-b border-white/25 pb-4 sm:pb-15 lg:pb-20">
              <p className="text-white text-[9px] md:text-[20px] font-semibold mb-6">
                Hi, 👋 what’s your name & Email?
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                <input
                  placeholder="First Name"
                  value={formData.fullName}
                  onChange={(e) =>
                    handleInputChange("fullName", e.target.value)
                  }
                  className="bg-transparent border text-[12px] sm:text-sm border-white text-white placeholder-gray-400 rounded sm:rounded-md  px-2 py-1 sm:px-3 sm:py-2"
                />
                <input
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={(e) =>
                    handleInputChange("lastName", e.target.value)
                  }
                  className="bg-transparent border border-white text-[12px] sm:text-sm text-white placeholder-gray-400 rounded sm:rounded-md sm:px-3 sm:py-2 px-2 py-1"
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="bg-transparent border col-span-2 text-[12px] sm:text-sm  sm:col-span-1 border-white text-white placeholder-gray-400 rounded sm:rounded-md  px-2 py-1 sm:px-3 sm:py-2"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <Button
                onClick={handleNext}
                disabled={!isStep1Valid}
                type="button"
                className="bg-[var(--color-primary)] cursor-pointer hover:bg-orange-600 w-[80px] h-[30px] sm:w-[120px] sm:h-[50px] text-white rounded-full disabled:opacity-50"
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
              <h2 className="text-[12px] md:text-[22px] lg:text-[28px]  font-semibold text-white">
                Help us get to know you 😊
              </h2>
              <p className="text-gray-400 text-[12px] sm:text-[24px]">02/04</p>
            </div>

            <p className="text-white text-[9px] md:text-[20px] font-semibold mb-4  lg:mb-8 ">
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
                  onClick={() => handleInputChange("interest", option.id)}
                  className={`sm:w-[150px] w-[65px] h-[65px] sm:h-[150px] lg:w-[180px] lg:h-[180px] aspect-square cursor-pointer rounded-full hover:bg-[#59342b]  bg-[#191919] transition-all ${
                    formData.interest === option.id
                      ? " bg-[rgba(241,92,54,1)]"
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

            <div className="flex justify-between">
              <Button
                type="button"
                onClick={handleBack}
                className="border border-gray-600 cursor-pointer text-white hover:bg-gray-700  w-[80px] h-[30px] sm:w-[120px] sm:h-[50px] rounded-full"
              >
                Back
              </Button>
              <Button
                type="button"
                onClick={handleNext}
                disabled={!isStep2Valid}
                className="bg-[var(--color-primary)] cursor-pointer hover:bg-orange-600 text-white  w-[80px] h-[30px] sm:w-[120px] sm:h-[50px] rounded-full disabled:opacity-50"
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
              <h2 className="text-[12px] md:text-[22px] lg:text-[28px]  font-semibold text-white">
                Help us get to know you 😊
              </h2>
              <p className="text-white text-[12px] sm:text-[24px]">03/04</p>
            </div>

            <p className="text-white text-[9px] md:text-[20px] font-semibold mb-4  lg:mb-8  ">
              What type of workouts interest you the most? 🤔
            </p>
            <div className="flex justify-center gap-3 sm:gap-6 mb-2 sm:mb-8 border-b border-white/25  sm:pb-4 ">
              {[
                {
                  id: "cardio",
                  label: "Cardio & Endurance",

                  bg:
                    formData.workoutType === "cardio"
                      ? "bg-[rgba(241,92,54,1)]"
                      : "bg-[#191919]",
                },
                {
                  id: "functional",
                  label: "Functional Fitness",

                  bg:
                    formData.workoutType === "functional"
                      ? "bg-[rgba(241,92,54,1)]"
                      : "bg-[#191919]",
                },
                {
                  id: "yoga",
                  label: "Yoga & Flexibility",

                  bg:
                    formData.workoutType === "yoga"
                      ? "bg-[rgba(241,92,54,1)]"
                      : "bg-[#191919]",
                },
              ].map((opt) => (
                <div key={opt.id} className="mr-4">
                  <Button
                    type="button"
                    onClick={() => handleInputChange("workoutType", opt.id)}
                    className={`sm:w-[150px] w-[65px] h-[65px] sm:h-[150px] lg:w-[180px] lg:h-[180px] hover:cursor-pointer ${opt.bg} font-normal  rounded-full hover:bg-orange-500/25 transition-all mb-3`}
                  >
                    <p className="text-white text-[8px] sm:text-[12px] font-normal">
                      {opt.label}
                    </p>
                  </Button>
                </div>
              ))}
            </div>

            <div className="flex justify-between gap-3">
              <Button
                type="button"
                onClick={handleBack}
                className=" border border-gray-600 cursor-pointer text-white hover:bg-gray-700  w-[80px] h-[30px] sm:w-[120px] sm:h-[50px] rounded-full"
              >
                Back
              </Button>
              <Button
                type="button"
                onClick={handleNext}
                disabled={!isStep3Valid}
                className="bg-[var(--color-primary)] cursor-pointer hover:bg-orange-600 text-white w-[80px] h-[30px] sm:w-[120px] sm:h-[50px] rounded-full disabled:opacity-50"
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
              <h2 className="text-[12px] md:text-[22px] lg:text-[28px]  font-semibold text-white">
                Help us get to know you 😊
              </h2>
              <p className="text-white text-[12px] sm:text-[24px]">04/04</p>
            </div>

            <p className="text-white text-[9px] md:text-[20px] mb-2 sm:mb-4  lg:mb-8 ">
              Which one of these describes you the best?
            </p>
            <div className="flex justify-center gap-3 sm:gap-6 mb-2 sm:mb-8 border-b border-white/25 sm:pb-4 ">
              {[
                {
                  id: "slim",
                  label: "Slim",

                  bg:
                    formData.bodyType === "slim"
                      ? "bg-[rgba(241,92,54,1)]"
                      : "bg-[#191919]",
                },
                {
                  id: "athletic",
                  label: "Athletic",

                  bg:
                    formData.bodyType === "athletic"
                      ? "bg-[rgba(241,92,54,1)]"
                      : "bg-[#191919]",
                },
                {
                  id: "curvy",
                  label: "Curvy",

                  bg:
                    formData.bodyType === "curvy"
                      ? "bg-[rgba(241,92,54,1)]"
                      : "bg-[#191919]",
                },
              ].map((opt) => (
                <div key={opt.id} className="mr-4">
                  <Button
                    type="button"
                    onClick={() => handleInputChange("bodyType", opt.id)}
                    className={`sm:w-[150px] w-[65px] h-[65px] sm:h-[150px] lg:w-[180px] lg:h-[180px] cursor-pointer ${opt.bg} rounded-full hover:bg-orange-500/25 transition-all mb-3`}
                  >
                    <p className="text-white text-[8px] sm:text-[12px] font-normal">
                      {opt.label}
                    </p>
                  </Button>
                </div>
              ))}
            </div>

            <div className="flex justify-between gap-3">
              <Button
                type="button"
                onClick={handleBack}
                className=" border border-white/20 text-white cursor-pointer hover:bg-gray-700 w-[80px] h-[30px] sm:w-[120px] sm:h-[50px] rounded-full"
              >
                Back
              </Button>
              <Button
                type="button"
                onClick={handleNext}
                disabled={!isStep4Valid}
                className=" bg-[var(--color-primary)]  hover:bg-orange-600 cursor-pointer text-white w-[80px] h-[30px] sm:w-[120px] sm:h-[50px] rounded-full disabled:opacity-50"
              >
                Done
              </Button>
            </div>
          </div>
        )}
        {/* Step 5 - Completion */}
        {currentStep === 5 && (
          <div className=" flex items-center justify-center sm:p-4 sm:pt-10">
            <div
              className="
        w-full              /* full width */
     
        rounded-lg          /* optional rounding */
        sm:p-8
        "
            >
              <div className="text-center space-y-3 sm:space-y-6">
                <div className="space-y-2 sm:space-y-4">
                  <h1 className="text-[15px] sm:text-2xl font-semibold text-white">
                    Thank you for submitting! 🎉
                  </h1>
                  <p className="text-gray-300">
                    We will reach out to you soon. 😊
                  </p>
                </div>

                <div className="flex justify-between items-center sm:pt-8">
                  <Button
                    type="button"
                    className=" border border-white/20 text-white cursor-pointer hover:bg-gray-700 w-[80px] h-[30px] sm:w-[120px] sm:h-[50px] rounded-full"
                    onClick={() => {
                      handleBack();
                    }}
                  >
                    Back
                  </Button>
                  <Button
                    type="button"
                    className=" bg-[var(--color-primary)]  hover:bg-orange-600 cursor-pointer text-white w-[100px] h-[30px] sm:w-[140px] sm:h-[50px] rounded-full disabled:opacity-50"
                    onClick={() => {
                      handleComplete();
                    }}
                  >
                    Start Over
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
