"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Sparkles, Send } from "lucide-react";

export default function AIPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "ai", text: "Hey! Looking for the perfect burger? Let me recommend one based on your cravings." }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    
    setMessages(prev => [...prev, { role: "user", text: input }]);
    setInput("");
    
    setTimeout(() => {
      setMessages(prev => [
        ...prev, 
        { role: "ai", text: "Based on that, I highly recommend our Spicy Crispy Chicken Burger! It has just the right kick." }
      ]);
    }, 1000);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-[#FF5A00] text-white py-3 px-5 rounded-full shadow-lg glow-orange hover:scale-105 transition-transform flex items-center gap-2 font-bold"
      >
        <MessageCircle size={24} />
        <span>AI Chat</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-24 right-6 z-50 w-80 glass-card rounded-2xl overflow-hidden flex flex-col"
          >
            <div className="bg-[#1A1A1A] p-4 flex justify-between items-center border-b border-white/10">
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-[#FFB800]" />
                <h3 className="font-bebas text-xl text-[#F5F5F5] tracking-wide">BurgerAI</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/50 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 p-4 h-64 overflow-y-auto flex flex-col gap-3">
              {messages.map((msg, i) => (
                <div key={i} className={`max-w-[80%] p-3 rounded-xl text-sm ${msg.role === 'ai' ? 'bg-[#2A2A2A] text-white self-start rounded-tl-sm' : 'bg-[#FF5A00] text-white self-end rounded-tr-sm'}`}>
                  {msg.text}
                </div>
              ))}
            </div>
            
            <div className="p-3 border-t border-white/10 bg-[#0A0A0A] flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="I'm craving something..."
                className="flex-1 bg-[#1A1A1A] text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#FF5A00]"
              />
              <button onClick={handleSend} className="bg-[#FF5A00] text-white p-2 rounded-lg hover:bg-[#E04D00] transition-colors">
                <Send size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
