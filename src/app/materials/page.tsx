"use client";

import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import Image from "next/image";
import { useState, useRef } from "react";

const materials = [
  { id: "leather", name: "Italian Leather", img: "/images/italian_leather_1780859641362.webp" },
  { id: "velvet", name: "Premium Velvet", img: "/images/premium_velvet_1780859642033.webp" },
  { id: "boucle", name: "Bouclé Collection", img: "/images/boucle_fabric_1780859654510.webp" },
];

export default function MaterialsPage() {
  return (
    <main className="min-h-screen bg-[#050505]">
      
      {/* HERO SECTION */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute inset-0"
        >
          <Image 
            src="/images/materials_hero_1780858656081.webp" 
            alt="Premium Materials" 
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />
        </motion.div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-20">
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 text-white"
          >
            Materials That<br/><span className="text-gradient-gold">Define Luxury.</span>
          </motion.h1>
        </div>
      </section>

      <MaterialsContent />
    </main>
  );
}

export function MaterialsContent() {
  const [activeMaterial, setActiveMaterial] = useState(materials[0]);
  const containerRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.33) setActiveMaterial(materials[0]);
    else if (latest < 0.66) setActiveMaterial(materials[1]);
    else setActiveMaterial(materials[2]);
  });

  return (
    <>
      {/* INTERACTIVE MATERIAL EXPERIENCE */}
      <section ref={containerRef} className="h-[300vh] relative">
        <div className="sticky top-0 h-screen w-full flex items-center px-6 bg-[#050505]">
          <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="w-full lg:w-1/3 flex flex-col space-y-8">
            <h2 className="text-3xl font-bold text-white mb-4">Curated Textiles</h2>
            {materials.map((mat) => (
              <button
                key={mat.id}
                onClick={() => setActiveMaterial(mat)}
                className={`text-left text-2xl md:text-4xl font-light transition-all duration-500 ${activeMaterial.id === mat.id ? "text-[#D4AF37] pl-6 border-l-2 border-[#D4AF37]" : "text-white/40 hover:text-white/80 border-l-2 border-transparent"}`}
              >
                {mat.name}
              </button>
            ))}
          </div>

          <div className="w-full lg:w-2/3 h-[300px] md:h-[600px] relative overflow-hidden rounded-sm mt-8 lg:mt-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMaterial.id}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0"
              >
                <Image src={activeMaterial.img} alt={activeMaterial.name} fill className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
        </div>
      </section>
    </>
  );
}
