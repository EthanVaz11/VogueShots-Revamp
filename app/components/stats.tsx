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
    <section className="w-full py-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center text-center"
          >
            <h2 className="text-4xl md:text-6xl font-bold">
              <CountUp
                end={stat.number}
                duration={3}
                enableScrollSpy
                scrollSpyOnce
              />
              +
            </h2>

            <p className="mt-3 text-sm md:text-base text-gray-500">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}