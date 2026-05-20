"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";

const branches = [
  {
    id: 1,
    name: "The Original Reel",
    address: "123 Vintage Avenue, Downtown Cinematic District",
    phone: "+1 (555) 123-4567",
    hours: "Mon - Sun: 7:00 AM - 10:00 PM",
    delay: 0
  },
  {
    id: 2,
    name: "The Westside Studio",
    address: "890 Sunset Boulevard, Westside",
    phone: "+1 (555) 987-6543",
    hours: "Mon - Sun: 8:00 AM - 11:00 PM",
    delay: 0.2
  },
  {
    id: 3,
    name: "The Midnight Lounge",
    address: "444 Riverside Arts District",
    phone: "+1 (555) 555-4444",
    hours: "Tue - Sun: 4:00 PM - 2:00 AM",
    delay: 0.4
  }
];

export default function Locations() {
  return (
    <section className="py-24 bg-[#16100E] relative border-t border-[#D4AF37]/10">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-retro text-4xl md:text-5xl text-[#F7E7CE] mb-4">Our Locations</h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto opacity-50"></div>
          <p className="mt-6 text-[#E8DCCB] font-sans text-lg max-w-2xl mx-auto">
            Find us across the city. Each branch offers a unique cinematic experience and exclusive signature blends.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {branches.map((branch) => (
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: branch.delay }}
              whileHover={{ y: -5 }}
              className="glass p-8 rounded-xl border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all duration-300 flex flex-col h-full relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                <MapPin className="w-24 h-24 text-[#D4AF37]" />
              </div>
              
              <h3 className="font-retro text-2xl text-[#F7E7CE] mb-6 relative z-10">{branch.name}</h3>
              
              <div className="space-y-4 flex-grow relative z-10">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D4AF37] mt-1 shrink-0" />
                  <p className="text-[#E8DCCB] font-sans text-sm leading-relaxed">
                    {branch.address}
                  </p>
                </div>
                
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <p className="text-[#E8DCCB] font-sans text-sm">
                    {branch.phone}
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#D4AF37] mt-1 shrink-0" />
                  <p className="text-[#E8DCCB] font-sans text-sm leading-relaxed">
                    {branch.hours}
                  </p>
                </div>
              </div>
              
              <div className="mt-8 pt-6 border-t border-[#D4AF37]/20 relative z-10">
                <a 
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.address)}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#D4AF37] text-sm uppercase tracking-widest font-sans hover:text-[#F7E7CE] transition-colors flex items-center gap-2"
                >
                  Get Directions
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
