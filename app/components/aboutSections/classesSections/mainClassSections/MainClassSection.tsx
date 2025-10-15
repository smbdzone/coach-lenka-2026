"use client";
import React, { FC, useEffect, useState } from "react";
import ArrowRightSectionAnimated from "@/app/components/shared/common/arrowRightAnimate/ArrowRightSectionAnimated";
import ClassCard from "./ClassCard";
import ContactConsultation from "@/app/components/contactSections/ContactConsultation";
import Link from "next/link";
import { fetchAllClasses } from "@/app/services/classService";

interface ClassType {
  id: number;
  title: string;
  description: string;
  bannerUrl: string;
  imageUrl: string;
  createdAt: string;
}

const MainClassSection: FC = () => {
  const [classes, setClasses] = useState<ClassType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadClasses() {
      try {
        const data = await fetchAllClasses();
        setClasses(data);
      } catch (error) {
        console.error("❌ Error fetching classes:", error);
      } finally {
        setLoading(false);
      }
    }

    loadClasses();
  }, []);

  if (loading) {
    return (
      <div className="text-white text-center py-20">
        Loading available classes...
      </div>
    );
  }

  if (!classes.length) {
    return (
      <div className="text-white text-center py-20">
        No classes available right now.
      </div>
    );
  }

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
                image={classItem.bannerUrl}
                subTitle={classItem.description?.split(" ")?.[0] || ""}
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
