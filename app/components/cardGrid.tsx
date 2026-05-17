export default function DesktopCardGrid() {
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
  return (
    <div className="hidden md:grid grid-cols-3 gap-10">
      {cards.map((card, index) => (
        <div key={index} className="flex flex-col gap-4">
          {/* Image */}
          <div className="relative overflow-hidden">
            <img
              src={card.image}
              alt={card.title}
              className="w-full h-[500px] object-cover hover:scale-110 transition-all duration-500"
            />

            <label className="absolute bottom-0 left-0 bg-[#FCFCF2] px-4 py-2 text-sm uppercase font-bold">
              {card.category}
            </label>
          </div>

          {/* Title */}
          <h2 className="text-3xl font-light uppercase leading-tight">
            {card.title}
          </h2>

          {/* Footer */}
          <div className="flex justify-between items-center border-y py-5">
            <span>2023</span>

            <span>3 min read</span>

            <button className="w-12 h-12 rounded-full border">→</button>
          </div>
        </div>
      ))}
    </div>
  );
}
