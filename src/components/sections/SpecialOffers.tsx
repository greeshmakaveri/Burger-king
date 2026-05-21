"use client";

import { motion } from "framer-motion";

export default function SpecialOffers() {
  return (
    <section className="w-full py-24 bg-[#FF5A00] relative overflow-hidden">
      {/* Texture overlay */}
      <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
      
      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex-1"
        >
          <div className="inline-block bg-black text-white px-4 py-1 rounded-full text-sm font-bold mb-6">LIMITED TIME</div>
          <h2 className="font-bebas text-6xl md:text-8xl text-black leading-none mb-4">MIDNIGHT <br/> MADNESS</h2>
          <p className="text-black/80 font-medium text-lg mb-8 max-w-md">Get 50% off any signature burger when you order between 11 PM and 2 AM. Because cravings don't sleep.</p>
          
          <div className="flex gap-4 items-center">
            <div className="flex gap-2">
              <div className="bg-black text-white p-3 rounded-lg w-16 flex flex-col items-center">
                <span className="font-bebas text-2xl">02</span>
                <span className="text-[10px] uppercase tracking-wider">Hours</span>
              </div>
              <div className="bg-black text-white p-3 rounded-lg w-16 flex flex-col items-center">
                <span className="font-bebas text-2xl">45</span>
                <span className="text-[10px] uppercase tracking-wider">Mins</span>
              </div>
            </div>
            <button className="bg-black text-white h-full px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-black transition-colors">
              Claim Offer
            </button>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex-1 relative"
        >
          <div className="w-full aspect-square max-w-md mx-auto relative">
            <div className="absolute inset-0 bg-black rounded-full mix-blend-overlay blur-2xl"></div>
            <img src="/images/featured_burger_1.png" alt="Promo Burger" className="w-full h-full object-contain relative z-10" />
            <div className="absolute top-10 right-10 bg-[#FFB800] text-black w-24 h-24 rounded-full flex items-center justify-center font-bebas text-3xl rotate-12 z-20 shadow-2xl">
              -50%
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
