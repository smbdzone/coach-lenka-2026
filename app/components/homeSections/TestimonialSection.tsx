"use client";
import React from "react";

import Image from "next/image";
import Button from "../shared/common/Button";

interface Person {
  image: string;
  logo: string;
  title: string;
  role: string;
  description: string;
  smDescription?: string;
}

const TestimonialSection = () => {
  const [currPeople, setCurrentPeople] = React.useState<number>(0);
  const people: Person[] = [
    {
      image: "/images/trainer/home_image_4.png",
      logo: "/images/logos/Logo.png",
      title: "Wanda",
      role: "School Teacher",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.”",
      smDescription:
        "lorem Ipsum is simply dummy text of the printing and typesetting industry.lorem Ipsum is simply dummy text of the printing and typesetting industry.type and scrambled it to make a type specimen boo",
    },
    {
      image: "/images/trainer/home_image_3.png",
      logo: "/images/logos/Logo.png",
      title: "Samina",
      role: "School Teacher",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.”",
      smDescription:
        "lorem Ipsum is simply dummy text of the printing and typesetting industry.lorem Ipsum is simply dummy text of the printing and typesetting industry.type and scrambled it to make a type specimen boo",
    },
    {
      image: "/images/trainer/home_image_4.png",
      logo: "/images/logos/Logo.png",
      title: "Jasmine",
      role: "School Teacher",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.”",
      smDescription:
        "lorem Ipsum is simply dummy text of the printing and typesetting industry.lorem Ipsum is simply dummy text of the printing and typesetting industry.type and scrambled it to make a type specimen boo",
    },
    {
      image: "/images/trainer/home_image_4.png",
      logo: "/images/logos/Logo.png",
      title: "Bell",
      role: "School Teacher",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.”",
      smDescription:
        "lorem Ipsum is simply dummy text of the printing and typesetting industry.lorem Ipsum is simply dummy text of the printing and typesetting industry.type and scrambled it to make a type specimen boo",
    },
    {
      image: "/images/trainer/home_image_4.png",
      logo: "/images/logos/Logo.png",
      title: "Wanda",
      role: "School Teacher",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.”",

      smDescription:
        "lorem Ipsum is simply dummy text of the printing and typesetting industry.lorem Ipsum is simply dummy text of the printing and typesetting industry.type and scrambled it to make a type specimen boo",
    },
  ];

  const handleClickNext = (): void => {
    setCurrentPeople((prev: number) => (prev + 1) % people.length);
  };
  const handleClickRight = (): void => {
    setCurrentPeople((prev: number) =>
      prev === 0 ? people.length - 1 : prev - 1,
    );
  };

  return (
    <div>
      {people.map(
        (person, index) =>
          currPeople === index && (
            <div
              key={index}
              className="flex gap-10  relative bg-[#191919]  justify-between items-start py-4 px-2  sm:px-8  rounded-lg shadow-lg "
            >
              <Image
                width={400}
                height={600}
                src={person.image}
                alt={person.title}
                className="rounded-md w-[100px] h-[250px] sm:w-[320px] sm:h-[450px]  lg:w-[350px] lg:h-[500px] xl:w-[400px] xl:h-[600px] "
              />
              <button className="flex absolute bottom-5 left-2  sm:bottom-10 sm:left-12 items-center justify-between gap-2 w-[100px]  sm:w-[250px] xl:w-[310px] px-3 py-1 sm:px-5 sm:py-4 rounded-full bg-[#bebebe33] backdrop-blur-[6px] hover:bg-[#bebebe55] transition">
                <span className="text-white text-[6px] sm:text-[15px] xl:text-[20px] font-medium">
                  Watch Testimonial
                </span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3 sm:w-6 sm:h-6 fill-white"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>

              <div className="flex flex-col justify-start lg:mt-5 items-start text-white">
                <Image
                  src={person.logo}
                  alt={`${person.title} logo`}
                  className="mb-4 lg:mb-8 sm:w-[180px] w-[100px] h-[20px] sm:h-[30px] lg:w-[210px] lg:h-[40px]"
                  width={210}
                  height={40}
                />
                <p className="text-gray-300 hidden sm:inline-block text-[9px] sm:text-[13px] lg:text-[17px]  xl:text-xl border-b-1 border-white/25 leading-relaxed pb-3 lg:pb-8 mb-1 lg:mb-4">
                  {person.description}
                </p>
                <p className="text-gray-300 sm:hidden text-[9px] sm:text-[13px] lg:text-[17px]  xl:text-xl border-b-1 border-white/25 leading-relaxed pb-3 lg:pb-8 mb-1 lg:mb-4">
                  {person.smDescription}
                </p>
                <h3 className="text-[13px] sm:text-xl font-semibold sm:mb-1 mt-1 sm:mt-2">
                  {person.title}
                </h3>
                <p className="text-gray-400 mb-1 text-[10px] sm:text-lg sm:mb-2">
                  {person.role}
                </p>
              </div>
              <div className="flex gap-2 lg:gap-4 mt-4 absolute bottom-15 sm:bottom-8 left-50 sm:left-100 lg:left-1/2 transform -translate-x-1/2">
                {[1, 2, 3, 4, 5].map((_, index) => (
                  <div
                    key={index}
                    className={`relative w-1 h-1 sm:w-3 sm:h-3 rounded-full mx-1 ${
                      currPeople === index
                        ? "bg-[#F15C36] after:content-[''] after:absolute after:inset-0 after:m-auto sm:after:w-5 after:w-2 after:h-2 sm:after:h-5 after:rounded-full after:-left-0.5 sm:after:-left-1 after:bg-[#F15C36]/50"
                        : "bg-white/25"
                    }`}
                  />
                ))}
              </div>
              <div className="flex justify-center gap-4 mt-6 absolute bottom-6 lg:bottom-8 right-8 sm:right-5 lg:right-8">
                {/* Left Arrow */}
                <Button
                  type="button"
                  onClick={handleClickRight}
                  aria-label="Previous Testimonial"
                  className="rounded-full border-2 cursor-pointer border-white bg-transparent text-white w-[50px] h-[20px]  sm:w-[90px] sm:h-[30px]  lg:w-[110px] lg:h-[40px] flex items-center justify-center"
                >
                  <Image
                    src={"/images/icons/whiteArrowLeft.png"}
                    alt="Left Arrow"
                    className="w-2 h-2 sm:w-4 sm:h-4"
                    width={16}
                    height={16}
                  />
                </Button>

                {/* Right Arrow */}
                <Button
                  type="button"
                  onClick={handleClickNext}
                  aria-label="Next Testimonial"
                  className="rounded-full border-2 cursor-pointer border-white bg-transparent text-white  w-[50px] h-[20px]  sm:w-[90px] sm:h-[30px]  lg:w-[110px] lg:h-[40px] flex items-center justify-center"
                >
                  <Image
                    src={"/images/icons/whiteArrowRight.png"}
                    alt="Right Arrow"
                    className="w-2 h-2 sm:w-4 sm:h-4"
                    width={16}
                    height={16}
                  />
                </Button>
              </div>
            </div>
          ),
      )}
    </div>
  );
};

export default TestimonialSection;
