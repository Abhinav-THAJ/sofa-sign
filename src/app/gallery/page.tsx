"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function GalleryPage() {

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
            src="/images/gallery_hero_1780858681679.webp" 
            alt="Gallery" 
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
            Designed For<br/><span className="text-gradient-gold">Beautiful Spaces.</span>
          </motion.h1>
        </div>
      </section>

      <GalleryContent />
    </main>
  );
}

export function GalleryContent() {
  const galleryImages = [
    "/images/overview_hero_1780858628512.webp",
    "/images/gallery_interior_1_1780860015627.webp",
    "/images/materials_hero_1780858656081.webp",
    "/images/gallery_interior_2_1780860033554.webp",
    "/images/craftsmanship_hero_1780858641852.webp",
    "/images/gallery_interior_3_1780860045655.webp",
    "/images/comfort_hero_1780858668527.webp",
    "/images/gallery_interior_4_1780860057510.webp",
    "/images/gallery_hero_1780858681679.webp",
    "/images/contact_hero_1780858705904.webp"
  ];

  return (
    <>
      {/* MASONRY GALLERY */}
      <section className="py-24 px-6">
        <div className="max-w-[90rem] mx-auto columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryImages.map((src, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "100px" }}
              transition={{ duration: 0.8, delay: (idx % 3) * 0.2 }}
              className="relative w-full overflow-hidden rounded-sm group cursor-pointer break-inside-avoid"
            >
              <Image 
                src={src} 
                alt={`Luxury Interior ${idx + 1}`} 
                width={1000}
                height={1000}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
