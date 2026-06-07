"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, useMotionValue, useSpring } from "framer-motion";
import { ChevronRight, Play } from "lucide-react";
import Link from "next/link";
import { OverviewContent } from "./overview/page";
import { MaterialsContent } from "./materials/page";
import { ContactContent } from "./contact/page";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // SECRET SAUCE: Smooth out the raw scroll so clicky mouse wheels look like smooth trackpads!
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 400,
    damping: 40,
    restDelta: 0.001
  });

  const [mounted, setMounted] = useState(false);
  const [showHero, setShowHero] = useState(true);
  const [showCraft, setShowCraft] = useState(false);
  const [showMaterials, setShowMaterials] = useState(false);
  const [showComfort, setShowComfort] = useState(false);
  const [showCta, setShowCta] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Force initial evaluation in case of fast refresh or scroll restoration
    setTimeout(() => window.dispatchEvent(new Event('scroll')), 100);
  }, []);

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;
    
    for (let i = 1; i <= 150; i++) {
      const img = new Image();
      // Format number to 3 digits (e.g., 001, 015, 150)
      const formattedNumber = i.toString().padStart(3, "0");
      img.src = `/sofa photos/ezgif-frame-${formattedNumber}.jpg`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === 150) {
          setImages(loadedImages);
          // Draw first frame
          drawFrame(1, loadedImages);
        }
      };
      loadedImages.push(img);
    }
  }, []);

  // Frame interpolation:
  // 0% - 15%: Frame 1 (Fully Assembled)
  // 15% - 85%: Frame 1 to 150 (Exploding/Disassembling)
  // 85% - 100%: Frame 150 to 1 (Reassembling)
  const frameIndex = useTransform(
    smoothScroll,
    [0, 0.15, 0.85, 1],
    [1, 1, 150, 1]
  );

  const drawFrame = (index: number, imgArray: HTMLImageElement[]) => {
    if (!canvasRef.current || imgArray.length === 0) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // We want the canvas to match window size for full-bleed
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const img = imgArray[Math.floor(index) - 1];
    if (!img) return;

    // Draw image preserving aspect ratio (cover)
    const imgRatio = img.width / img.height;
    const canvasRatio = canvas.width / canvas.height;
    let drawWidth = canvas.width;
    let drawHeight = canvas.height;
    let offsetX = 0;
    let offsetY = 0;

    if (imgRatio > canvasRatio) {
      drawWidth = canvas.height * imgRatio;
      offsetX = (canvas.width - drawWidth) / 2;
    } else {
      drawHeight = canvas.width / imgRatio;
      offsetY = (canvas.height - drawHeight) / 2;
    }

    // Fill background with same color to ensure seamless edge
    ctx.fillStyle = "#050505";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw the image
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  // Use requestAnimationFrame to guarantee smooth canvas drawing without dropping frames
  useMotionValueEvent(frameIndex, "change", (latest) => {
    requestAnimationFrame(() => {
      drawFrame(latest, images);
    });
  });

  // Handle window resize to redraw frame
  useEffect(() => {
    const handleResize = () => {
      requestAnimationFrame(() => {
        drawFrame(frameIndex.get(), images);
      });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [images, frameIndex]);

  // Use smoothScroll for robust bounds triggering
  useMotionValueEvent(smoothScroll, "change", (latest) => {
    setShowHero(latest <= 0.16);
    setShowCraft(latest >= 0.14 && latest <= 0.46);
    setShowMaterials(latest >= 0.39 && latest <= 0.71);
    setShowComfort(latest >= 0.64 && latest <= 0.86);
    setShowCta(latest >= 0.84);
  });

  // Opacity transforms for each section based on user requirements
  
  // HERO (0-15%)
  const heroOpacity = useTransform(smoothScroll, [0, 0.1, 0.15], [1, 1, 0]);
  const heroY = useTransform(smoothScroll, [0, 0.15], [0, -50]);

  // CRAFTSMANSHIP (15-40%)
  const craftOpacity = useTransform(smoothScroll, [0.15, 0.25, 0.35, 0.45], [0, 1, 1, 0]);
  const craftY = useTransform(smoothScroll, [0.15, 0.25, 0.45], [50, 0, -50]);

  // MATERIALS (40-65%)
  const materialsOpacity = useTransform(smoothScroll, [0.4, 0.5, 0.6, 0.7], [0, 1, 1, 0]);
  const materialsY = useTransform(smoothScroll, [0.4, 0.5, 0.7], [50, 0, -50]);

  // COMFORT (65-85%)
  const comfortOpacity = useTransform(smoothScroll, [0.65, 0.75, 0.8, 0.85], [0, 1, 1, 0]);
  const comfortY = useTransform(smoothScroll, [0.65, 0.75, 0.85], [50, 0, -50]);

  // REASSEMBLY & CTA (85-100%)
  const ctaOpacity = useTransform(smoothScroll, [0.85, 0.95, 1], [0, 1, 1]);
  const ctaY = useTransform(smoothScroll, [0.85, 0.95], [50, 0]);

  return (
    <main className="relative bg-[#050505]">
      {/* SCROLL CONTAINER */}
      <div ref={containerRef} className="h-[500vh] relative">
        
        {/* STICKY CANVAS WRAPPER */}
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
          
          {/* THE IMAGE SEQUENCE */}
          <canvas 
            ref={canvasRef} 
            className="absolute top-0 left-0 w-full h-full object-cover"
          />

          {/* GRADIENT OVERLAYS FOR BETTER TEXT READABILITY */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/60 via-transparent to-[#050505]/80 pointer-events-none" />
          <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#050505]/50 pointer-events-none" />

          {/* CONTENT OVERLAYS */}
          {mounted && (
            <>
              {/* 1. HERO */}
              {showHero && (
                <motion.div 
                  style={{ opacity: heroOpacity, y: heroY }}
                  className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pointer-events-none"
                >
                  <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 text-gradient-gold">
                    Aishwarya Signature Sofa
                  </h1>
                  <p className="text-2xl md:text-3xl text-white/90 mb-4 font-light">
                    Comfort, perfected.
                  </p>
                  <p className="text-lg md:text-xl text-white/60 max-w-2xl font-light">
                    Handcrafted luxury furniture, engineered for modern living.
                  </p>
                </motion.div>
              )}

              {/* 2. CRAFTSMANSHIP */}
              {showCraft && (
                <motion.div 
                  style={{ opacity: craftOpacity, y: craftY }}
                  className="absolute inset-0 flex flex-col items-start justify-center px-10 md:px-24 pointer-events-none"
                >
                  <div className="max-w-md">
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-gradient-gold">
                      Built from the inside out.
                    </h2>
                    <p className="text-xl text-white/90 mb-4 leading-relaxed font-light">
                      Solid hardwood construction forms the foundation of lasting durability.
                    </p>
                    <p className="text-lg text-white/60 leading-relaxed font-light">
                      Every joint, layer, and detail is crafted with precision for decades of comfort.
                    </p>
                  </div>
                </motion.div>
              )}

              {/* 3. MATERIALS */}
              {showMaterials && (
                <motion.div 
                  style={{ opacity: materialsOpacity, y: materialsY }}
                  className="absolute inset-0 flex flex-col items-end justify-center px-10 md:px-24 text-right pointer-events-none"
                >
                  <div className="max-w-md">
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 text-gradient-gold">
                      Premium materials.<br/>Exceptional durability.
                    </h2>
                    <ul className="space-y-4 text-xl text-white/80 font-light">
                      <li className="flex items-center justify-end gap-3">
                        Solid hardwood foundation <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                      </li>
                      <li className="flex items-center justify-end gap-3">
                        Engineered support systems <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                      </li>
                      <li className="flex items-center justify-end gap-3">
                        High-resilience comfort layers <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                      </li>
                      <li className="flex items-center justify-end gap-3">
                        Built to endure everyday living <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                      </li>
                    </ul>
                  </div>
                </motion.div>
              )}

              {/* 4. COMFORT */}
              {showComfort && (
                <motion.div 
                  style={{ opacity: comfortOpacity, y: comfortY }}
                  className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pointer-events-none"
                >
                  <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-gradient-gold">
                    Luxury comfort, redefined.
                  </h2>
                  <p className="text-xl text-white/90 mb-2 max-w-3xl font-light">
                    Multi-layer comfort technology delivers perfect balance and support.
                  </p>
                  <p className="text-lg text-white/60 max-w-2xl font-light">
                    Every cushion is engineered for softness, resilience, and long-term performance.
                  </p>
                </motion.div>
              )}

              {/* 5. REASSEMBLY & CTA */}
              {showCta && (
                <motion.div 
                  style={{ opacity: ctaOpacity, y: ctaY }}
                  className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
                >
                  <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 text-gradient-gold pointer-events-none">
                    Designed for life.<br/>Crafted for generations.
                  </h2>
                  <p className="text-2xl text-white/90 mb-12 font-light pointer-events-none">
                    Aishwarya Signature Collection. Where craftsmanship meets comfort.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-6 items-center">
                    <Link href="/overview" className="bg-gradient-to-r from-[#8B5E3C] to-[#D4AF37] hover:opacity-90 text-white px-10 py-4 rounded-full text-lg font-medium transition-all shadow-[0_10px_30px_rgba(212,175,55,0.2)] flex items-center group">
                      Explore Collection
                      <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link href="/materials" className="bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 text-white px-10 py-4 rounded-full text-lg font-medium transition-all flex items-center">
                      <Play className="mr-2 w-5 h-5 fill-current" />
                      View Materials
                    </Link>
                  </div>
                  <p className="mt-8 text-sm text-white/40 tracking-widest uppercase font-semibold pointer-events-none">
                    Handcrafted for homes that deserve the finest.
                  </p>
                </motion.div>
              )}
            </>
          )}

        </div>
      </div>

      {/* CONTINUOUS EXPERIENCE CONTENT */}
      <div className="relative z-10 w-full bg-[#050505]">
        <OverviewContent />
        <MaterialsContent />
        <ContactContent />
      </div>
    </main>
  );
}
