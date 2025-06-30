import React from "react";

const AboutLenka: React.FC = () => {
  return (
    <section className=" py-10 px-9 bg-[#272727]  ">
      <div className="bg-[#F15C36] overflow-hidden  rounded-lg p-5 ">
        <div className="flex flex-col lg:flex-row items-center gap-6">
          <div className="lg:w-1/2">
            <h1 className="text-[44px] font-extrabold text-white mb-4">
              About Me
            </h1>
            <p className="text-white text-lg">
              I am a European Certified Personal Trainer and Strength Coach with
              a passion for powerlifting. My journey in fitness has been driven
              by dedication and consistency, and I strive to inspire others to
              achieve their goals.
            </p>
          </div>
          <div className="lg:w-1/2">
            <img
              src="/images/trainer/home_image_1.png"
              alt="Lenka"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutLenka;
