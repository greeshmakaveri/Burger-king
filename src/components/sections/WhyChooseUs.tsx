"use client";

import { motion } from "framer-motion";
import { Leaf, Zap, HeartHandshake, ShieldCheck } from "lucide-react";

const features = [
  { icon: Leaf, title: "Fresh Ingredients", desc: "Farm to table produce sourced locally every morning." },
  { icon: Zap, title: "Fast Delivery", desc: "Hot and fresh to your door in under 30 minutes." },
  { icon: HeartHandshake, title: "Handmade Quality", desc: "Every patty smashed and seasoned by hand." },
  { icon: ShieldCheck, title: "Premium Taste", desc: "Award-winning recipes crafted by master chefs." }
];

export default function WhyChooseUs() {
  return (
    <section className="w-full py-24 bg-[#0A0A0A]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[#FFB800] font-bold tracking-widest text-sm uppercase mb-2 block">Our Promise</span>
          <h2 className="font-bebas text-5xl md:text-6xl text-white">Why BurgerLab</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 border border-white/5 rounded-2xl hover:bg-white/5 transition-colors group cursor-pointer"
            >
              <div className="w-16 h-16 rounded-full bg-[#1A1A1A] flex items-center justify-center mb-6 group-hover:bg-[#FF5A00] transition-colors">
                <f.icon size={32} className="text-[#FF5A00] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{f.title}</h3>
              <p className="text-white/50">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
