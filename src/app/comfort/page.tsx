"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function ComfortPage() {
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
            src="/images/comfort_hero_1780858668527.webp" 
            alt="Comfort Engineering" 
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
            Engineered Around<br/><span className="text-gradient-gold">Comfort.</span>
          </motion.h1>
        </div>
      </section>

      <ComfortContent />
    </main>
  );
}

export function ComfortContent() {
  return (
    <>
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-2xl md:text-4xl text-white/80 font-light leading-relaxed mb-16"
          >
            True luxury is feeling completely at ease. Our proprietary multi-layer comfort system adapts to your body, offering unparalleled support and resilience.
          </motion.p>
        </div>

        <div className="max-w-7xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#0A0A0C] p-12 rounded-sm border border-white/5"
          >
            <h3 className="text-3xl font-bold text-gradient-gold mb-4">High-Density Foam Core</h3>
            <p className="text-white/60 font-light text-lg">Maintains structural integrity and prevents sagging over decades of use, offering a firm but responsive foundation.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-[#0A0A0C] p-12 rounded-sm border border-white/5"
          >
            <h3 className="text-3xl font-bold text-gradient-gold mb-4">Memory Foam Wrap</h3>
            <p className="text-white/60 font-light text-lg">Contour-adapting memory foam provides immediate softness and pressure relief exactly where you need it.</p>
          </motion.div>
        </div>
      </section>

      {/* COMFORT ARCHITECTURE */}
      <section className="py-24 px-6 bg-[#0A0A0C]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-12">
            <div>
              <h3 className="text-xl font-bold text-[#D4AF37] mb-2">01. Foundation</h3>
              <h4 className="text-3xl font-light text-white mb-4">High-Resilience Core</h4>
              <p className="text-white/60 leading-relaxed">
                The base layer consists of a dense, highly responsive foam engineered to prevent sagging. It provides the crucial structural support needed to maintain the sofa's crisp architectural lines over decades of heavy use.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#D4AF37] mb-2">02. Transition</h3>
              <h4 className="text-3xl font-light text-white mb-4">Adaptive Memory Layer</h4>
              <p className="text-white/60 leading-relaxed">
                Sitting just above the core is a specialized transition layer of adaptive memory foam. This layer maps to your body's unique contours, distributing weight evenly and instantly eliminating pressure points.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#D4AF37] mb-2">03. Crown</h3>
              <h4 className="text-3xl font-light text-white mb-4">Plush Down Blend</h4>
              <p className="text-white/60 leading-relaxed">
                The top layer is a generously filled jacket of ethically sourced goose down and feather, mixed with microfiber to prevent clumping. This creates that immediate, irresistible "sink-in" feeling the moment you sit down.
              </p>
            </div>
          </div>

          <div className="relative h-[400px] md:h-[800px] w-full rounded-sm overflow-hidden mt-12 md:mt-0">
            <Image 
              src="/images/comfort_hero_1780858668527.webp" 
              alt="Comfort Layers" 
              fill
              className="object-cover scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#0A0A0C]/80" />
            
            <div className="absolute top-1/4 left-10 flex items-center gap-4">
              <div className="w-12 h-[1px] bg-[#D4AF37]" />
              <span className="text-sm tracking-widest text-[#D4AF37] uppercase font-bold">Down Blend</span>
            </div>
            <div className="absolute top-1/2 left-10 flex items-center gap-4">
              <div className="w-12 h-[1px] bg-[#D4AF37]" />
              <span className="text-sm tracking-widest text-[#D4AF37] uppercase font-bold">Memory Foam</span>
            </div>
            <div className="absolute bottom-1/4 left-10 flex items-center gap-4">
              <div className="w-12 h-[1px] bg-[#D4AF37]" />
              <span className="text-sm tracking-widest text-[#D4AF37] uppercase font-bold">HR Core</span>
            </div>
          </div>
        </div>
      </section>

      {/* ERGONOMIC METRICS */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-white">Engineered for the Human Body.</h2>
        </div>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 border border-white/10 bg-white/5 backdrop-blur-sm rounded-sm">
            <div className="text-4xl font-bold text-[#D4AF37] mb-4">105°</div>
            <h4 className="text-xl font-bold text-white mb-2">Optimal Pitch</h4>
            <p className="text-white/60">The backrest is angled at precisely 105 degrees, the scientifically proven optimal angle for lumbar relief.</p>
          </div>
          <div className="p-8 border border-white/10 bg-white/5 backdrop-blur-sm rounded-sm">
            <div className="text-4xl font-bold text-[#D4AF37] mb-4">24"</div>
            <h4 className="text-xl font-bold text-white mb-2">Seat Depth</h4>
            <p className="text-white/60">A generous 24-inch seat depth accommodates both upright sitting and relaxed lounging effortlessly.</p>
          </div>
          <div className="p-8 border border-white/10 bg-white/5 backdrop-blur-sm rounded-sm">
            <div className="text-4xl font-bold text-[#D4AF37] mb-4">3-Tier</div>
            <h4 className="text-xl font-bold text-white mb-2">Suspension</h4>
            <p className="text-white/60">Sinuous steel springs combined with Italian webbing provide dynamic, silent suspension.</p>
          </div>
        </div>
      </section>
    </>
  );
}
