"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function OverviewPage() {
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
            src="/images/overview_hero_1780858628512.webp" 
            alt="Luxury Sofa Lifestyle" 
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
            Furniture Designed<br/>Around <span className="text-gradient-gold">Life.</span>
          </motion.h1>
        </div>
      </section>

      <OverviewContent />
    </main>
  );
}

export function OverviewContent() {
  return (
    <>
      {/* BRAND PHILOSOPHY */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-2xl md:text-4xl text-white/80 font-light leading-relaxed mb-16"
          >
            We believe that luxury is not just about aesthetics, but about how a piece of furniture makes you feel. Every Aishwarya signature sofa is a testament to timeless design and unparalleled comfort.
          </motion.p>
        </div>
      </section>

      {/* SIGNATURE COLLECTION SHOWCASE */}
      <section className="py-24 px-6 bg-[#0A0A0C]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <motion.div 
              initial={{ x: -30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="w-full md:w-1/2"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-gold">The Signature Experience</h2>
              <p className="text-lg text-white/60 leading-relaxed font-light mb-8">
                Crafted for those who appreciate the finer things in life. The Signature Collection embodies our commitment to architectural form, deep seating comfort, and premium materials.
              </p>
              <button className="bg-transparent border border-[#D4AF37]/30 hover:border-[#D4AF37] text-white px-8 py-3 rounded-full text-sm tracking-widest uppercase transition-all">
                Explore The Details
              </button>
            </motion.div>
            
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="w-full md:w-1/2 relative h-[600px]"
            >
              <Image 
                src="/images/signature_detail_1780859699671.webp" 
                alt="Signature Collection Detail" 
                fill
                className="object-cover rounded-sm"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* DESIGN PROCESS */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient-gold">The Journey of Creation</h2>
            <p className="text-white/60 max-w-2xl mx-auto">From the first sketch to the final stitch, our process is a meticulous pursuit of perfection.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Sourcing", desc: "Selecting the finest sustainable materials.", img: "/images/wood_selection_1780859675241.webp" },
              { title: "Crafting", desc: "Precision joinery and structural integrity.", img: "/images/precision_joinery_1780859688016.webp" },
              { title: "Finishing", desc: "Hand-upholstered in the finest Italian fabrics.", img: "/images/signature_detail_1780859699671.webp" }
            ].map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
                className="group cursor-pointer"
              >
                <div className="relative h-96 w-full overflow-hidden mb-6 rounded-sm">
                  <Image 
                    src={step.img} 
                    alt={step.title} 
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                </div>
                <div className="text-[#D4AF37] text-sm tracking-widest mb-2 font-semibold">0{idx + 1}</div>
                <h3 className="text-2xl text-white mb-2">{step.title}</h3>
                <p className="text-white/50 font-light">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
