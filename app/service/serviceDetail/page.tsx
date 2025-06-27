import ServiceDetail from "@/app/components/service/ServiceDetail";
import React from "react";

const services = [
  {
    title: "Custom Fitness &",
    highlight: "Meal Plans",
    imageSrc: "/classes/strength.png",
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
    imageSrc: "/classes/onlineClasses.png",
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
    imageSrc: "/classes/strength.png",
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
    imageSrc: "/classes/weightLoose.png",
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
    imageSrc: "/classes/weightLoose1.png",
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
    imageSrc: "/classes/strength.png",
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
                : "bg-[url('/session/sessionBorderBottom.png')] bg-no-repeat bg-contain bg-bottom pb-[40px]"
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
