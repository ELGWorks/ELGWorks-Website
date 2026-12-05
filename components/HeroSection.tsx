"use client";

import { useEffect, useState } from "react";
import PaperPlaneScene from "./PaperPlaneScene";

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY < 600);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <section
      id="home"
      className="relative isolate flex flex-col min-h-svh justify-center overflow-hidden bg-[#1E1E1E] text-[#EDEAE4] px-5 sm:px-5 md:px-5 lg:px-35 xl:px-70 z-[3]"
    >
      {/* WebGL background */}
      <PaperPlaneScene
        color="#FF2828"
        background="#111111"
        gridColor="#474747"
        exitMinWidth={1024}
        className="pointer-events-none z-0 animate-[jumpIn_0.7s_ease-out_both]"
      />

      {/* Fade into the next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-b from-transparent to-[#111111]" />

      {/* Hero content */}
      <div className="z-10 pt-70 lg:pt-0 lg:w-[500px] xl:w-[600px] animate-[jumpIn_0.7s_ease-out_both]">
        <div
          className={`transition-[opacity,transform] duration-700 ease-in-out ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <h1 className="text-[25px] sm:text-[30px] md:text-[40px] font-bold leading-relaxed mb-3 ">
            Bright ideas can be as simple as a{" "}
            <span className="text-[#FF2828]">paper plane</span>.
          </h1>

          <p className="text-[#9a9894] leading-relaxed mb-5 sm:text-[16px] md:text-[18px]">
            Creating simple, efficient and secure software solutions.
          </p>

          <a
            href="#contact"
            className="inline-block rounded-full bg-[#EDEAE4] px-5 py-3 text-[15px] text-[#1E1E1E] md:text-[20px] hover:text-[#FF2828] transition-colors duration-300"
          >
            Start a project
          </a>
        </div>
      </div>
    </section>
  );
}
