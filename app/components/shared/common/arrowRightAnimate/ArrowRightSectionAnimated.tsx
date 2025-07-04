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
        classes ? "gap-4 sm:gap-8" : "gap-3 sm:gap-6 "
      } w-fit border-y border-gray-700 px-2 sm:px-4 py-1 sm:py-2 mb-2`}
    >
      {[0, 1, 2].map((_, i) => (
        <ChevronRight
          key={i}
          className={`sm:w-5 sm:h-5 w-3 h-3 text-orange-500 ${styles.arrow}`}
        />
      ))}
    </div>
  );
};

export default ArrowRightSectionAnimated;
