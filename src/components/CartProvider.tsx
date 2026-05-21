"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";

type CartContextType = {
  cartCount: number;
  addToCart: (itemName: string) => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartCount, setCartCount] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const addToCart = (itemName: string) => {
    setCartCount((prev) => prev + 1);
    setToastMessage(`Added ${itemName} to order!`);
    
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  return (
    <CartContext.Provider value={{ cartCount, addToCart }}>
      {children}
      
      {/* Global Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[100] bg-[#FF5A00] text-white px-6 py-3 rounded-full font-bold flex items-center gap-3 shadow-[0_10px_40px_rgba(255,90,0,0.5)]"
          >
            <div className="bg-white/20 rounded-full p-1">
              <Check size={16} className="text-white" />
            </div>
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
