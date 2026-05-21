"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ReservationSection() {
  const [type, setType] = useState('dine-in');

  return (
    <section id="reservation" className="w-full py-32 bg-[#0A0A0A] relative flex items-center justify-center">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-[#FF5A00]/10 via-[#0A0A0A] to-[#0A0A0A]"></div>
      
      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-16">
        <motion.div 
          className="flex-1 text-center md:text-left"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-bebas text-6xl md:text-8xl text-white mb-6">Skip The <br/> <span className="text-[#FF5A00]">Wait</span></h2>
          <p className="text-white/60 text-lg mb-8 max-w-md mx-auto md:mx-0">Reserve your table or order ahead for pickup. The premium burger experience is just a few clicks away.</p>
        </motion.div>

        <motion.div 
          className="flex-1 w-full max-w-lg"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="glass-card p-8 rounded-3xl relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#FF5A00] rounded-full blur-[80px] opacity-50"></div>
            
            <div className="flex bg-[#1A1A1A] p-1 rounded-xl mb-8 relative z-10">
              <button 
                onClick={() => setType('dine-in')}
                className={`flex-1 py-3 text-sm font-bold rounded-lg transition-colors ${type === 'dine-in' ? 'bg-[#FF5A00] text-white shadow-lg' : 'text-white/50 hover:text-white'}`}
              >
                Dine-In
              </button>
              <button 
                onClick={() => setType('pickup')}
                className={`flex-1 py-3 text-sm font-bold rounded-lg transition-colors ${type === 'pickup' ? 'bg-[#FF5A00] text-white shadow-lg' : 'text-white/50 hover:text-white'}`}
              >
                Pickup
              </button>
            </div>

            <form className="flex flex-col gap-5 relative z-10">
              <div className="grid grid-cols-2 gap-5">
                <input type="text" placeholder="First Name" className="bg-[#1A1A1A] text-white p-4 rounded-xl border border-white/5 focus:border-[#FF5A00] focus:outline-none transition-colors" />
                <input type="text" placeholder="Last Name" className="bg-[#1A1A1A] text-white p-4 rounded-xl border border-white/5 focus:border-[#FF5A00] focus:outline-none transition-colors" />
              </div>
              
              <div className="grid grid-cols-2 gap-5">
                <input type="date" className="bg-[#1A1A1A] text-white/50 p-4 rounded-xl border border-white/5 focus:border-[#FF5A00] focus:outline-none transition-colors" />
                <input type="time" className="bg-[#1A1A1A] text-white/50 p-4 rounded-xl border border-white/5 focus:border-[#FF5A00] focus:outline-none transition-colors" />
              </div>

              {type === 'dine-in' && (
                <select className="bg-[#1A1A1A] text-white/50 p-4 rounded-xl border border-white/5 focus:border-[#FF5A00] focus:outline-none transition-colors w-full appearance-none">
                  <option>2 People</option>
                  <option>3 People</option>
                  <option>4 People</option>
                  <option>5+ People</option>
                </select>
              )}

              <button type="button" className="w-full bg-gradient-to-r from-[#FF5A00] to-[#FFB800] text-black font-bold text-lg py-4 rounded-xl mt-4 hover:scale-[1.02] transition-transform shadow-[0_0_20px_rgba(255,90,0,0.3)]">
                {type === 'dine-in' ? 'Confirm Reservation' : 'Schedule Pickup'}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
