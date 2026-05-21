"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/components/CartProvider";

const ingredients = {
  buns: [
    { id: 'b1', name: 'Brioche', price: 2, img: '/images/bun_brioche.png' }, 
    { id: 'b2', name: 'Pretzel', price: 2.5, img: '/images/bun_pretzel.png' }, 
    { id: 'b3', name: 'Lettuce Wrap', price: 1, img: '/images/bun_lettuce.png' }
  ],
  patties: [
    { id: 'p1', name: 'Wagyu Beef', price: 6, img: '/images/patty_wagyu.png' }, 
    { id: 'p2', name: 'Crispy Chicken', price: 5, img: '/images/patty_chicken.png' }, 
    { id: 'p3', name: 'Beyond Meat', price: 6.5, img: '/images/patty_beyond.png' }
  ],
  cheese: [
    { id: 'c1', name: 'Aged Cheddar', price: 1.5, img: '/images/cheese_cheddar.png' }, 
    { id: 'c2', name: 'Pepper Jack', price: 1.5, img: '/images/cheese_pepperjack.png' }, 
    { id: 'c3', name: 'Truffle Brie', price: 3, img: '/images/cheese_brie.png' }
  ],
  sauce: [
    { id: 's1', name: 'House Sauce', price: 0.5, color: '#FF7A59' }, 
    { id: 's2', name: 'Spicy Mayo', price: 0.5, color: '#FF3300' }, 
    { id: 's3', name: 'Garlic Aioli', price: 1, color: '#FFFDD0' }
  ]
};

export default function BuildYourOwn() {
  const [step, setStep] = useState(0);
  const [selection, setSelection] = useState({ bun: ingredients.buns[0], patty: ingredients.patties[0], cheese: ingredients.cheese[0], sauce: ingredients.sauce[0] });
  const { addToCart } = useCart();

  const steps = [
    { title: "Choose Bun", key: "bun", options: ingredients.buns },
    { title: "Choose Patty", key: "patty", options: ingredients.patties },
    { title: "Choose Cheese", key: "cheese", options: ingredients.cheese },
    { title: "Choose Sauce", key: "sauce", options: ingredients.sauce }
  ];

  const total = Object.values(selection).reduce((acc, curr) => acc + curr.price, 0);

  return (
    <section id="build" className="w-full py-24 bg-[#111111] relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="font-bebas text-5xl md:text-6xl text-white">The Lab: Build Your Own</h2>
          <p className="text-white/60 mt-4">Craft your perfect masterpiece.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Builder Controls */}
          <div className="flex-1 glass-card rounded-3xl p-8">
            <div className="flex justify-between mb-8">
              {steps.map((s, i) => (
                <button 
                  key={i} 
                  onClick={() => setStep(i)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-all ${step === i ? 'bg-[#FF5A00] text-white shadow-[0_0_15px_rgba(255,90,0,0.5)]' : step > i ? 'bg-[#FFB800] text-black' : 'bg-white/10 text-white/50'}`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-2xl text-white font-bebas mb-6 tracking-wide">{steps[step].title}</h3>
                <div className="flex flex-col gap-4">
                  {steps[step].options.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setSelection({...selection, [steps[step].key]: opt})}
                      className={`p-4 rounded-xl flex items-center gap-4 border transition-all ${selection[steps[step].key as keyof typeof selection]?.id === opt.id ? 'border-[#FF5A00] bg-[#FF5A00]/10' : 'border-white/10 hover:border-white/30'}`}
                    >
                      {/* Ingredient Image or Color Circle */}
                      <div className="w-12 h-12 bg-black/50 rounded-lg flex items-center justify-center overflow-hidden shrink-0">
                        {'img' in opt ? (
                          <img src={opt.img as string} alt={opt.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-6 h-6 rounded-full" style={{ backgroundColor: (opt as any).color }}></div>
                        )}
                      </div>
                      
                      <div className="flex-1 flex justify-between items-center text-left">
                        <span className="text-white font-medium">{opt.name}</span>
                        <span className="text-[#FFB800] font-bold">+${opt.price.toFixed(2)}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex justify-between">
              <button 
                onClick={() => setStep(Math.max(0, step - 1))}
                className={`px-6 py-2 rounded-lg text-white/70 hover:text-white transition-colors ${step === 0 ? 'invisible' : ''}`}
              >
                Back
              </button>
              <button 
                onClick={() => setStep(Math.min(steps.length - 1, step + 1))}
                className={`px-6 py-2 bg-white/10 rounded-lg text-white hover:bg-white/20 transition-colors ${step === steps.length - 1 ? 'invisible' : ''}`}
              >
                Next
              </button>
            </div>
          </div>

          {/* Live Preview */}
          <div className="flex-1 flex flex-col items-center justify-center glass-card rounded-3xl p-8 relative overflow-hidden">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,90,0,0.1)_0%,_transparent_70%)]"></div>
             
             <div className="relative z-10 w-full h-64 flex flex-col items-center justify-center gap-2">
                {/* Simplified visual representation of burger stack */}
                <motion.div layout className="w-32 h-12 bg-[#E5A85C] rounded-t-[3rem] shadow-lg border-b border-[#C28236]"></motion.div>
                <motion.div layout className={`w-36 h-2 ${selection.sauce.name === 'Spicy Mayo' ? 'bg-[#FF7A59]' : 'bg-[#FFFDD0]'} rounded-full opacity-80`}></motion.div>
                <motion.div layout className="w-36 h-4 bg-[#FFB800] rounded-sm"></motion.div>
                <motion.div layout className={`w-38 h-10 ${selection.patty.name === 'Crispy Chicken' ? 'bg-[#C6853C] rounded-lg' : 'bg-[#4A2511] rounded-full'} shadow-md`}></motion.div>
                <motion.div layout className="w-32 h-8 bg-[#E5A85C] rounded-b-xl shadow-lg border-t border-[#C28236]"></motion.div>
             </div>

             <div className="mt-8 w-full border-t border-white/10 pt-6">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-white/50 text-sm">Total Price</p>
                    <p className="text-4xl font-bebas text-white">${total.toFixed(2)}</p>
                  </div>
                  <button 
                    onClick={() => addToCart("Custom Lab Burger")}
                    className="bg-[#FF5A00] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#E04D00] transition-colors shadow-[0_0_15px_rgba(255,90,0,0.4)]"
                  >
                    Add to Cart
                  </button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
