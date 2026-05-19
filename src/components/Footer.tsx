"use client";

import { motion } from "framer-motion";
import { Coffee } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#110908] py-16 border-t border-[#D4AF37]/20 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Coffee className="w-8 h-8 text-[#D4AF37]" />
              <span className="font-retro text-2xl tracking-wider text-[#F7E7CE]">
                Retro Reel
              </span>
            </div>
            <p className="text-[#E8DCCB]/60 font-sans text-sm leading-relaxed mb-6">
              Sip stories. Taste nostalgia. The ultimate cinematic coffee experience.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#110908] transition-colors text-xs font-sans">
                IG
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#110908] transition-colors text-xs font-sans">
                X
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#110908] transition-colors text-xs font-sans">
                FB
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-retro text-lg text-[#F7E7CE] mb-6">Explore</h4>
            <ul className="space-y-4">
              {['Our Story', 'Menu', 'Gallery', 'Reservations'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[#E8DCCB]/80 hover:text-[#D4AF37] font-sans text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-retro text-lg text-[#F7E7CE] mb-6">Contact</h4>
            <ul className="space-y-4 text-[#E8DCCB]/80 font-sans text-sm">
              <li>123 Vintage Avenue</li>
              <li>Cinematic District, CA 90210</li>
              <li>hello@retroreelcafe.com</li>
              <li>+1 (555) 123-4567</li>
            </ul>
          </div>

          <div>
            <h4 className="font-retro text-lg text-[#F7E7CE] mb-6">Newsletter</h4>
            <p className="text-[#E8DCCB]/60 font-sans text-sm leading-relaxed mb-4">
              Subscribe for exclusive cinematic blends and vintage events.
            </p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-[#2A1715] border border-[#D4AF37]/20 text-[#F7E7CE] px-4 py-2 w-full focus:outline-none focus:border-[#D4AF37] font-sans text-sm"
              />
              <button className="bg-[#D4AF37] text-[#110908] px-4 py-2 font-sans font-semibold hover:bg-[#F7E7CE] transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-[#D4AF37]/10 pt-8 flex flex-col md:flex-row justify-between items-center text-[#E8DCCB]/40 font-sans text-xs">
          <p>&copy; {new Date().getFullYear()} Retro Reel Cafe. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-[#D4AF37]">Privacy Policy</a>
            <a href="#" className="hover:text-[#D4AF37]">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
