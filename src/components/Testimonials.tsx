"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Eleanor Vance",
    role: "Local Writer",
    text: "Stepping into Retro Reel Cafe feels like walking onto a 1940s film set. The Gatsby Mocha is an absolute masterpiece.",
  },
  {
    id: 2,
    name: "James Sterling",
    role: "Film Director",
    text: "The perfect ambiance for creative thinking. I wrote half of my screenplay sipping their cinematic cold brew.",
  },
  {
    id: 3,
    name: "Clara Bow",
    role: "Coffee Enthusiast",
    text: "Not only is the aesthetic unmatched, but the coffee is genuinely world-class. A true hidden gem.",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-[#16100E] relative overflow-hidden border-t border-[#D4AF37]/10">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-retro text-4xl md:text-5xl text-[#F7E7CE] mb-4">Word on the Street</h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto opacity-50"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto relative h-80 flex items-center justify-center">
          <button onClick={prev} className="absolute left-0 z-20 p-2 text-[#D4AF37]/50 hover:text-[#D4AF37] transition-colors">
            <ChevronLeft className="w-8 h-8" />
          </button>

          <div className="w-full h-full relative flex justify-center items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.9, x: 50 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9, x: -50 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute w-full max-w-2xl"
              >
                <div className="glass p-12 rounded-xl text-center border border-[#D4AF37]/20 relative">
                  <Quote className="w-12 h-12 text-[#D4AF37]/20 absolute top-6 left-6" />
                  <p className="text-[#E8DCCB] font-sans text-lg md:text-xl leading-relaxed italic mb-8 relative z-10">
                    "{testimonials[currentIndex].text}"
                  </p>
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-1 bg-[#D4AF37]/40 mb-4"></div>
                    <h4 className="font-retro text-[#F7E7CE] text-xl">{testimonials[currentIndex].name}</h4>
                    <span className="text-[#D4AF37] text-sm uppercase tracking-widest mt-1">{testimonials[currentIndex].role}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button onClick={next} className="absolute right-0 z-20 p-2 text-[#D4AF37]/50 hover:text-[#D4AF37] transition-colors">
            <ChevronRight className="w-8 h-8" />
          </button>
        </div>

        <div className="flex justify-center gap-3 mt-12 relative z-10">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentIndex === index ? "bg-[#D4AF37] scale-125 shadow-[0_0_10px_rgba(212,175,55,0.5)]" : "bg-[#D4AF37]/20 hover:bg-[#D4AF37]/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
