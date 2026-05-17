"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  {
    name: "Work",
    href: "#",
  },

  {
    name: "Services",
    href: "#",
  },

  {
    name: "About",
    href: "#",
  },

  {
    name: "Journal",
    href: "#",
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b border-[#C8A96B]/10 bg-black/70 backdrop-blur-xl">
      <nav className="max-w-7xl mx-auto px-6 md:px-10 h-[82px] flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="w-10 h-10 border border-[#C8A96B]/20 flex items-center justify-center text-[#E7C98F] text-sm tracking-[0.25em]">
            VS
          </div>

          <div className="flex flex-col">
            <span className="text-white text-sm tracking-[0.35em] uppercase">
              VogueShots
            </span>

            <span className="text-[#C8A96B]/70 text-[10px] uppercase tracking-[0.3em]">
              Creative Studio
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="relative text-sm uppercase tracking-[0.25em] text-gray-300 transition-colors duration-300 hover:text-[#E7C98F] after:absolute after:left-0 after:-bottom-2 after:h-px after:w-0 after:bg-[#C8A96B] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex">
          <button className="group flex items-center gap-3 border border-[#C8A96B]/20 px-5 py-3 text-sm uppercase tracking-[0.2em] text-[#E7C98F] transition-all duration-300 hover:bg-[#C8A96B] hover:text-black">
           Contact Us

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-[2px] group-hover:translate-x-[2px]"
            />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden w-11 h-11 border border-[#C8A96B]/20 flex items-center justify-center text-[#E7C98F]"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          isOpen ? "max-h-[500px]" : "max-h-0"
        }`}
      >
       <div className="border-t border-[#C8A96B]/10 bg-gradient-to-b from-[#161616]/95 via-[#111111]/95 to-[#0A0A0A]/95 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.55)] px-6 pt-10 pb-8 flex flex-col">
          <div className="flex flex-col gap-7">
            {navLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="group flex items-center justify-between text-white/90 text-lg uppercase tracking-[0.18em] border-b border-[#C8A96B]/10 pb-5 transition-all duration-300 hover:text-[#E7C98F]"
              >
                {link.name}

                <ArrowUpRight
                  size={18}
                  className="text-[#C8A96B]/60 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            ))}
          </div>

          {/* Mobile CTA */}
          <button className="mt-10 w-full border border-[#C8A96B]/20 bg-[#111111] py-4 text-[#E7C98F] uppercase tracking-[0.2em] text-sm transition-all duration-300 active:scale-[0.98]">
            Contact Us
          </button>
        </div>
      </div>
    </header>
  );
}