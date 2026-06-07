"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Overview", href: "/overview" },
  { name: "Craftsmanship", href: "/craftsmanship" },
  { name: "Materials", href: "/materials" },
  { name: "Comfort", href: "/comfort" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] transition-all duration-500 bg-[#050505]/55 backdrop-blur-[24px] border-b border-[#D4AF37]/15">
      <div className="max-w-[90rem] mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
        
        {/* LOGO AREA */}
        <Link href="/" className="group flex flex-col items-start justify-center">
          <div className="text-xl md:text-2xl font-bold tracking-[0.2em] text-white uppercase group-hover:text-[#D4AF37] transition-colors duration-500">
            Aishwarya
          </div>
          <div className="text-[0.6rem] md:text-xs tracking-[0.3em] text-white/50 uppercase font-light mt-0.5">
            Furniture Atelier
          </div>
        </Link>

        {/* DESKTOP LINKS */}
        <div className="hidden lg:flex items-center space-x-8 xl:space-x-12">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.name} 
                href={link.href}
                className="relative group py-2"
              >
                <span className={`text-sm tracking-wide font-light transition-colors duration-300 ${isActive ? "text-white" : "text-white/60 group-hover:text-white"}`}>
                  {link.name}
                </span>
                
                {/* Animated Gold Underline Hover Effect */}
                <motion.div 
                  className={`absolute bottom-0 left-0 h-[1px] bg-[#D4AF37] transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"}`}
                />
              </Link>
            );
          })}
        </div>

        {/* CTA BUTTON */}
        <Link 
          href="/contact"
          className="hidden md:flex relative overflow-hidden group bg-transparent border border-[#D4AF37]/30 hover:border-[#D4AF37] px-6 py-2.5 rounded-full items-center justify-center transition-all duration-500"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#8B5E3C] to-[#D4AF37] opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
          <span className="text-sm font-medium text-white/90 group-hover:text-white tracking-wide transition-colors">
            Book Consultation
          </span>
        </Link>

        {/* MOBILE MENU TOGGLE (Placeholder) */}
        <button className="lg:hidden text-white/80 hover:text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </nav>
  );
}
