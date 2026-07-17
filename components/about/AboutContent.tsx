"use client";

export default function AboutContent() {
  return (
    <div className="max-w-2xl">
      {/* Section Label */}
      <div className="mb-10 flex items-center gap-4">
        <div className="h-14 w-[2px] rounded-full bg-[#D4AF37]" />

        <p className="text-xs font-medium uppercase tracking-[0.45em] text-[#D4AF37] md:text-sm">
          ABOUT BHANUPRIYA
        </p>
      </div>

      {/* Heading */}
      <h2 className="font-serif leading-[0.9]">
        <span className="block text-5xl font-light text-white sm:text-6xl lg:text-7xl">
          Hi,
        </span>

        <span className="mt-2 block text-5xl font-light text-white sm:text-6xl lg:text-7xl">
          I'm
        </span>

        <span className="mt-3 block text-6xl font-semibold text-[#D4AF37] sm:text-7xl lg:text-8xl xl:text-[5.6rem]">
          Bhanupriya.
        </span>
      </h2>

      {/* Lead Paragraph */}
      <p className="mt-12 text-xl font-light leading-relaxed text-white/95 md:text-2xl">
        For over fifteen years, I have dedicated my life to the sacred arts of
        Reiki healing, Tarot divination, and spiritual mentorship.
      </p>

      {/* Body */}
      <div className="mt-10 space-y-6">
        <p className="text-base leading-8 text-white/70 md:text-lg">
          What began as a deeply personal journey has evolved into a lifelong
          mission of helping others reconnect with their inner strength,
          clarity, and peace. Every individual deserves a space where healing
          feels safe, empowering, and transformative.
        </p>

        <p className="text-base leading-8 text-white/70 md:text-lg">
          By blending the timeless wisdom of Reiki, Tarot, and spiritual
          practices with compassionate guidance, I help people navigate life's
          challenges with confidence, balance, and renewed purpose.
        </p>

        <p className="text-base leading-8 text-white/70 md:text-lg">
          Every healing session, every course, and every spiritual practice is
          infused with intention, intuition, and genuine care—creating an
          experience that nurtures the mind, body, and soul.
        </p>
      </div>
    </div>
  );
}
