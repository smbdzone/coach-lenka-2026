import React, { FC } from "react";
import Image from "next/image";

interface ClassCardProps {
  title?: string;
  image?: string;
  subTitle?: string;
}

const ClassCard: FC<ClassCardProps> = ({ title, subTitle, image }) => {
  const imageSrc = image ?? "/default-image.png"; // Provide a valid default image path

  return (
    <div className="mb-10">
      <div className="mb-7">
        <Image
          src={imageSrc}
          alt={title ?? "Class image"}
          width={470}
          height={330}
          className="object-cover rounded-lg"
          quality={100}
        />
      </div>
      <h1 className="text-[25px] flex items-center gap-2 underline   font-[700]">
        <span className="text-[rgba(241,92,54,1)] underline">{title}</span>

        {subTitle}
      </h1>
    </div>
  );
};

export default ClassCard;
