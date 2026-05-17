"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const cards = [
  {
    title: "Where Cricket Meets Creative Code",
    category: "TECH & INNOVATIONS",
    image: "https://cdn.tagg.live/tagglabs-2025/images/case-studies/cover/caseStudy6.webp",
  },

  {
    title: "Architecture as Canvas for Innovation",
    category: "PROJECTION MAPPING",
    image: "https://cdn.tagg.live/tagglabs-2025/images/case-studies/cover/caseStudy6.webp",
  },

  {
    title: "A Dome That Speaks Legacy",
    category: "EXPERIENCE ARENAS",
    image: "https://cdn.tagg.live/tagglabs-2025/images/case-studies/cover/caseStudy4.webp",
  },

  {
    title: "Where Experience Drives Mobility",
    category: "TECH INTEGRATION",
    image: "https://cdn.tagg.live/tagglabs-2025/images/case-studies/cover/caseStudy3.webp",
  },
];

export default function MobileStackCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % cards.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) =>
      prev === 0 ? cards.length - 1 : prev - 1
    );
  };

  return (
    <section className="w-full flex justify-center items-center py-10 md:hidden overflow-hidden">
      <div className="relative w-[300px] h-[450px]">
        {cards.map((card, index) => {
          const offset =
            (index - activeIndex + cards.length) % cards.length;

          let translateX = 0;
          let translateY = 0;
          let scale = 1;
          let opacity = 1;
          let zIndex = 100;

          if (offset === 1) {
            translateX = 40;
            translateY = 15;
            scale = 0.9;
            zIndex = 90;
          }

          if (offset === 2) {
            translateX = 80;
            translateY = 30;
            scale = 0.8;
            opacity = 0.7;
            zIndex = 80;
          }

          if (offset >= 3) {
            translateX = 120;
            translateY = 45;
            scale = 0.7;
            opacity = 0;
            zIndex = 70;
          }

          return (
            <motion.div
              key={index}
              drag={offset === 0 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(e, info) => {
                if (info.offset.x < -100) {
                  nextSlide();
                }

                if (info.offset.x > 100) {
                  prevSlide();
                }
              }}
              className="absolute w-full h-full overflow-hidden cursor-grab active:cursor-grabbing"
              animate={{
                x: translateX,
                y: translateY,
                scale,
                opacity,
              }}
              transition={{
                duration: 0.5,
              }}
              style={{
                zIndex,
              }}
            >
              <div
                className="w-full h-full bg-cover bg-center flex items-end"
                style={{
                  backgroundImage: `url(${card.image})`,
                }}
              >
                <div className="w-full h-full bg-gradient-to-b from-black/20 to-black/90 p-5 flex flex-col justify-between">
                  <div>
                    <span className="bg-white/60 text-xs px-3 py-2 uppercase rounded-lg">
                      {card.category}
                    </span>
                  </div>

                  <h2 className="text-white text-2xl font-light leading-snug">
                    {card.title}
                  </h2>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}