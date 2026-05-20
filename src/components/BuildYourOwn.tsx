"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Coffee } from "lucide-react";
import PaymentModal from "./PaymentModal";

const options = {
  size: [
    { id: "small", label: "Small", price: 0 },
    { id: "regular", label: "Regular", price: 1 },
    { id: "large", label: "Large", price: 2 },
  ],
  milk: [
    { id: "whole", label: "Whole Milk", price: 0 },
    { id: "oat", label: "Oat Milk", price: 1 },
    { id: "almond", label: "Almond Milk", price: 1 },
  ],
  flavor: [
    { id: "none", label: "No Flavor", price: 0 },
    { id: "vanilla", label: "Vanilla", price: 0.5 },
    { id: "caramel", label: "Caramel", price: 0.5 },
    { id: "hazelnut", label: "Hazelnut", price: 0.5 },
  ],
  toppings: [
    { id: "none", label: "No Toppings", price: 0 },
    { id: "whip", label: "Whipped Cream", price: 0.5 },
    { id: "gold", label: "Gold Dust", price: 1.5 },
    { id: "cocoa", label: "Cocoa Powder", price: 0.5 },
  ],
};

export default function BuildYourOwn() {
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState({
    size: options.size[1],
    milk: options.milk[0],
    flavor: options.flavor[0],
    toppings: options.toppings[0],
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  const steps = ["Size", "Milk", "Flavor", "Toppings"];
  const currentKey = Object.keys(selections)[step] as keyof typeof selections;

  const basePrice = 4.0;
  const totalPrice = basePrice + selections.size.price + selections.milk.price + selections.flavor.price + selections.toppings.price;

  const handleSelect = (item: any) => {
    setSelections({ ...selections, [currentKey]: item });
  };

  return (
    <section id="build-your-own" className="py-24 bg-[#110908] relative border-t border-[#D4AF37]/10">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="font-retro text-4xl md:text-5xl text-[#F7E7CE] mb-4">Build Your Masterpiece</h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto opacity-50 mb-6"></div>
          <p className="text-[#E8DCCB] font-sans">Craft your perfect cinematic brew.</p>
        </motion.div>

        <div className="max-w-3xl mx-auto glass p-8 md:p-12 rounded-2xl border border-[#D4AF37]/20 flex flex-col md:flex-row gap-12">
          
          <div className="flex-1">
            {/* Stepper */}
            <div className="flex justify-between mb-8 relative">
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[#D4AF37]/20 -z-10"></div>
              {steps.map((label, idx) => (
                <div key={label} className="flex flex-col items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-retro transition-colors duration-300 ${idx <= step ? 'bg-[#D4AF37] text-[#16100E]' : 'bg-[#16100E] border border-[#D4AF37]/30 text-[#E8DCCB]'}`}>
                    {idx + 1}
                  </div>
                  <span className={`text-xs uppercase tracking-widest ${idx <= step ? 'text-[#D4AF37]' : 'text-[#E8DCCB]/50'}`}>{label}</span>
                </div>
              ))}
            </div>

            <h3 className="text-[#F7E7CE] font-retro text-2xl mb-6">Select {steps[step]}</h3>
            
            <div className="space-y-4 min-h-[200px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  {options[currentKey].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => handleSelect(opt)}
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex justify-between items-center ${selections[currentKey].id === opt.id ? 'border-[#D4AF37] bg-[#D4AF37]/10' : 'border-[#D4AF37]/20 hover:border-[#D4AF37]/50'}`}
                    >
                      <span className="text-[#E8DCCB] font-sans">{opt.label}</span>
                      <div className="flex items-center gap-4">
                        <span className="text-[#D4AF37] text-sm">{opt.price > 0 ? `+$${opt.price.toFixed(2)}` : 'Included'}</span>
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${selections[currentKey].id === opt.id ? 'border-[#D4AF37] bg-[#D4AF37]' : 'border-[#D4AF37]/30'}`}>
                           {selections[currentKey].id === opt.id && <Check className="w-3 h-3 text-[#16100E]" />}
                        </div>
                      </div>
                    </button>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex justify-between mt-8 pt-6 border-t border-[#D4AF37]/20">
              <button 
                onClick={() => setStep(Math.max(0, step - 1))}
                disabled={step === 0}
                className="text-[#E8DCCB]/60 hover:text-[#D4AF37] disabled:opacity-0 transition-colors uppercase tracking-widest text-sm"
              >
                Back
              </button>
              {step < steps.length - 1 ? (
                <button 
                  onClick={() => setStep(step + 1)}
                  className="text-[#D4AF37] hover:text-[#F7E7CE] transition-colors uppercase tracking-widest text-sm flex items-center gap-2"
                >
                  Next Step
                </button>
              ) : (
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-[#D4AF37] text-[#16100E] px-6 py-2 hover:bg-[#F7E7CE] transition-colors font-semibold uppercase tracking-widest text-sm rounded"
                >
                  Add to Cart
                </button>
              )}
            </div>
          </div>

          <div className="w-full md:w-1/3 bg-[#16100E] rounded-xl p-6 border border-[#D4AF37]/10 flex flex-col justify-between">
            <div>
              <div className="w-16 h-16 mx-auto bg-[#D4AF37]/10 rounded-full flex items-center justify-center mb-6">
                <Coffee className="w-8 h-8 text-[#D4AF37]" />
              </div>
              <h4 className="font-retro text-[#F7E7CE] text-xl text-center mb-6 border-b border-[#D4AF37]/20 pb-4">Your Brew</h4>
              <ul className="space-y-3 text-sm font-sans">
                <li className="flex justify-between text-[#E8DCCB]"><span className="opacity-70">Size</span> <span>{selections.size.label}</span></li>
                <li className="flex justify-between text-[#E8DCCB]"><span className="opacity-70">Milk</span> <span>{selections.milk.label}</span></li>
                <li className="flex justify-between text-[#E8DCCB]"><span className="opacity-70">Flavor</span> <span>{selections.flavor.label}</span></li>
                <li className="flex justify-between text-[#E8DCCB]"><span className="opacity-70">Toppings</span> <span>{selections.toppings.label}</span></li>
              </ul>
            </div>
            
            <div className="mt-8 pt-4 border-t border-[#D4AF37]/20 flex justify-between items-end">
              <span className="text-[#E8DCCB] uppercase tracking-widest text-xs">Total</span>
              <span className="font-retro text-[#D4AF37] text-2xl">${totalPrice.toFixed(2)}</span>
            </div>
          </div>

        </div>
      </div>
      
      <PaymentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={() => setIsModalOpen(false)} 
        amount={`$${totalPrice.toFixed(2)}`} 
        title="Custom Coffee Order" 
      />
    </section>
  );
}
