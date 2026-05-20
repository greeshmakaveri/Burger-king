"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import { Heart, MessageCircle, Camera } from "lucide-react";

const galleryImages = [
  { id: 1, src: "/images/gallery_1.png", alt: "Vintage Cafe Interior Wide Shot", likes: 342, comments: 28 },
  { id: 2, src: "/images/gallery_2.png", alt: "Barista pulling espresso shot", likes: 512, comments: 45 },
  { id: 3, src: "/images/gallery_3.png", alt: "Cozy leather armchair corner", likes: 289, comments: 12 },
  { id: 4, src: "/images/golden_croissant.png", alt: "Golden Croissant", likes: 843, comments: 67 },
  { id: 5, src: "/images/directors_matcha.png", alt: "Director's Matcha", likes: 621, comments: 54 },
  { id: 6, src: "/images/noir_affogato.png", alt: "Noir Affogato", likes: 456, comments: 39 },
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
          <div className="flex items-center justify-center gap-3 mb-4">
            <Camera className="w-8 h-8 text-[#D4AF37]" />
            <h2 className="font-retro text-4xl md:text-5xl text-[#F7E7CE]">@RetroReelCafe</h2>
          </div>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto opacity-50 mb-4"></div>
          <p className="text-[#E8DCCB] font-sans text-sm">Follow us on Instagram for behind-the-scenes magic.</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-1 md:gap-4 max-w-5xl mx-auto">
          {galleryImages.map((img, index) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative aspect-square overflow-hidden group cursor-pointer"
            >
              <Image 
                src={img.src} 
                alt={img.alt} 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6 text-[#F7E7CE]">
                <div className="flex items-center gap-2">
                  <Heart className="w-6 h-6 fill-current" />
                  <span className="font-sans font-bold">{img.likes}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-6 h-6 fill-current" />
                  <span className="font-sans font-bold">{img.comments}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
