"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <section id="experience" ref={containerRef} className="py-32 bg-[#1A0E0D] relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-retro text-4xl md:text-6xl text-[#F7E7CE] mb-8 leading-tight">
                A Journey <br />
                <span className="text-[#D4AF37]">Through Time</span>
              </h2>
              <p className="text-[#E8DCCB] font-sans text-lg leading-relaxed mb-6">
                Established in the heart of the city, Retro Reel Cafe brings back the golden age of cinema and coffee. Every corner of our cafe is designed to tell a story, making every sip an experience to remember.
              </p>
              <p className="text-[#E8DCCB] font-sans text-lg leading-relaxed mb-10">
                From the vintage posters adorning our walls to the meticulously crafted beverages, we invite you to take a seat, relax, and let the nostalgia wash over you.
              </p>
              
              <button className="px-8 py-4 border border-[#D4AF37] text-[#D4AF37] font-sans uppercase tracking-widest text-sm hover:bg-[#D4AF37] hover:text-[#2A1715] transition-colors duration-300">
                Read Our Story
              </button>
            </motion.div>
          </div>

          <div className="lg:w-1/2 relative h-[600px] w-full hidden md:block">
            <motion.div style={{ y: y1 }} className="absolute left-0 top-0 w-64 h-80 bg-[#4A2C2A] rounded-lg overflow-hidden border border-[#D4AF37]/20">
               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=600&auto=format&fit=crop')] bg-cover bg-center opacity-80 mix-blend-luminosity"></div>
               <div className="absolute inset-0 bg-[#D4AF37]/10 mix-blend-overlay"></div>
            </motion.div>
            
            <motion.div style={{ y: y2 }} className="absolute right-0 bottom-0 w-72 h-96 bg-[#2A1715] rounded-lg overflow-hidden border border-[#D4AF37]/20 z-10">
               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=600&auto=format&fit=crop')] bg-cover bg-center opacity-80 mix-blend-luminosity"></div>
               <div className="absolute inset-0 bg-[#6B1E1E]/20 mix-blend-overlay"></div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
