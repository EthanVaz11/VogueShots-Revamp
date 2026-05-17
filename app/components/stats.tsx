"use client";

import CountUp from "react-countup";

const stats = [
  {
    number: 250,
    label: "Projects Completed",
  },

  {
    number: 120,
    label: "Happy Clients",
  },

  {
    number: 15,
    label: "Countries Served",
  },

  {
    number: 8,
    label: "Years Experience",
  },
];

export default function Stats() {
  return (
    <section className="w-full py-24">
      <div className="grid grid-cols-2 md:grid-cols-4 border-y border-[#C8A96B]/10">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`group relative flex flex-col items-center justify-center text-center py-14 px-6 transition-all duration-500 ${
              index !== stats.length - 1
                ? "md:border-r border-[#C8A96B]/10"
                : ""
            }`}
          >
            {/* Soft Glow */}
            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_center,rgba(200,169,107,0.08),transparent_70%)]" />

            {/* Number */}
            <h2 className="relative z-10 text-5xl md:text-7xl font-extralight tracking-tight text-white">
              <span className="text-[#E7C98F]">
                <CountUp
                  end={stat.number}
                  duration={3}
                  enableScrollSpy
                  scrollSpyOnce
                />
              </span>

              <span className="text-[#C8A96B]/70">+</span>
            </h2>

            {/* Divider */}
            <div className="w-10 h-px bg-[#C8A96B]/20 my-5 transition-all duration-500 group-hover:w-16 group-hover:bg-[#C8A96B]/50" />

            {/* Label */}
            <p className="relative z-10 text-xs md:text-sm uppercase tracking-[0.25em] text-gray-400">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}