"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/CartProvider";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartCount } = useCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled ? "glass py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="font-bebas text-3xl tracking-widest text-white">
          BURGER<span className="text-[#FF5A00]">LAB</span>
        </div>

        <div className="hidden md:flex gap-8 items-center font-poppins text-sm font-medium text-white/80">
          <a href="#menu" className="hover:text-[#FFB800] transition-colors">Menu</a>
          <a href="#build" className="hover:text-[#FFB800] transition-colors">Build</a>
          <a href="#reviews" className="hover:text-[#FFB800] transition-colors">Reviews</a>
          <a href="#reservation" className="hover:text-[#FFB800] transition-colors">Reservation</a>
        </div>

        <div className="flex gap-4 items-center">
          <button className="relative p-2 text-white hover:text-[#FFB800] transition-colors">
            <ShoppingBag size={24} />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-[#FF5A00] text-xs flex items-center justify-center rounded-full font-bold">
                {cartCount}
              </span>
            )}
          </button>
          
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
          
          <a href="#reservation" className="hidden md:block bg-gradient-to-r from-[#FF5A00] to-[#FFB800] text-black font-bold py-2 px-6 rounded-full hover:scale-105 transition-transform">
            Order Now
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
