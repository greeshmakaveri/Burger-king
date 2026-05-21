"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Clock, CheckCircle2, X } from "lucide-react";

export default function OrderTrackingSimulation() {
  const [isOpen, setIsOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Show simulation after 10 seconds of page load as a demo
    const timer = setTimeout(() => setIsOpen(true), 15000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isOpen && progress < 100) {
      const interval = setInterval(() => {
        setProgress(p => Math.min(p + 1, 100));
      }, 300);
      return () => clearInterval(interval);
    }
  }, [isOpen, progress]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          className="fixed top-24 left-6 z-50 w-72 glass-card rounded-xl p-4 flex flex-col gap-3"
        >
          <div className="flex justify-between items-center">
            <h3 className="font-bebas text-lg text-white tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FFB800] animate-pulse"></span>
              Live Tracking Demo
            </h3>
            <button onClick={() => setIsOpen(false)} className="text-white/50 hover:text-white">
              <X size={16} />
            </button>
          </div>

          <div className="flex gap-4 items-center">
            <div className="w-12 h-12 rounded-lg bg-[#1A1A1A] flex items-center justify-center border border-white/10">
              <img src="/images/hero_burger.png" alt="Burger" className="w-10 h-10 object-contain" />
            </div>
            <div>
              <p className="text-white text-sm font-semibold">BurgerLab Signature</p>
              <p className="text-[#FF5A00] text-xs font-medium">Est. 15 mins</p>
            </div>
          </div>

          <div className="relative w-full h-2 bg-[#1A1A1A] rounded-full overflow-hidden mt-2">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#FF5A00] to-[#FFB800]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex justify-between text-xs text-white/50 mt-1">
            <span className={progress >= 0 ? "text-[#FFB800]" : ""}>Preparing</span>
            <span className={progress >= 50 ? "text-[#FFB800]" : ""}>On the way</span>
            <span className={progress >= 100 ? "text-[#FFB800]" : ""}>Delivered</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
