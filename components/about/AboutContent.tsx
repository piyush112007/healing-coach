"use client";

export default function AboutContent() {
  return (
    <div className="max-w-[600px]">
      
      {/* Section Label */}
      <div className="mb-6 flex items-center gap-4">
        <div className="h-10 w-[2px] bg-[#D4AF37]" />
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[#D4AF37] sm:text-sm">
          ABOUT BHANUPRIYA
        </p>
      </div>

      {/* Heading */}
      <h2 className="font-serif leading-[1.1]">
        <span className="block text-5xl font-normal text-white sm:text-6xl lg:text-7xl">
          Hi,
        </span>
        <span className="mt-1 block text-5xl font-normal text-white sm:text-6xl lg:text-7xl">
          I&apos;m
        </span>
        <span className="mt-1 block text-6xl font-bold text-[#D4AF37] sm:text-7xl lg:text-[5.5rem]">
          Bhanupriya.
        </span>
      </h2>



      {/* Lead Paragraph */}
      <p className="mt-6 px-4 md:px-8 text-lg font-light leading-relaxed text-white/90 sm:text-xl md:text-[22px]">
        For over fifteen years, I have dedicated my life to the sacred arts of
        Reiki healing, Tarot divination, and spiritual mentorship.
      </p>

      {/* Body */}
      <div className="mt-6 space-y-5 px-4 md:px-8">
        <p className="text-sm font-light leading-relaxed text-white/70 sm:text-base">
          What began as a personal journey of healing has blossomed into a lifelong
          mission—to guide others toward discovering their inner light, emotional
          balance, and spiritual clarity.
        </p>



      </div>
    </div>
  );
}
