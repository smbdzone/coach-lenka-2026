import ServiceDetail from "@/app/components/serviceSections/ServiceDetail";
import React from "react";

const services = [
  {
    title: "Custom Fitness &",
    highlight: "Meal Plans",
    imageSrc: "/images/services/strength.png",
    description: [
      "Training and meal plans built around your goals, your schedule and the food you enjoy.",
    ],
    border: true,
    bg: false,
  },
  {
    title: "Home-Based",
    highlight: "Exercises",
    imageSrc: "/images/services/onlineClasses.png",
    description: [
      "Effective workouts you can do at home with little or no equipment.",
    ],
    border: true,
    bg: false,
  },
  {
    title: "Personalized",
    highlight: "Progress Tracking",
    imageSrc: "/images/services/strength.png",
    description: [
      "Regular check-ins to track your progress and adjust your plan as you go.",
    ],
    border: true,
    bg: true,
  },
  {
    title: "Meal Plans For Weight",
    highlight: "Loss, Muscle Gain",
    imageSrc: "/images/services/weightLoose.png",
    description: [
      "Nutrition plans matched to your goal, whether that is losing weight or building muscle.",
    ],
    border: true,
    bg: true,
  },
  {
    title: "Weekly workout",
    highlight: "Plans",
    imageSrc: "/images/services/weightLoose1.png",
    description: [
      "A clear plan for every week, so you always know what to train and when.",
    ],
    border: true,
    bg: true,
  },
  {
    title: "Easy-to-follow",
    highlight: "Healthy Eating Habits",
    imageSrc: "/images/services/strength.png",
    description: [
      "Simple, practical habits that make healthy eating easier to keep up.",
    ],
    border: false,
    bg: false,
  },
];

const ServiceDetailPage: React.FC = () => {
  return (
    <div className="bg-[#272727] pb-10 text-white">
      {services.map((service, idx) => {
        return (
          <div
            key={idx}
            className={`relative ${
              services.length - 1 === idx
                ? ""
                : "bg-[url('/images/background_shapes/sessionBorderBottom.png')] bg-no-repeat bg-contain bg-bottom pb-5 sm:pb-[40px]"
            }`}
          >
            <div className="">
              <ServiceDetail
                title={service.title}
                highlight={service.highlight}
                imageSrc={service.imageSrc}
                description={service.description}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ServiceDetailPage;
