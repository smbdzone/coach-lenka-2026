import { ChevronRight } from "lucide-react";
import React from "react";
import styles from "./ArrowRightSection.module.css";

type classesType = {
  classes?: boolean;
};
const ArrowRightSectionAnimated = ({ classes }: classesType) => {
  return (
    <div
      className={`flex items-center ${
        classes ? "gap-8" : "gap-6 "
      } w-fit border-y border-gray-700 px-4 py-2 mb-2`}
    >
      {[0, 1, 2].map((_, i) => (
        <ChevronRight
          key={i}
          className={`w-5 h-5 text-orange-500 ${styles.arrow}`}
        />
      ))}
    </div>
  );
};

export default ArrowRightSectionAnimated;
