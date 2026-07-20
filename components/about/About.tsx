"use client";

import AboutContent from "./AboutContent";
import AboutImage from "./AboutImage";
import AboutStats from "./AboutStats";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0f171d] py-20 lg:py-32 scroll-mt-28" style={{ paddingTop: '4rem' }}
    >
      <div className="relative z-10 mx-auto max-w-[1250px] px-8 sm:px-12 md:px-16 xl:px-20">
        {/* Hero */}
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left */}
          <div className="flex justify-center lg:justify-start overflow-hidden px-8 lg:px-12">
            <AboutContent />
          </div>

          {/* Right */}
          <div className="flex justify-center lg:justify-end overflow-hidden">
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
