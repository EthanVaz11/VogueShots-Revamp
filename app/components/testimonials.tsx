"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "../styles/testimonials.css";
import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    name: "Raul Menendez",
    role: "Founder - Ops",
    text: "Cool things were done. Would recommend 10/10.",
  },

  {
    name: "John Doe",
    role: "CEO - Example",
    text: "Amazing experience working together.",
  },

  {
    name: "Sarah Lee",
    role: "Designer",
    text: "Very professional and quick delivery.",
  },

  {
    name: "Chris Evans",
    role: "Developer",
    text: "Excellent communication and support.",
  },
];

export default function TestimonialsSlider() {
  return (
    <section className="w-full py-24 overflow-hidden">
      {/* Heading */}
      <div className="mb-14">
        <p className="uppercase tracking-[0.35em] text-[#C8A96B] text-sm mb-4">
          Testimonials
        </p>

        <h2 className="text-white text-4xl md:text-6xl font-extralight tracking-wide">
          What People Say
        </h2>
      </div>

      <Swiper
        modules={[Pagination]}
        pagination={{
          clickable: true,
          renderBullet: function (index, className) {
            return `<span class="${className} custom-bullet"></span>`;
          },
        }}
        className="!overflow-visible pb-16"
        spaceBetween={24}
        slidesPerView={1}
        breakpoints={{
          768: {
            slidesPerView: 3,
          },
        }}
      >
        {testimonials.map((item, index) => (
          <SwiperSlide key={index} className="flex !h-auto !overflow-visible">
            <div className="flex flex-col w-full min-h-[320px] rounded-[28px] border border-[#C8A96B]/10 bg-gradient-to-b from-[#151515] to-[#0A0A0A] p-8 transition-all duration-500 hover:border-[#C8A96B]/70 hover:-translate-y-2 hover:shadow-[0_10px_50px_rgba(200,169,107,0.12)]">
              <div className="flex flex-col h-full">
                {/* Top */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-white text-xl font-medium tracking-wide">
                      {item.name}
                    </h3>

                    <p className="text-[#C8A96B] italic text-sm mt-2">
                      {item.role}
                    </p>
                  </div>

                  <div className="text-[#C8A96B]/40 text-7xl leading-none font-serif">
                    ”
                  </div>
                </div>

                <div className="w-full h-px bg-[#C8A96B]/10 mb-6"></div>

                <p className="text-gray-300/90 leading-8 text-[15px] md:text-base flex-grow">
                  {item.text}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
