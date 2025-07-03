"use client";
import React, { useEffect, useState } from "react";

const useWindowWidth = () => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    setWidth(window.innerWidth); // set initially
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return width;
};

const DiagonalStrips = () => {
  const words: string[] = ["TRAINING", "DEDICATION", "CONSISTENCY"];
  const width = useWindowWidth();

  const stripPosition = width < 377 ? "bottom-13" : "bottom-5.5 sm:bottom-2";

  return (
    <div
      className={`absolute inset-0 ${stripPosition} flex flex-col items-center justify-center overflow-hidden pointer-events-none`}
    >
      {/* First Strip */}
      <div className="relative w-full h-[20px] sm:h-[30px] -rotate-[6deg] scale-125 z-15">
        <div className="absolute w-full h-full bg-[#333946] flex items-center">
          <div className="animate-marquee whitespace-nowrap flex items-center">
            {Array(20)
              .fill(0)
              .map((_, i) => (
                <span
                  key={i}
                  className="mx-4 text-xs text-white   tracking-widest flex gap-6 items-center"
                >
                  <div className="bg-[#F15C36] w-1 h-1 rounded-full" />{" "}
                  {words[i % words.length]}
                </span>
              ))}
          </div>
        </div>
      </div>

      {/* Second Strip (crossing) */}
      <div className="relative w-full h-[20px] sm:h-[30px] rotate-[6deg] scale-125 -mt-5 sm:-mt-10 z-20">
        <div className="absolute w-full h-full bg-white flex items-center">
          <div className="animate-marquee-reverse whitespace-nowrap flex items-center">
            {Array(20)
              .fill(0)
              .map((_, i) => (
                <span
                  key={i}
                  className="mx-4 text-xs text-black tracking-widest flex gap-6 items-center"
                >
                  <div className="bg-[#F15C36] w-1 h-1 rounded-full" />{" "}
                  {words[i % words.length]}
                </span>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiagonalStrips;
