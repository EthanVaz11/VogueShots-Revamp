"use client";

import { ArrowUpRight } from "lucide-react";

const links = [
  {
    title: "Work",
    href: "#",
  },

  {
    title: "Services",
    href: "#",
  },

  {
    title: "About",
    href: "#",
  },

  {
    title: "Journal",
    href: "#",
  },
];

const socials = [
  {
    label: "IG",
    href: "#",
  },

  {
    label: "TW",
    href: "#",
  },

  {
    label: "LN",
    href: "#",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#C8A96B]/10 bg-gradient-to-b from-[#111214] to-[#0B0B0C]">
      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-[#C8A96B]/[0.04] blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 py-20">
        {/* Top */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-14 border-b border-[#C8A96B]/10 pb-16">
          {/* Brand */}
          <div className="max-w-xl">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 border border-[#C8A96B]/20 flex items-center justify-center text-[#E7C98F] tracking-[0.25em] text-sm">
                VS
              </div>

              <div className="flex flex-col">
                <span className="text-white uppercase tracking-[0.35em] text-sm">
                  VogueShots
                </span>

                <span className="text-[#C8A96B]/70 uppercase tracking-[0.25em] text-[10px] mt-1">
                  Creative Studio
                </span>
              </div>
            </div>
          </div>

          {/* CTA */}
          <button className="group w-fit flex items-center gap-3 border border-[#C8A96B]/20 px-6 py-4 text-[#E7C98F] uppercase tracking-[0.2em] text-sm transition-all duration-300 hover:bg-[#C8A96B] hover:text-black">
            Let’s Work Together
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </button>
        </div>

        {/* Middle */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-14 py-16">
          {/* Navigation */}
          <div>
            <p className="text-[#C8A96B]/70 uppercase tracking-[0.3em] text-xs mb-6">
              Navigation
            </p>

            <div className="flex flex-col gap-5">
              {links.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="w-fit text-white/85 text-lg font-light transition-all duration-300 hover:text-[#E7C98F]"
                >
                  {link.title}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[#C8A96B]/70 uppercase tracking-[0.3em] text-xs mb-6">
              Contact
            </p>

            <div className="flex flex-col gap-5">
              <a
                href="mailto:hello@vogueshots.com"
                className="w-fit text-white/85 text-lg font-light transition-colors duration-300 hover:text-[#E7C98F]"
              >
                hello@vogueshots.com
              </a>

              <a
                href="tel:+910000000000"
                className="w-fit text-white/85 text-lg font-light transition-colors duration-300 hover:text-[#E7C98F]"
              >
                +91 00000 00000
              </a>

              <p className="text-gray-500 leading-7 max-w-sm">
                Mumbai, India — Creating timeless digital experiences for brands
                worldwide.
              </p>
            </div>
          </div>

          {/* Socials */}
          <div>
            <p className="text-[#C8A96B]/70 uppercase tracking-[0.3em] text-xs mb-6">
              Socials
            </p>

            <div className="flex items-center gap-4">
              {socials.map((social, index) => {
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="w-12 h-12 border border-[#C8A96B]/15 bg-[#141414] flex items-center justify-center text-[#E7C98F] text-xs tracking-[0.2em] transition-all duration-300 hover:bg-[#C8A96B] hover:text-black hover:-translate-y-1"
                  >
                    {social.label}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-[#C8A96B]/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm tracking-[0.15em] uppercase">
            © 2026 VogueShots. All rights reserved.
          </p>

          <p className="text-gray-600 text-sm">
            Designed with elegance & precision.
          </p>
        </div>
      </div>
    </footer>
  );
}
