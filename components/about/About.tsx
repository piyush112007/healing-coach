"use client";

import AboutContent from "./AboutContent";
import AboutImage from "./AboutImage";
import AboutStats from "./AboutStats";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#07111C] py-24 lg:py-36 scroll-mt-28"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/5 blur-[180px]" />

        <div className="absolute -left-40 top-20 h-72 w-72 rounded-full bg-[#D4AF37]/5 blur-[120px]" />

        <div className="absolute -right-40 bottom-0 h-72 w-72 rounded-full bg-[#D4AF37]/5 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1450px] px-6 sm:px-8 lg:px-14 xl:px-20">
        {/* Hero */}
        <div className="grid items-center gap-16 lg:gap-24 xl:grid-cols-[52%_48%]">
          {/* Left */}
          <div className="flex justify-center xl:justify-start">
            <AboutContent />
          </div>

          {/* Right */}
          <div className="flex justify-center xl:justify-end">
            <AboutImage />
          </div>
        </div>

        {/* Divider */}
        <div className="mx-auto mt-24 mb-20 h-px w-full max-w-5xl bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />

        {/* Stats */}
        <div className="mx-auto max-w-6xl">
          <AboutStats />
        </div>
      </div>
    </section>
  );
}
