"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const ref = useRef(null);
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 1000], [0, 300]);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section ref={ref} className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <motion.div style={{ y: yBg }} className="absolute inset-0 z-0 h-[120%] -top-[10%]">
        <Image
          src="/hero_bg.png"
          alt="Vintage Cinematic Cafe"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#16100E]/40 via-[#16100E]/60 to-[#16100E] z-10" />
      </motion.div>

      {/* Steam Animation */}
      <div className="absolute inset-0 z-10 pointer-events-none flex justify-center items-end pb-12 overflow-hidden">
        {mounted && (
          <div className="relative w-64 h-96 opacity-40">
            {[...Array(6)].map((_, i) => (
              <motion.svg
                key={i}
                viewBox="0 0 100 200"
                className="absolute w-full h-full stroke-[#F7E7CE] mix-blend-screen"
                style={{ filter: "blur(8px)" }}
                initial={{ y: 100, opacity: 0, scaleX: 0.8 }}
                animate={{
                  y: -300,
                  opacity: [0, 0.6, 0],
                  scaleX: 1.5,
                  x: [0, i % 2 === 0 ? 30 : -30, 0]
                }}
                transition={{
                  duration: 5 + Math.random() * 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.9,
                }}
              >
                <path
                  d="M50,200 C30,150 70,100 50,50 C30,0 70,-50 50,-100"
                  fill="none"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
              </motion.svg>
            ))}
          </div>
        )}
      </div>

      <div className="relative z-20 container mx-auto px-6 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 className="font-retro text-5xl md:text-7xl lg:text-8xl text-[#F7E7CE] mb-6 drop-shadow-2xl">
            Sip Stories.<br />
            <span className="text-[#D4AF37]">Taste Nostalgia.</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-[#E8DCCB] text-lg md:text-xl max-w-2xl mx-auto mb-12 font-sans font-light tracking-wide"
        >
          Step into a world where premium coffee meets cinematic vintage elegance.
          Experience the golden era of cafes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-6"
        >
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#menu"
            className="px-8 py-4 bg-[#D4AF37] text-[#16100E] font-sans uppercase tracking-widest text-sm hover:bg-[#F7E7CE] transition-colors duration-300"
          >
            Explore Menu
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#reservations"
            className="px-8 py-4 border border-[#F7E7CE] text-[#F7E7CE] font-sans uppercase tracking-widest text-sm hover:bg-[#F7E7CE] hover:text-[#16100E] transition-colors duration-300 glass"
          >
            Reserve Table
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
