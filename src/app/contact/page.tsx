"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function ContactPage() {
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
          <img 
            src="/images/contact_hero_1780858705904.png" 
            alt="Showroom Consultation" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent" />
        </motion.div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-20">
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 text-white"
          >
            Let's Create Something<br/><span className="text-gradient-gold">Exceptional.</span>
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
            className="text-xl md:text-2xl text-white/80 font-light"
          >
            Schedule a private consultation with our furniture specialists.
          </motion.p>
        </div>
      </section>

      <ContactContent />
    </main>
  );
}

export function ContactContent() {
  return (
    <>
      {/* CONTACT FORM & INFO */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
          
          {/* INFO */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/3 space-y-12"
          >
            <div>
              <h3 className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase mb-4">Location</h3>
              <p className="text-white/80 font-light text-lg">Aishwarya Design Studio<br/>123 Luxury Avenue<br/>Milan, Italy</p>
            </div>
            <div>
              <h3 className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase mb-4">Contact</h3>
              <p className="text-white/80 font-light text-lg">+39 02 1234 5678<br/>atelier@aishwarya.com</p>
            </div>
            <div>
              <h3 className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase mb-4">Hours</h3>
              <p className="text-white/80 font-light text-lg">Monday – Friday: 10AM – 7PM<br/>Saturday: By Appointment</p>
            </div>
          </motion.div>

          {/* FORM */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-2/3 bg-white/5 backdrop-blur-xl p-10 md:p-16 rounded-sm border border-white/10"
          >
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-white/60 text-sm tracking-wider uppercase">First Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-[#D4AF37] transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-white/60 text-sm tracking-wider uppercase">Last Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-[#D4AF37] transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-white/60 text-sm tracking-wider uppercase">Email</label>
                <input type="email" className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-[#D4AF37] transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-white/60 text-sm tracking-wider uppercase">Your Vision</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-[#D4AF37] transition-colors resize-none"></textarea>
              </div>
              <button className="bg-[#D4AF37] hover:bg-[#b5952f] text-black px-10 py-4 rounded-sm text-sm font-semibold tracking-widest uppercase transition-colors w-full md:w-auto">
                Request Consultation
              </button>
            </form>
          </motion.div>

        </div>
      </section>
    </>
  );
}
