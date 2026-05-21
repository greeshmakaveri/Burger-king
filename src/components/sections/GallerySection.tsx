"use client";

import { motion } from "framer-motion";
import { Heart, MessageCircle } from "lucide-react";

const posts = [
  { img: "/images/gallery_1.png", likes: "1.2k", comments: "84" },
  { img: "/images/gallery_2.png", likes: "856", comments: "42" },
  { img: "/images/featured_burger_1.png", likes: "2.4k", comments: "156" },
  { img: "/images/hero_burger.png", likes: "3.1k", comments: "210" },
  { img: "/images/featured_burger_2.png", likes: "1.8k", comments: "93" },
  { img: "/images/featured_burger_3.png", likes: "945", comments: "38" },
];

const InstagramIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

export default function GallerySection() {
  return (
    <section id="instagram" className="w-full py-24 bg-[#050505]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-6 md:mb-0"
          >
            <div className="w-16 h-16 bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888] rounded-full p-1">
              <div className="w-full h-full bg-[#111] rounded-full flex items-center justify-center">
                <InstagramIcon size={32} className="text-white" />
              </div>
            </div>
            <div>
              <h2 className="font-bebas text-4xl text-white tracking-wide">@BurgerLab</h2>
              <p className="text-white/50">Follow our delicious journey</p>
            </div>
          </motion.div>

          <motion.button 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-[#FF5A00] hover:text-white transition-colors flex items-center gap-2"
          >
            <InstagramIcon size={18} /> Follow Us
          </motion.button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {posts.map((post, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group overflow-hidden rounded-xl aspect-square cursor-pointer"
            >
              <img src={post.img} alt={`Instagram post ${i}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              
              {/* Instagram Hover Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-8">
                <div className="flex items-center gap-2 text-white font-bold text-lg">
                  <Heart className="fill-white" size={24} /> {post.likes}
                </div>
                <div className="flex items-center gap-2 text-white font-bold text-lg">
                  <MessageCircle className="fill-white" size={24} /> {post.comments}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
