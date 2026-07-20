"use client";

import HeroMedia from "./HeroMedia";
import HeroContent from "./HeroContent";
import HeroBottomStrip from "./HeroBottomStrip";

export default function Hero() {
  return (
    <section className="relative bg-[#07111C]">

      {/* Hero */}
      <div className="flex min-h-screen">

        {/* Left Image */}
        <div className="relative hidden w-[60%] lg:block">
          <HeroMedia />
        </div>

        {/* Right Content */}
        <div className="relative flex w-full items-center lg:w-[40%]">

          {/* Background Gradient */}
          <div
            className="
              absolute
              inset-0
              bg-gradient-to-l
              from-[#07111C]/45
              via-[#07111C]/20
              to-transparent
            "
          />

          {/* Hero Content */}
          <div
            className="
              relative
              z-10
              flex
              w-full
              items-center
              px-10
              py-24
              md:px-16
              lg:px-20
              xl:px-24
            "
          >
            <HeroContent />
          </div>

        </div>

      </div>

      {/* Floating YouTube Cards */}
      <div
        className="
          relative
          z-30
          w-full
          -translate-y-20
          pb-20
        "
      >
        <HeroBottomStrip />
      </div>

    </section>
  );
}
