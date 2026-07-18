"use client";

import Image from "next/image";

export default function AboutImage() {
  return (
    <div className="flex w-full justify-center lg:justify-end">
      <div className="relative w-full max-w-[650px] lg:max-w-[750px]">
        {/* Background Glow */}
        <div className="absolute -inset-4 rounded-[32px] bg-[#D4AF37]/10 blur-2xl" />

        {/* Outer Frame with Gold Border */}
        <div className="relative rounded-[24px] border border-[#D4AF37] p-2 shadow-2xl sm:p-3">
          {/* Top Right Highlight on Border */}
          <div className="absolute -top-[1px] right-[15%] h-[2px] w-24 bg-white/80 shadow-[0_0_15px_4px_rgba(255,255,255,0.6)] sm:w-32" />

          {/* Image Container */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] sm:aspect-[4/3] xl:aspect-[1.3/1]">
            <Image
              src="/images/about/about.jpg"
              alt="Bhanupriya Healing Coach"
              fill
              priority
              className="object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
