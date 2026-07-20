"use client";

import AboutContent from "./AboutContent";
import AboutImage from "./AboutImage";
import AboutStats from "./AboutStats";

import styles from './About.module.css';

export default function About() {
  return (
    <section
      id="about"
      className={`relative overflow-hidden bg-[#07111C] py-20 lg:py-32 scroll-mt-28 ${styles.aboutSection}`}
    >
      <div className="relative z-10 w-full px-[15px]">
        {/* Hero */}
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left */}
          <div className="flex justify-center lg:justify-start overflow-hidden">
            <AboutContent />
          </div>

          {/* Right */}
          <div className="flex justify-center lg:justify-end overflow-hidden">
            <AboutImage />
          </div>
        </div>

        {/* Stats */}
        <div className={`mx-auto ${styles.statsContainer}`}>
          <AboutStats />
        </div>
      </div>
    </section>
  );
}
