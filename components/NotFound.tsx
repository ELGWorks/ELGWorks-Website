"use client";

import PaperPlaneScene from "./PaperPlaneScene";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export function NotFound() {
  const [countdown, setCountdown] = useState(5);
  const router = useRouter();

  // 1. Tick down once per second
  useEffect(() => {
    const id = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(id); // stop the timer when the page unmounts
  }, []);

  // 2. Redirect when it hits 0
  useEffect(() => {
    if (countdown <= 0) {
      router.replace("/");
    }
  }, [countdown, router]);

  return (
    <section
      id="home"
      className="relative isolate flex flex-col min-h-svh justify-center overflow-hidden bg-[#1E1E1E] text-[#EDEAE4] px-5 sm:px-5 md:px-5 lg:px-35 xl:px-70"
    >
      {/* WebGL background */}
      <PaperPlaneScene
        color="#FF2828"
        background="#1E1E1E"
        gridColor="#474747"
        className="pointer-events-none z-0"
      />

      {/* Hero content */}
      <div className="z-10 pt-70 lg:pt-0 lg:w-[500px] xl:w-[600px]">
        <div>
          <h1 className="text-[25px] sm:text-[30px] md:text-[40px] font-bold leading-relaxed mb-3 text-white">
            404 | Page not found.
          </h1>

          <p className="text-[#9a9894] leading-relaxed mb-5 sm:text-[16px] md:text-[18px]">
            Redirecting to home in {countdown}...
          </p>
        </div>
      </div>
    </section>
  );
}
