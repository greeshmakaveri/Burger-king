"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const galleryImages = [
  { id: 1, src: "/images/gallery_1.png", alt: "Vintage Cafe Interior Wide Shot", span: "md:col-span-2 md:row-span-2" },
  { id: 2, src: "/images/gallery_2.png", alt: "Barista pulling espresso shot", span: "md:col-span-1 md:row-span-1" },
  { id: 3, src: "/images/gallery_3.png", alt: "Cozy leather armchair corner", span: "md:col-span-1 md:row-span-1" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-[#16100E] relative border-t border-[#D4AF37]/10">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-retro text-4xl md:text-5xl text-[#F7E7CE] mb-4">Cinematic Moments</h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto opacity-50"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[300px] gap-6">
          {galleryImages.map((img, index) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative rounded-xl overflow-hidden group cursor-pointer border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-colors ${img.span}`}
            >
              <Image 
                src={img.src} 
                alt={img.alt} 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#16100E]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="text-[#D4AF37] font-sans uppercase tracking-widest text-sm border border-[#D4AF37] px-6 py-2 glass backdrop-blur-sm">View</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
