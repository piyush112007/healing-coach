"use client";

import Image from "next/image";

export default function AboutImage() {
  return (
    <div className="flex justify-center lg:justify-end">
      <div className="relative w-full max-w-[680px]">
        {/* Background Glow */}
        <div className="absolute inset-0 rounded-[36px] bg-[#D4AF37]/10 blur-3xl" />

        {/* Decorative Frame */}
        <div className="absolute -inset-4 rounded-[42px] border border-[#D4AF37]/20" />

        {/* Accent Corner */}
        <div className="absolute -left-4 -top-4 h-24 w-24 rounded-tl-[40px] border-l-2 border-t-2 border-[#D4AF37]/60" />

        {/* Image */}
        <Image
          src="/images/about/about.jpg"
          alt="Bhanupriya Healing Coach"
          width={760}
          height={950}
          priority
          className="
            relative
            z-10
            w-full
            rounded-[32px]
            border
            border-white/10
            object-cover
            shadow-[0_35px_90px_rgba(0,0,0,0.55)]
            transition-all
            duration-700
            hover:-translate-y-2
            hover:scale-[1.02]
          "
        />

        {/* Bottom Accent */}
        <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-br-[40px] border-b-2 border-r-2 border-[#D4AF37]/60" />
      </div>
    </div>
  );
}
