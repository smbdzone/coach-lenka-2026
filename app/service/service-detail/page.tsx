import ServiceDetail from "@/app/components/serviceSections/ServiceDetail";
import React from "react";

const services = [
  {
    title: "Custom Fitness &",
    highlight: "Meal Plans",
    imageSrc: "/images/services/strength.png",
    description: [
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      "It has been the industry's standard dummy text ever since the 1500s.",
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer.",
    ],
    border: true,
    bg: false,
  },
  {
    title: "Home-Based",
    highlight: "Exercises",
    imageSrc: "/images/services/onlineClasses.png",
    description: [
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      "It has been the industry's standard dummy text ever since the 1500s.",
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer.",
    ],
    border: true,
    bg: false,
  },
  {
    title: "Personalized",
    highlight: "Progress Tracking",
    imageSrc: "/images/services/strength.png",
    description: [
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      "It has been the industry's standard dummy text ever since the 1500s.",
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer.",
    ],
    border: true,
    bg: true,
  },
  {
    title: "Meal Plans For Weight",
    highlight: "Loss, Muscle Gain",
    imageSrc: "/images/services/weightLoose.png",
    description: [
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      "It has been the industry's standard dummy text ever since the 1500s.",
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer.",
    ],
    border: true,
    bg: true,
  },
  {
    title: "Weekly workout",
    highlight: "Plans",
    imageSrc: "/images/services/weightLoose1.png",
    description: [
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      "It has been the industry's standard dummy text ever since the 1500s.",
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer.",
    ],
    border: true,
    bg: true,
  },
  {
    title: "Easy-to-follow",
    highlight: "Healthy Eating Habits",
    imageSrc: "/images/services/strength.png",
    description: [
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      "It has been the industry's standard dummy text ever since the 1500s.",
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer.",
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
