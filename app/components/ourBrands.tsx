export default function OurBrands() {
  const brands = [
    "https://vogueshots.in/clients/image%203.svg",
    "https://vogueshots.in/clients/image%209.svg",
    "https://vogueshots.in/clients/image%2010.svg",
    "https://vogueshots.in/clients/image%2015.svg",
    "https://vogueshots.in/clients/image%2016.svg",
  ];

  return (
    <section className="w-full py-20 overflow-hidden">
      {/* Heading */}
      <div className="mb-14">
        <p className="text-[#C8A96B]/70 uppercase tracking-[0.35em] text-xs mb-4">
          Trusted By
        </p>

        <h2 className="text-white text-4xl md:text-5xl font-extralight tracking-tight">
          Brands We’ve Worked With
        </h2>
      </div>

      {/* Mobile Grid */}
      <div className="grid grid-cols-3 gap-y-10 gap-x-6 md:hidden">
        {[...brands, ...brands.slice(0, 4)].map((brand, index) => (
          <div
            key={index}
            className="group flex items-center justify-center"
          >
            <img
              src={brand}
              alt={`Brand ${index}`}
              className="max-h-[65px] w-auto object-contain opacity-45 grayscale transition-all duration-500 group-active:opacity-100 group-active:grayscale-0"
            />
          </div>
        ))}
      </div>

      {/* Desktop Marquee */}
      <div className="hidden md:flex overflow-hidden py-10">
        <div className="flex animate-marquee items-center gap-24 min-w-max">
          {[...brands, ...brands].map((brand, index) => (
            <div
              key={index}
              className="group flex items-center justify-center"
            >
              <img
                src={brand}
                alt={`Brand ${index}`}
                className="max-h-[100px] w-auto object-contain opacity-40 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}