"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const cards = [
  {
    title: "Where Cricket Meets Creative Code",
    category: "TECH & INNOVATIONS",
    image:
      "https://cdn.tagg.live/tagglabs-2025/images/case-studies/cover/caseStudy6.webp",
  },

  {
    title: "Architecture as Canvas for Innovation",
    category: "PROJECTION MAPPING",
    image:
      "https://cdn.tagg.live/tagglabs-2025/images/case-studies/cover/caseStudy6.webp",
  },

  {
    title: "A Dome That Speaks Legacy",
    category: "EXPERIENCE ARENAS",
    image:
      "https://cdn.tagg.live/tagglabs-2025/images/case-studies/cover/caseStudy4.webp",
  },

  {
    title: "Where Experience Drives Mobility",
    category: "TECH INTEGRATION",
    image:
      "https://cdn.tagg.live/tagglabs-2025/images/case-studies/cover/caseStudy3.webp",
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
    <section className="w-full flex justify-center items-center py-14 md:hidden overflow-hidden">
      <div className="relative w-[300px] h-[460px]">
        {cards.map((card, index) => {
          const offset =
            (index - activeIndex + cards.length) % cards.length;

          let translateX = 0;
          let translateY = 0;
          let scale = 1;
          let opacity = 1;
          let zIndex = 100;
          let rotate = 0;

          if (offset === 1) {
            translateX = 36;
            translateY = 16;
            scale = 0.93;
            opacity = 0.9;
            rotate = 2;
            zIndex = 90;
          }

          if (offset === 2) {
            translateX = 70;
            translateY = 30;
            scale = 0.86;
            opacity = 0.55;
            rotate = 4;
            zIndex = 80;
          }

          if (offset >= 3) {
            translateX = 90;
            translateY = 40;
            scale = 0.8;
            opacity = 0;
            rotate = 6;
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
                rotate,
              }}
              transition={{
                duration: 0.55,
                ease: "easeOut",
              }}
              style={{
                zIndex,
              }}
            >
              <div
                className="relative w-full h-full bg-cover bg-center overflow-hidden rounded-none"
                style={{
                  backgroundImage: `url(${card.image})`,
                }}
              >
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/90" />

                {/* Soft Gold Glow */}
                <div className="absolute inset-0 border border-[#C8A96B]/10 rounded-none" />

                {/* Content */}
                <div className="relative z-10 w-full h-full p-6 flex flex-col justify-between">
                  {/* Category */}
                  <div>
                    <span className="inline-flex items-center bg-black/40 backdrop-blur-md border border-[#C8A96B]/20 text-[#E7C98F] text-[10px] tracking-[0.25em] uppercase px-4 py-2 rounded-none">
                      {card.category}
                    </span>
                  </div>

                  {/* Bottom Content */}
                  <div className="space-y-5">
                    <h2 className="line-clamp-2 text-white text-[28px] font-extralight uppercase leading-[1.15] tracking-[0.03em]">
                      {card.title}
                    </h2>

                    <div className="flex items-center justify-between border-t border-[#C8A96B]/10 pt-5">
                      <div className="flex flex-col">
                        <span className="text-xs uppercase tracking-[0.2em] text-gray-400">
                          Case Study
                        </span>

                        <span className="text-sm text-[#E7C98F] mt-1">
                          2023
                        </span>
                      </div>

                      <button className="w-12 h-12 rounded-full border border-[#C8A96B]/20 bg-black/30 backdrop-blur-md flex items-center justify-center text-[#E7C98F] transition-all duration-300 active:scale-95">
                        <ArrowUpRight size={18} strokeWidth={1.8} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}