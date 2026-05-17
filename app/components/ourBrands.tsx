export default function OurBrands() {
  const brands = [
    "Nike",
    "Adidas",
    "Puma",
    "Reebok",
    "Asics",
    "Fila",
    "Jordan",
    "New Balance",
    "Under Armour",
  ];

  return (
    <section className="w-full py-10">
      {/* Mobile Grid */}
      <div className="grid grid-cols-3 gap-4 md:hidden">
        {brands.map((brand) => (
          <div
            key={brand}
            className="flex items-center justify-center border p-6 rounded-xl"
          >
            {brand}
          </div>
        ))}
      </div>

      {/* Desktop Marquee */}
      <div className="hidden md:flex overflow-hidden">
        <div className="flex animate-marquee gap-6">
          {[...brands, ...brands].map((brand, index) => (
            <div
              key={index}
              className="min-w-[200px] flex items-center justify-center border p-8 rounded-xl"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
