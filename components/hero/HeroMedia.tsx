"use client";

import Image from "next/image";

export default function HeroMedia() {
  return (
    <div className="relative h-full w-full overflow-hidden">

      {/* Main Hero Image */}

      <Image
        src="/images/hero/hero.jpg"
        alt="Bhanupriya Healing Coach"
        fill
        priority
        className="
          object-cover
          object-center
          select-none
        "
      />

      {/* Main Overlay */}

      <div className="absolute inset-0 bg-black/15" />

      {/* Left Shadow */}

      <div
        className="
          absolute
          inset-y-0
          left-0
          w-1/2
          bg-gradient-to-r
          from-black/35
          to-transparent
        "
      />

      {/* Right Gradient */}

      <div
        className="
          absolute
          inset-y-0
          right-0
          w-1/3
          bg-gradient-to-l
          from-[#07111C]
          via-[#07111C]/60
          to-transparent
        "
      />

      {/* Bottom Fade */}

      <div
        className="
          absolute
          bottom-0
          left-0
          h-40
          w-full
          bg-gradient-to-t
          from-[#07111C]
          via-[#07111C]/20
          to-transparent
        "
      />

      {/* Premium Gold Glow */}

      <div
        className="
          absolute
          left-[20%]
          top-1/2
          h-[500px]
          w-[500px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#D4AF37]/10
          blur-[160px]
        "
      />

      {/* Luxury Vignette */}

      <div
        className="
          absolute
          inset-0
          shadow-[inset_0_0_220px_rgba(0,0,0,0.35)]
        "
      />

    </div>
  );
}