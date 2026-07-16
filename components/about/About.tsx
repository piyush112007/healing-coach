"use client";

import Image from "next/image";

export default function About() {
  return (
  <section
  id="about"
  className="
    relative
    overflow-hidden
    bg-[#07111C]
    pt-40
    pb-40
    scroll-mt-28
  "
>

      Background Glow
      <div
        className="
          absolute
          left-1/2
          top-1/2
          h-[900px]
          w-[900px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#D4AF37]/5
          blur-[180px]
        "
      />

      {/* Main Container */}
      <div
        className="
          relative
          z-10
          mx-auto
          max-w-[1750px]
          px-10
          lg:px-20
          xl:px-28
        "
      >

        <div
          className="
            grid
            items-center
            gap-20
            lg:grid-cols-[48%_52%]
          "
        >

          {/* LEFT CONTENT */}
<div
  className="
    ml-10
    md:ml-16
    lg:ml-24
    xl:ml-32
    max-w-[620px]
  "
>
            {/* Section Label */}
            <p className="text-[13px] uppercase tracking-[0.6em] text-[#D4AF37]/80">
              GET TO KNOW ME
            </p>

            <div className="h-8" />

            {/* Heading */}
            <h2 className="font-serif leading-[0.95]">

              <span className="block text-[72px] font-light text-white">
                Hi,
              </span>

              <span className="mt-2 block text-[72px] font-light text-white">
                I'm
              </span>

              <span className="mt-3 block text-[82px] font-semibold text-[#D4AF37]">
                Bhanupriya.
              </span>

            </h2>

            <div className="h-16" />

            {/* Lead Paragraph */}
            <p className="max-w-[620px] text-[24px] font-light leading-[1.8] text-white/95">
              For over fifteen years, I have dedicated my life to the sacred
              arts of Reiki healing, Tarot divination, and spiritual
              mentorship.
            </p>

            <div className="h-8" />

            {/* Body */}
            <div className="max-w-[620px] space-y-7">

              <p className="text-[18px] leading-[2] text-white/70">
                What began as a personal journey of healing has blossomed
                into a lifelong mission—to guide others toward their own
                inner light.
              </p>

              <p className="text-[18px] leading-[2] text-white/70">
                My approach blends the ancient wisdom of Eastern energy
                practices with a deeply empathetic, modern understanding
                of the human spirit.
              </p>

              <p className="text-[18px] leading-[2] text-white/70">
                Every session, every course, and every crystal I offer is
                infused with intention, love, and a commitment to your
                highest good.
              </p>

            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="relative flex justify-end">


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
                max-w-[760px]
                rounded-[36px]
                object-cover
                
                brightness-95
                contrast-110
                shadow-[0_45px_120px_rgba(0,0,0,.65)]
                transition-all
                duration-700
                hover:scale-[1.02]
                hover:grayscale-0
              "
            />

          </div>

        </div>

      </div>

    </section>
  );
}