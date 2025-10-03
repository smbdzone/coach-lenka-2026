import ArrowRightSectionAnimated from "@/app/components/shared/common/arrowRightAnimate/ArrowRightSectionAnimated";
import React, { FC } from "react";
import ClassCard from "./ClassCard";
import ContactConsultation from "@/app/components/contactSections/ContactConsultation";
import Link from "next/link";

interface Class {
  id: number;
  title: string;
  image: string;
  subTitle: string;
}
const MainClassSection: FC = () => {
  const classes: Class[] = [
    {
      id: 1,
      title: "Strength",
      subTitle: "Power Training",
      image: "/images/services/strength.png",
    },
    {
      id: 2,
      title: "Weight",
      subTitle: "Loss",
      image: "/images/services/weightLoose.png",
    },
    {
      id: 3,
      title: "Functional",
      subTitle: "Training",
      image: "/images/services/functionalTrainning.png",
    },
    {
      id: 4,
      title: "Online ",
      subTitle: "Training",
      image: "/images/services/onlineClasses.png",
    },
  ];
  return (
    <div>
      <div className="sm:mb-10 px-5 mb-5 sm:px-10 lg:px-20">
        <h1 className="text-[19px] sm:text-[30px] lg:text-[40px] font-bold text-white mb-2">
          Book Your <span className="text-[rgba(241,92,54,1)]">Slot Now</span>
        </h1>
        <ArrowRightSectionAnimated />
        <p>
          Select any class from the following classes and fill the form to book
          your slot in the class of your choice. You can book 1 session, 8
          sessions, 12 sessions or 16 sessions according to your own preference.{" "}
          <br />
          <br />
          It takes only one minute to fill the form.
        </p>
      </div>
      <div className="sm:mb-15 px-5 mb-5 sm:px-10 lg:px-20">
        <h1 className="text-[19px] sm:text-[30px] lg:text-[40px] font-bold text-white mb-2">
          Training <span className="text-[rgba(241,92,54,1)]">Classes</span>
        </h1>
        <ArrowRightSectionAnimated />
      </div>

      {/* cards */}
      <section className="flex relative justify-center items-center gap-10">
        <section className="grid grid-cols-1 justify-center items-center md:grid-cols-2 lg:grid-cols-2 gap-x-25 px-5">
          {classes.map((classItem) => (
            <Link key={classItem.id} href={`/service/classes/${classItem.id}`}>
              <ClassCard
                title={classItem.title}
                image={classItem.image}
                subTitle={classItem.subTitle}
              />
            </Link>
          ))}
        </section>
      </section>

      {/* consultation section */}
      <section className=" mb-10 px-3 sm:px-0 sm:mb-20 mt-10 sm:mt-10 xl:px-30 -left-1 relative ">
        <ContactConsultation classes={true} />
      </section>
    </div>
  );
};

export default MainClassSection;
