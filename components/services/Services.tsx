"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import ChakraMandala from "../about/ChakraMandala";

const servicesData = [
  {
    id: 1,
    name: "Reiki Healing",
    description: "A deeply relaxing, hands-on healing technique that channels universal life force energy to restore physical, mental, and emotional balance.",
    image: "/images/Services/Reiki Healing.png",
  },
  {
    id: 2,
    name: "Tarot Divination",
    description: "Gain clarity and insight into your life's path, relationships, and decisions through intuitive tarot card readings.",
    image: "/images/Services/Tarrot.png",
  },
  {
    id: 3,
    name: "Spiritual Mentorship",
    description: "Personalized guidance to help you navigate your spiritual awakening, overcome blockages, and connect with your higher self.",
    image: "/images/Services/Spiritual Mentorship.png",
  }
];

export default function Services() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentService = servicesData[currentIndex];

  return (
    <section
      id="services"
      className="relative overflow-x-clip overflow-y-visible bg-[#07111C] mt-16 lg:mt-32 min-h-[750px] flex items-center py-20 lg:py-32"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <div className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/5 blur-[180px]" />
      </div>

      {/* Interactive Chakra/Mandala on Right Edge */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-20">
        <ChakraMandala 
          className="w-[450px] h-[450px] lg:w-[750px] lg:h-[750px] opacity-100" 
          onClick={() => setCurrentIndex((prevIndex) => (prevIndex + 1) % servicesData.length)}
        />
      </div>

      <div className="relative z-10 mx-auto px-6 sm:px-12 md:px-16 xl:px-20" style={{ maxWidth: '1440px' }}>
        <div className="flex flex-col items-center justify-center">

          {/* Left - Content */}
          <div className="flex flex-col justify-center items-center text-center h-full min-h-[400px] w-full">
            <div className="flex-1 flex flex-col justify-center w-full services-text-container">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentService.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col gap-4 lg:gap-6"
                >
                  <h2 className="font-serif text-white tracking-wide services-title">
                    {currentService.name}
                  </h2>
                  <p className="text-gray-300 leading-relaxed services-desc">
                    {currentService.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Action Area - CTA & Indicators */}
              <div className="flex flex-col items-center" style={{ marginTop: '2rem', gap: '2rem' }}>
                <style>{`
                  .services-text-container {
                    max-width: 100%;
                    padding-left: 0;
                  }
                  .services-title {
                    font-size: 2.75rem;
                    line-height: 1.1;
                  }
                  .services-desc {
                    font-size: 1rem;
                    padding: 0 2rem;
                  }
                  .chakra-bg {
                    width: 320px;
                    height: 320px;
                  }
                  .chakra-img-container {
                    width: 220px;
                    height: 220px;
                  }
                  .service-cta-btn {
                    background-color: black;
                    border: 3px solid #D4AF37;
                    color: #D4AF37;
                    padding: 0.8rem 2.5rem;
                    font-size: 1.1rem;
                    font-weight: 500;
                    text-transform: uppercase;
                    transition: all 0.3s ease;
                    cursor: pointer;
                  }
                  .service-cta-btn:hover {
                    background-color: #D4AF37;
                    color: black;
                  }
                  @media (min-width: 1024px) {
                    .services-text-container {
                      max-width: 48rem;
                      margin: 0 auto;
                    }
                    .services-title {
                      font-size: 4.5rem;
                    }
                    .services-desc {
                      font-size: 1.25rem;
                      padding: 0 6rem;
                    }
                    .chakra-bg {
                      width: 450px;
                      height: 450px;
                    }
                    .chakra-img-container {
                      width: 300px;
                      height: 300px;
                    }
                    .service-cta-btn {
                      padding: 1rem 3rem;
                      font-size: 1.25rem;
                    }
                  }
                `}</style>
                {/* CTA Button */}
                <button className="service-cta-btn">
                  Contact us
                </button>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
