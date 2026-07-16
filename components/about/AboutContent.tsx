"use client";

export default function AboutContent() {
  return (
    <div>

      <p
        className="
          mb-6
          text-sm
          font-medium
          uppercase
          tracking-[0.45em]
          text-[#B98C22]
        "
      >
        ABOUT BHANUPRIYA
      </p>

      <h2
        className="
          text-6xl
          font-light
          leading-[1.05]
          text-[#07111C]
          lg:text-7xl
        "
      >
        Hi,
        <br />

        <span className="font-semibold text-[#C89A2A]">
          I'm Bhanupriya.
        </span>
      </h2>

      <div className="mt-10 max-w-xl space-y-8">

        <p className="text-[22px] leading-10 text-[#2B2B2B]">
          For over fifteen years, I have dedicated my life to the sacred arts
          of Reiki healing, Tarot divination, and spiritual mentorship.
        </p>

        <p className="text-lg leading-9 text-[#565656]">
          What began as a deeply personal journey has evolved into a lifelong
          mission of helping others reconnect with their inner strength,
          clarity, and peace.
        </p>

        <p className="text-lg leading-9 text-[#565656]">
          Every healing session, every course, and every spiritual practice is
          guided by compassion, intuition, and timeless wisdom. My goal is to
          create a safe space where transformation feels natural, empowering,
          and deeply personal.
        </p>

      </div>

    </div>
  );
}