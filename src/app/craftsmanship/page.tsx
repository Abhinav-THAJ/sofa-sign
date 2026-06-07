"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function CraftsmanshipPage() {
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
            src="/images/craftsmanship_hero_1780858641852.webp" 
            alt="Crafting Aishwarya" 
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
            Built By Hands.<br/><span className="text-gradient-gold">Perfected By Experience.</span>
          </motion.h1>
        </div>
      </section>

      <CraftsmanshipContent />
    </main>
  );
}

export function CraftsmanshipContent() {
  return (
    <>
      {/* CRAFTSMANSHIP DETAILS */}
      <section className="py-24 px-6 bg-[#0A0A0C]">
        <div className="max-w-7xl mx-auto space-y-32">
          
          {/* Section 1 */}
          <div className="flex flex-col md:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full md:w-1/2 relative h-[300px] md:h-[500px] mb-8 md:mb-0"
            >
              <Image src="/images/wood_selection_1780859675241.webp" alt="Wood Selection" fill className="object-cover" />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full md:w-1/2"
            >
              <h3 className="text-[#D4AF37] tracking-widest text-sm font-semibold mb-3">01. THE FOUNDATION</h3>
              <h2 className="text-4xl font-bold text-white mb-6">Wood Selection & Frame</h2>
              <p className="text-lg text-white/60 font-light leading-relaxed">
                Every frame begins with the finest sustainably sourced kiln-dried hardwoods. We select each piece for its grain density and structural integrity, ensuring a foundation that will last for generations.
              </p>
            </motion.div>
          </div>

          {/* Section 2 */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full md:w-1/2 relative h-[300px] md:h-[500px] mb-8 md:mb-0"
            >
              <Image src="/images/precision_joinery_1780859688016.webp" alt="Joinery" fill className="object-cover" />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full md:w-1/2"
            >
              <h3 className="text-[#D4AF37] tracking-widest text-sm font-semibold mb-3">02. THE ENGINEERING</h3>
              <h2 className="text-4xl font-bold text-white mb-6">Precision Joinery</h2>
              <p className="text-lg text-white/60 font-light leading-relaxed">
                We employ double-doweled and corner-blocked joinery techniques. This architectural approach to furniture building eliminates creaks and weaknesses, creating a monolithic structure.
              </p>
            </motion.div>
          </div>

        </div>
      </section>
    </>
  );
}
