"use client";

import HeroMedia from "./HeroMedia";
import HeroContent from "./HeroContent";

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden bg-[#07111C]">

      <div className="flex h-full">

        {/* LEFT SIDE */}
        <div className="relative hidden w-[58%] lg:block">
          <HeroMedia />
        </div>

        {/* RIGHT SIDE */}
       <div
  className="
    relative
    flex
    w-full
    items-center
    bg-transparent
    lg:w-[42%]
  "
>

          {/* Decorative Gradient */}
          <div
  className="
    absolute
    inset-0
    bg-gradient-to-l
    from-[#07111C]/40
    via-[#07111C]/15
    to-transparent
  "
/>


          {/* Content */}
          <div className="relative z-10 flex h-full w-full items-center px-12 md:px-20 lg:px-24 xl:px-28">
  <HeroContent />
</div>

        </div>

      </div>

    </section>
  );
}