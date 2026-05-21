"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  { name: "Alex Johnson", handle: "@alexj_eats", text: "Easily the best burger I've had in the city. The truffle mayo is life-changing.", rating: 5 },
  { name: "Sarah Williams", handle: "@sarah_foodie", text: "The app experience is just as premium as the food. Fast delivery and it arrived hot!", rating: 5 },
  { name: "Mike Chen", handle: "@chen_bites", text: "That spicy crispy chicken burger actually brings the heat. Respect.", rating: 5 }
];

export default function CustomerReviews() {
  return (
    <section id="reviews" className="w-full py-24 bg-[#111111] overflow-hidden">
      <div className="container mx-auto px-6">
        <h2 className="font-bebas text-5xl md:text-6xl text-white text-center mb-16">Word on the Street</h2>
        
        <div className="flex gap-6 overflow-x-auto pb-10 snap-x snap-mandatory no-scrollbar">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="min-w-[300px] md:min-w-[400px] glass-card p-8 rounded-3xl snap-center shrink-0"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(r.rating)].map((_, j) => (
                  <Star key={j} size={18} className="fill-[#FFB800] text-[#FFB800]" />
                ))}
              </div>
              <p className="text-white/80 text-lg mb-6 leading-relaxed">"{r.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#FF5A00] to-[#FFB800] flex items-center justify-center text-black font-bold text-xl">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold">{r.name}</h4>
                  <p className="text-white/40 text-sm">{r.handle}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
