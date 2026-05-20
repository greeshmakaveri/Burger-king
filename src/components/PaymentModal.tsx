"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, QrCode, Apple, CheckCircle2 } from "lucide-react";
import { useState } from "react";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  amount: string;
  title: string;
}

export default function PaymentModal({ isOpen, onClose, onSuccess, amount, title }: PaymentModalProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      
      // Notify parent after success animation
      setTimeout(() => {
        setIsSuccess(false);
        onSuccess();
      }, 2000);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#000000]/60 backdrop-blur-sm z-[100]"
          />
          
          <div className="fixed inset-0 flex items-center justify-center z-[101] pointer-events-none p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#16100E] border border-[#D4AF37]/30 rounded-2xl w-full max-w-md p-6 sm:p-8 pointer-events-auto relative shadow-2xl shadow-[#D4AF37]/10"
            >
              <button 
                onClick={onClose}
                className="absolute right-4 top-4 text-[#E8DCCB]/60 hover:text-[#D4AF37] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {!isSuccess ? (
                <div className="space-y-6">
                  <div className="text-center space-y-2">
                    <h2 className="font-retro text-2xl text-[#F7E7CE] uppercase tracking-wider">Checkout</h2>
                    <p className="text-[#E8DCCB] font-sans text-sm">
                      {title}
                    </p>
                    <div className="text-[#D4AF37] font-retro text-3xl mt-2">{amount}</div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-[#110908] border border-[#D4AF37]/20 p-6 rounded-xl flex flex-col items-center justify-center space-y-4">
                      <div className="w-32 h-32 bg-white p-2 rounded-lg flex items-center justify-center">
                        <QrCode className="w-full h-full text-black" strokeWidth={1.5} />
                      </div>
                      <p className="text-[#E8DCCB] font-sans text-sm text-center">
                        Scan with your mobile banking app or camera to pay
                      </p>
                    </div>

                    <button 
                      type="button" 
                      onClick={handlePayment}
                      disabled={isProcessing}
                      className="w-full bg-[#D4AF37] text-[#16100E] font-sans uppercase tracking-widest py-3 mt-4 hover:bg-[#F7E7CE] transition-colors font-semibold rounded disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center h-12"
                    >
                      {isProcessing ? (
                        <div className="w-5 h-5 border-2 border-[#16100E]/30 border-t-[#16100E] rounded-full animate-spin" />
                      ) : (
                        `I have Scanned`
                      )}
                    </button>
                  </div>

                  <div className="relative flex items-center py-2">
                    <div className="flex-grow border-t border-[#D4AF37]/10"></div>
                    <span className="flex-shrink-0 mx-4 text-[#E8DCCB]/50 text-xs uppercase tracking-widest">Or</span>
                    <div className="flex-grow border-t border-[#D4AF37]/10"></div>
                  </div>

                  <button 
                    type="button"
                    onClick={handlePayment}
                    className="w-full bg-black border border-white/10 text-white font-sans py-3 hover:bg-white/5 transition-colors rounded flex items-center justify-center gap-2"
                  >
                    <Apple className="w-5 h-5 fill-current" />
                    <span>Pay</span>
                  </button>
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 space-y-4"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", bounce: 0.5 }}
                  >
                    <CheckCircle2 className="w-20 h-20 text-[#D4AF37]" />
                  </motion.div>
                  <h3 className="font-retro text-2xl text-[#F7E7CE]">Payment Successful</h3>
                  <p className="text-[#E8DCCB]/70 font-sans text-sm text-center">
                    Your transaction has been securely processed.
                  </p>
                </motion.div>
              )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
