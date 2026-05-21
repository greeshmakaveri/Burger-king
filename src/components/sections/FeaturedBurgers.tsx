"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { useCart } from "@/components/CartProvider";

const menuItems = {
  Burgers: [
    { id: 1, name: "The Signature Lab", price: "$14.99", img: "/images/featured_burger_1.png", tag: "Bestseller", desc: "Double smash patty, aged cheddar, truffle mayo, brioche." },
    { id: 2, name: "Spicy Inferno", price: "$13.99", img: "/images/featured_burger_2.png", tag: "Hot", desc: "Crispy chicken, ghost pepper jack, jalapeño slaw." },
    { id: 3, name: "Green Goddess", price: "$15.99", img: "/images/featured_burger_3.png", tag: "Vegan", desc: "Beyond patty, avocado smash, vegan truffle aioli." },
    { id: 4, name: "The Classic Smash", price: "$11.99", img: "/images/hero_burger.png", tag: "Classic", desc: "Single smash patty, American cheese, house pickles, lab sauce." },
    { id: 5, name: "Mushroom Swiss", price: "$14.49", img: "/images/featured_burger_1.png", tag: "Savory", desc: "Angus beef, roasted wild mushrooms, swiss cheese, garlic aioli." },
    { id: 6, name: "BBQ Bacon Ranch", price: "$15.49", img: "/images/featured_burger_2.png", tag: "Smoky", desc: "Double patty, crispy bacon, onion rings, house BBQ, ranch." }
  ],
  Drinks: [
    { id: 10, name: "Classic Cola", price: "$2.99", img: "/images/bun_brioche.png", tag: "Fizzy", desc: "Ice cold classic cola with a slice of lemon." },
    { id: 11, name: "Vanilla Milkshake", price: "$5.99", img: "/images/cheese_brie.png", tag: "Sweet", desc: "Hand-spun vanilla bean ice cream shake." },
    { id: 12, name: "Craft Root Beer", price: "$3.49", img: "/images/bun_pretzel.png", tag: "Craft", desc: "Artisanal root beer made with real cane sugar." }
  ],
  Desserts: [
    { id: 20, name: "Lava Cake", price: "$6.99", img: "/images/patty_wagyu.png", tag: "Hot", desc: "Warm chocolate cake with a gooey molten center." },
    { id: 21, name: "New York Cheesecake", price: "$5.49", img: "/images/cheese_cheddar.png", tag: "Classic", desc: "Creamy cheesecake with a strawberry compote." },
    { id: 22, name: "Truffle Brownie", price: "$4.99", img: "/images/patty_beyond.png", tag: "Rich", desc: "Decadent dark chocolate brownie." }
  ]
};

export default function FeaturedBurgers() {
  const categories = Object.keys(menuItems) as Array<keyof typeof menuItems>;
  const { addToCart } = useCart();

  return (
    <section id="menu" className="w-full py-32 bg-[#0A0A0A] relative z-10">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center mb-20"
        >
          <span className="text-[#FF5A00] font-bold tracking-widest text-sm uppercase mb-2">Our Menu</span>
          <h2 className="font-bebas text-6xl text-white text-center">Featured Creations</h2>
        </motion.div>

        <div className="flex flex-col gap-24">
          {categories.map((cat) => (
            <div key={cat}>
              <h3 className="font-bebas text-4xl text-[#FFB800] mb-8 border-b border-white/10 pb-4">{cat}</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {menuItems[cat].map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="glass-card rounded-3xl p-6 flex flex-col group hover:-translate-y-4 transition-transform duration-500"
                  >
                    <div className="flex justify-between items-start w-full">
                      <span className="bg-[#FF5A00]/20 text-[#FF5A00] px-3 py-1 rounded-full text-xs font-bold">
                        {item.tag}
                      </span>
                      <span className="text-xl font-bold text-[#FFB800]">{item.price}</span>
                    </div>
                    
                    <div className="h-48 w-full flex items-center justify-center mt-6 mb-6">
                      <motion.img 
                        src={item.img} 
                        alt={item.name} 
                        className="w-full h-full object-contain filter drop-shadow-2xl group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>

                    <h3 className="font-bebas text-3xl text-white mb-2">{item.name}</h3>
                    <p className="text-white/60 text-sm mb-8 flex-1">{item.desc}</p>

                    <button 
                      onClick={() => addToCart(item.name)}
                      className="w-full py-4 rounded-xl border border-[#FF5A00]/30 flex items-center justify-center gap-2 text-white font-bold group-hover:bg-[#FF5A00] transition-colors"
                    >
                      <Plus size={20} /> Add to Order
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
