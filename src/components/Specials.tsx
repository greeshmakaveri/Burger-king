"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import PaymentModal from "./PaymentModal";

const specials = [
  {
    id: 1,
    title: "The Gatsby Mocha",
    description: "Rich dark chocolate blended with single-origin espresso, topped with gold leaf dust.",
    image: "/images/gatsby_mocha.png",
    price: "$8",
  },
  {
    id: 2,
    title: "Cinematic Cold Brew",
    description: "24-hour steeped cold brew infused with madagascar vanilla and a hint of cherry.",
    image: "/images/cinematic_cold_brew.png",
    price: "$7",
  },
  {
    id: 3,
    title: "Velvet Red Velvet",
    description: "Classic red velvet cake with a twist of deep burgundy cocoa and cream cheese frosting.",
    image: "/images/velvet_red_velvet.png",
    price: "$9",
  },
  {
    id: 4,
    title: "Golden Age Croissant",
    description: "Flaky butter croissant brushed with a glossy honey glaze and served warm.",
    image: "/images/golden_croissant.png",
    price: "$6",
  },
  {
    id: 5,
    title: "Director's Matcha",
    description: "Premium ceremonial grade matcha latte contrasting with a dark, moody aesthetic.",
    image: "/images/directors_matcha.png",
    price: "$8",
  },
  {
    id: 6,
    title: "Noir Affogato",
    description: "A scoop of vintage vanilla bean ice cream drowned in dark, rich espresso.",
    image: "/images/noir_affogato.png",
    price: "$7",
  },
];

export default function Specials() {
  const [selectedItem, setSelectedItem] = useState<typeof specials[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOrder = (item: typeof specials[0]) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  return (
    <section id="menu" className="py-24 bg-[#110908] relative">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-retro text-4xl md:text-5xl text-[#F7E7CE] mb-4">Featured Specials</h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto opacity-50"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {specials.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.2 }}
              whileHover={{ y: -10 }}
              onClick={() => handleOrder(item)}
              className="glass rounded-xl group cursor-pointer border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all duration-300 relative overflow-hidden flex flex-col h-full"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/0 to-[#D4AF37]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />
              
              <div className="relative w-full h-64 overflow-hidden rounded-t-xl z-10">
                <Image 
                  src={item.image} 
                  alt={item.title} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#16100E] to-transparent opacity-80" />
              </div>

              <div className="p-8 flex flex-col flex-grow relative z-10 -mt-12 bg-gradient-to-t from-[#16100E] via-[#16100E] to-transparent">
                <h3 className="font-retro text-2xl text-[#F7E7CE] mb-3">{item.title}</h3>
                <p className="text-[#E8DCCB] font-sans text-sm leading-relaxed mb-6 flex-grow">
                  {item.description}
                </p>
                
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-[#D4AF37] font-retro text-xl">{item.price}</span>
                  <span className="text-xs uppercase tracking-widest text-[#E8DCCB] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Add to Cart
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      <PaymentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={() => setIsModalOpen(false)} 
        amount={selectedItem?.price || ""} 
        title={`Order: ${selectedItem?.title}`} 
      />
    </section>
  );
}
