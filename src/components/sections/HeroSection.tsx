"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1A1A1A] via-[#0A0A0A] to-[#0A0A0A]"></div>
      
      {/* Content Container */}
      <div className="container relative z-10 px-6 mx-auto flex flex-col items-center justify-center h-full pt-20">
        
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-bebas text-7xl md:text-9xl text-center tracking-wider text-white"
        >
          CRAFTED FOR <span className="text-gradient drop-shadow-lg">CRAVINGS</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 text-lg md:text-xl text-white/70 max-w-2xl text-center font-light"
        >
          Experience the ultimate burger evolution. Premium ingredients, bold flavors, and a modern twist on a classic favorite.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex gap-6"
        >
          <a href="#menu" className="bg-gradient-to-r from-[#FF5A00] to-[#FFB800] text-black font-bold py-4 px-10 rounded-full hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,90,0,0.4)]">
            Explore Menu
          </a>
          <a href="#build" className="glass text-white font-bold py-4 px-10 rounded-full hover:bg-white/10 transition-colors border border-white/20">
            Build Your Own
          </a>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 50, delay: 0.8 }}
          className="relative mt-16 w-full max-w-4xl aspect-[21/9]"
        >
          <motion.img 
            src="/images/hero_burger.png" 
            alt="Premium Burger" 
            className="w-full h-full object-contain filter drop-shadow-[0_20px_50px_rgba(255,90,0,0.3)]"
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          />
        </motion.div>

      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
}
