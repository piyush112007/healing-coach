"use client";

export default function HeroContent() {
  return (
    <div className="flex h-full items-center">

      <div
        className="
          max-w-[500px]
          flex
          flex-col
          gap-14
        "
      >

        {/* Category */}

        <p
          className="
            text-[12px]
            font-medium
            uppercase
            tracking-[0.45em]
            text-[#D4AF37]
          "
        >
          REIKI • TAROT • ENERGY HEALING
        </p>

        {/* Heading */}

        <h1
          className="
            font-serif
            text-[62px]
            leading-[1]
            font-semibold
            tracking-[-0.05em]
            text-white
            md:text-[74px]
            xl:text-[86px]
          "
        >
          Heal Beyond

          <br />

          <span className="text-[#E8D8B4]">
            The Surface.
          </span>
        </h1>

        {/* Description */}

        <p
          className="
            max-w-[420px]
            text-[19px]
            leading-9
            font-light
            text-white/75
          "
        >
          Personalised Reiki healing, intuitive Tarot guidance
          and transformational wellness experiences designed
          to restore balance and inner peace.
        </p>

      </div>

    </div>
  );
}
