export default function OurServices() {
  const services = [
    {
      title: "Wedding Films",
      price: "$2,500",
      subtitle: "Starting Package",
      description:
        "Cinematic wedding coverage crafted to preserve every emotion and detail.",
    },
    {
      title: "Commercial Shoots",
      price: "$4,000",
      subtitle: "Per Project",
      description:
        "High-end visual storytelling designed to elevate your brand identity.",
    },
    {
      title: "Fashion Campaigns",
      price: "$3,500",
      subtitle: "Starting Package",
      description:
        "Editorial-grade photography and videography tailored for luxury brands.",
    },
  ];

  return (
    <section className="w-full py-24">
      {/* Heading */}
      <div className="mb-14">
        <p className="uppercase tracking-[0.35em] text-[#C8A96B] text-sm mb-4">
          Services
        </p>

        <h2 className="text-white text-4xl md:text-6xl font-extralight tracking-wide">
          Our Services
        </h2>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="border border-[#C8A96B]/10 bg-[#0A0A0A] p-10 flex flex-col"
          >
            <h3 className="text-white text-2xl mb-8">
              {service.title}
            </h3>

            <div>
              <p className="text-[#C8A96B] text-5xl font-light">
                {service.price}
              </p>

              <p className="text-gray-500 uppercase tracking-[0.15em] mt-2 text-sm">
                {service.subtitle}
              </p>
            </div>

            <p className="text-gray-400 leading-7 mt-8 flex-grow">
              {service.description}
            </p>

            <button className="mt-10 border border-[#C8A96B]/30 px-6 py-4 text-[#C8A96B] uppercase tracking-[0.15em] text-sm hover:bg-[#C8A96B] hover:text-black transition-all duration-300">
              Learn More
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}