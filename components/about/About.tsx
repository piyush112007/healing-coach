"use client";

import AboutContent from "./AboutContent";
import AboutImage from "./AboutImage";
import AboutStats from "./AboutStats";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#07111C] py-20 lg:py-32 scroll-mt-28" style={{ paddingTop: '4rem' }}
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/5 blur-[180px]" />
        <div className="absolute -left-40 top-20 h-72 w-72 rounded-full bg-[#D4AF37]/5 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-72 w-72 rounded-full bg-[#D4AF37]/5 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1250px] px-8 sm:px-12 md:px-16 xl:px-20">
        {/* Hero */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left */}
          <div className="flex justify-center lg:justify-start overflow-hidden" style={{ paddingLeft: '2rem' }}>
            <AboutContent />
          </div>

          {/* Right */}
          <div className="flex justify-center lg:justify-end overflow-hidden" style={{ paddingRight: '2rem' }}>
            <AboutImage />
          </div>
        </div>

        {/* Stats */}
        <div style={{ marginTop: '40px', paddingRight: '2rem', paddingLeft: '2rem' }} className="mx-auto">
          <AboutStats />
        </div>
      </div>
    </section>
  );
}
