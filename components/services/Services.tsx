"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import "./Services.css";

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

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % servicesData.length);
    }, 5000); // Change every 5 seconds
    
    return () => clearInterval(interval);
  }, []);

  const currentService = servicesData[currentIndex];

  return (
    <section
      id="services"
      className="relative overflow-x-clip overflow-y-visible bg-[#07111C] mt-16 lg:mt-32 min-h-[600px] flex items-center pt-20 lg:pt-32 pb-4 lg:pb-8"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <div className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/5 blur-[180px]" />
      </div>

      {/* Interactive Chakra/Mandala on Right Edge */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-20 pointer-events-none">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
          className="w-[450px] h-[450px] lg:w-[750px] lg:h-[750px] flex justify-start"
        >
          <Image
            src="/images/Chakra-Photoroom.png"
            alt="Chakra Mandala"
            width={900}
            height={900}
            className="w-full h-full object-contain drop-shadow-2xl"
            priority
          />
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto px-6 sm:px-12 md:px-16 xl:px-20 w-full" style={{ maxWidth: '1440px' }}>
        <div className="flex flex-col items-center justify-center">

          {/* Left - Content */}
          <div className="flex flex-col justify-center lg:items-start items-center text-center lg:text-left h-full min-h-[400px] w-full">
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
              <div className="flex flex-col lg:items-start items-center" style={{ marginTop: '2rem', gap: '2rem' }}>
                {/* CTA Button */}
                <button className="service-cta-btn">
                  Contact us
                </button>

                {/* Carousel Indicators */}
                <div className="flex gap-2 mt-4">
                  {servicesData.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`h-2 rounded-full transition-all duration-500 ${
                        index === currentIndex ? "w-8 bg-[#D4AF37]" : "w-2 bg-[#D4AF37]/30 hover:bg-[#D4AF37]/60"
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
