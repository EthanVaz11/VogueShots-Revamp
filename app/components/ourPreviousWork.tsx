"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination } from "swiper/modules";
import "../styles/workCarousel.css";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

const projects = [
  {
    image:
      "https://fastly.picsum.photos/id/29/4000/2670.jpg?hmac=rCbRAl24FzrSzwlR5tL-Aqzyu5tX_PA95VJtnUXegGU",
    title: "Luxury Villa Design",
    description:
      "A bespoke architectural project focused on elegance, functionality and timeless aesthetics.",
  },
  {
    image:
      "https://fastly.picsum.photos/id/18/2500/1667.jpg?hmac=JR0Z_jRs9rssQHZJ4b7xKF82kOj8-4Ackq75D_9Wmz8",
    title: "Modern Workspace",
    description:
      "Transforming commercial spaces into inspiring environments that encourage productivity.",
  },
  {
    image:
      "https://fastly.picsum.photos/id/28/4928/3264.jpg?hmac=GnYF-RnBUg44PFfU5pcw_Qs0ReOyStdnZ8MtQWJqTfA",
    title: "Premium Retail Store",
    description:
      "An immersive shopping experience designed with a focus on customer engagement.",
  },
  {
    image:
      "https://fastly.picsum.photos/id/25/5000/3333.jpg?hmac=yCz9LeSs-i72Ru0YvvpsoECnCTxZjzGde805gWrAHkM",
    title: "Resort Development",
    description:
      "A large-scale hospitality project balancing luxury, comfort and sustainability.",
  },
  {
    image:
      "https://fastly.picsum.photos/id/27/3264/1836.jpg?hmac=p3BVIgKKQpHhfGRRCbsi2MCAzw8mWBCayBsKxxtWO8g",
    title: "Corporate Headquarters",
    description:
      "A flagship office space reflecting innovation, professionalism and modern design.",
  },
];

export default function PreviousWorkCarousel() {
  return (
    <section className="w-full py-24 overflow-hidden">
      {/* Heading */}
      <div className="mb-14">
        <p className="uppercase tracking-[0.35em] text-[#C8A96B] text-sm mb-4">
          Portfolio
        </p>

        <h2 className="text-white text-4xl md:text-6xl font-extralight tracking-wide">
          Our Previous Work
        </h2>
      </div>

      <Swiper
        modules={[EffectCoverflow, Pagination]}
        effect="coverflow"
        centeredSlides
        loop
        grabCursor
        spaceBetween={40}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 250,
          modifier: 1,
          scale: 0.8,
        }}
        slidesPerView={1}
        breakpoints={{
          768: {
            slidesPerView: 1.2,
          },
          1024: {
            slidesPerView: 1.8,
          },
        }}
        className="portfolio-swiper !overflow-visible pb-16"
      >
        {projects.map((project, index) => (
          <SwiperSlide key={index}>
            <div className="transition-all duration-500">
              {/* Image */}
              <div className="overflow-hidden border border-[#C8A96B]/10 bg-[#111]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-[320px] md:h-auto md:aspect-[16/10] object-cover"
                />
              </div>

              {/* Content */}
              <div className="pt-6">
                <h3 className="text-white text-xl md:text-2xl tracking-wide mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-400 leading-7 text-sm md:text-base line-clamp-2">
                  {project.description}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
