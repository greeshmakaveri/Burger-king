"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, Users, CheckCircle2 } from "lucide-react";
import PaymentModal from "./PaymentModal";

export default function Reservation() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsPaymentOpen(true);
  };
  
  const handlePaymentSuccess = () => {
    setIsPaymentOpen(false);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000); // Reset after 5 seconds
  };

  return (
    <section id="reservations" className="py-24 bg-[#110908] relative border-t border-[#D4AF37]/10">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <h2 className="font-retro text-4xl md:text-5xl text-[#F7E7CE] mb-6">Reserve Your Experience</h2>
            <p className="text-[#E8DCCB] font-sans text-lg leading-relaxed mb-10">
              Secure your spot in our cinematic cafe. Whether it's an intimate date or a creative session, we ensure an unforgettable ambiance.
            </p>
            <div className="hidden lg:block w-64 h-80 bg-[#16100E] rounded-lg overflow-hidden border border-[#D4AF37]/20 relative">
               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=600&auto=format&fit=crop')] bg-cover bg-center opacity-70 mix-blend-luminosity"></div>
               <div className="absolute inset-0 bg-[#D4AF37]/10 mix-blend-overlay"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:w-1/2 w-full"
          >
            <div className="glass p-8 md:p-12 rounded-xl border border-[#D4AF37]/20 relative overflow-hidden min-h-[400px] flex items-center justify-center">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    onSubmit={handleSubmit}
                    className="w-full space-y-6"
                  >
                    <div className="flex flex-col gap-2">
                      <label className="text-[#F7E7CE] font-sans text-sm uppercase tracking-widest">Date</label>
                      <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#D4AF37]" />
                        <input type="date" required className="w-full bg-[#16100E] border border-[#D4AF37]/30 text-[#E8DCCB] pl-12 pr-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors" />
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-6">
                      <div className="flex flex-col gap-2 w-full">
                        <label className="text-[#F7E7CE] font-sans text-sm uppercase tracking-widest">Time</label>
                        <div className="relative">
                          <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#D4AF37]" />
                          <select required className="w-full bg-[#16100E] border border-[#D4AF37]/30 text-[#E8DCCB] pl-12 pr-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors appearance-none">
                            <option value="">Select Time</option>
                            <option value="10:00">10:00 AM</option>
                            <option value="13:00">1:00 PM</option>
                            <option value="18:00">6:00 PM</option>
                            <option value="20:00">8:00 PM</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2 w-full">
                        <label className="text-[#F7E7CE] font-sans text-sm uppercase tracking-widest">Guests</label>
                        <div className="relative">
                          <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#D4AF37]" />
                          <select required className="w-full bg-[#16100E] border border-[#D4AF37]/30 text-[#E8DCCB] pl-12 pr-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors appearance-none">
                            <option value="">Guests</option>
                            <option value="1">1 Person</option>
                            <option value="2">2 People</option>
                            <option value="3">3 People</option>
                            <option value="4+">4+ People</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <button type="submit" className="w-full bg-[#D4AF37] text-[#16100E] font-sans uppercase tracking-widest py-4 mt-4 hover:bg-[#F7E7CE] transition-colors font-semibold">
                      Confirm Booking
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center text-center space-y-4"
                  >
                    <CheckCircle2 className="w-20 h-20 text-[#D4AF37] mb-2" />
                    <h3 className="font-retro text-3xl text-[#F7E7CE]">Table Reserved</h3>
                    <p className="text-[#E8DCCB] font-sans">
                      Your cinematic experience awaits. <br /> Check your email for confirmation.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>
      </div>
      
      <PaymentModal 
        isOpen={isPaymentOpen} 
        onClose={() => setIsPaymentOpen(false)} 
        onSuccess={handlePaymentSuccess} 
        amount="$25.00" 
        title="Reservation Deposit" 
      />
    </section>
  );
}
