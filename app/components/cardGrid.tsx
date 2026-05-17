import { ArrowUpRight } from "lucide-react";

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
        <div
          key={index}
          className="group flex flex-col h-full gap-5 cursor-pointer"
        >
          {/* Image */}
          <div className="relative overflow-hidden ] bg-[#111111]">
            <img
              src={card.image}
              alt={card.title}
              className="w-full h-[500px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-80"></div>

            {/* Category */}
            <label className="absolute bottom-5 left-5 bg-black/65 backdrop-blur-md border border-[#C8A96B]/20 text-[#E7C98F] px-4 py-2 rounded-full text-[11px] tracking-[0.25em] uppercase font-medium">
              {card.category}
            </label>
          </div>

          {/* Title */}
          <h2 className="line-clamp-2 text-white text-[30px] font-extralight uppercase leading-[1.15] tracking-wide transition-colors duration-300 group-hover:text-[#E7C98F]">
            {card.title}
          </h2>

          {/* Footer */}
          <div className="flex justify-between items-center border-y border-[#C8A96B]/10 py-5">
            <span className="text-sm tracking-[0.2em] uppercase text-gray-400">
              2023
            </span>

            <span className="text-sm tracking-[0.2em] uppercase text-gray-400">
              3 min read
            </span>

            <button className="w-12 h-12 rounded-full border border-[#C8A96B]/20 flex items-center justify-center text-[#E7C98F] transition-all duration-300 group-hover:bg-[#C8A96B] group-hover:text-black group-hover:border-[#C8A96B]">
              <ArrowUpRight size={18} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
