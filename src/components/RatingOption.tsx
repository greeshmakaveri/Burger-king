"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";

export default function RatingOption() {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleRating = (value: number) => {
    setRating(value);
  };

  const handleSubmit = () => {
    if (rating > 0) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setRating(0);
      }, 5000); // Reset after 5 seconds
    }
  };

  return (
    <section className="py-16 bg-[#2A1715] relative border-t border-[#D4AF37]/10">
      <div className="container mx-auto px-6 text-center">
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="rating-ui"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              viewport={{ once: true }}
              className="max-w-xl mx-auto glass p-10 rounded-2xl border border-[#D4AF37]/30"
            >
              <h3 className="font-retro text-3xl text-[#F7E7CE] mb-4">Rate Your Experience</h3>
              <p className="text-[#E8DCCB] font-sans text-sm mb-8">
                Did you enjoy your time at Retro Reel? Let us know how we did!
              </p>
              
              <div className="flex justify-center gap-2 mb-8">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    onClick={() => handleRating(star)}
                    className="focus:outline-none transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-10 h-10 transition-all duration-300 ${
                        star <= (hoveredRating || rating)
                          ? "fill-[#D4AF37] text-[#D4AF37]"
                          : "text-[#D4AF37]/30"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSubmit}
                disabled={rating === 0}
                className="bg-[#D4AF37] text-[#16100E] font-sans uppercase tracking-widest text-sm font-semibold px-8 py-3 hover:bg-[#F7E7CE] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Rating
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="thank-you"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-xl mx-auto glass p-12 rounded-2xl border border-[#D4AF37]/30"
            >
              <Star className="w-16 h-16 fill-[#D4AF37] text-[#D4AF37] mx-auto mb-6 animate-pulse" />
              <h3 className="font-retro text-3xl text-[#F7E7CE] mb-2">Thank You!</h3>
              <p className="text-[#E8DCCB] font-sans">
                Your feedback helps us perfect the cinematic experience.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
