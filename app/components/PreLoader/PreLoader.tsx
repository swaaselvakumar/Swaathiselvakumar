"use client";
import { useEffect } from "react";
import { preLoaderAnim } from "./loader";
import "./preloader.css";

const PreLoader = () => {
  useEffect(() => {
    preLoaderAnim();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="preloader gap-[6px] overflow-hidden text-[14px] sm:gap-[10px] sm:text-[16px] md:text-[18px] lg:text-[20px]"
    >
      <div className="texts-container flex h-60 items-center justify-center gap-[8px] overflow-hidden text-[14px] font-extrabold tracking-wider text-[#e4ded7] opacity-0 sm:gap-[12px] sm:text-[16px] md:text-[18px] lg:text-[20px]">
        <span>Code.</span>
        <span className="text-[#65d6c0]">Learn.</span>
        <span>Build.</span>
      </div>
    </div>
  );
};

export default PreLoader;
