"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Coffee } from "lucide-react";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
}

export default function Chatbox() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", text: "Welcome to Retro Reel Cafe! I'm the Barista Bot. How can I help you today?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const getBotResponse = (text: string) => {
    const lower = text.toLowerCase();
    if (lower.includes("menu") || lower.includes("coffee") || lower.includes("food")) {
      return "Our featured specials include The Gatsby Mocha, Cinematic Cold Brew, and the Golden Age Croissant. You can explore our full menu in the 'Specials' section!";
    } else if (lower.includes("book") || lower.includes("reserve") || lower.includes("table")) {
      return "You can reserve a table right here on our website! Just scroll down to the 'Reservation' section or click 'Reserve Table' in the navigation bar.";
    } else if (lower.includes("time") || lower.includes("hours") || lower.includes("open")) {
      return "We are open every day from 7:00 AM to 10:00 PM. The perfect time for a cinematic coffee experience!";
    } else if (lower.includes("hello") || lower.includes("hi")) {
      return "Hello there! Craving a vintage espresso or perhaps a slice of Velvet Red Velvet cake?";
    } else {
      return "I'm just a simple Barista Bot! I can help you with the menu, opening hours, or booking a table.";
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { id: Date.now().toString(), text: input, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const botMessage: Message = { id: (Date.now() + 1).toString(), text: getBotResponse(userMessage.text), sender: "bot" };
      setMessages((prev) => [...prev, botMessage]);
    }, 1500); // Simulate typing delay
  };

  return (
    <div className="fixed bottom-8 left-8 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-20 left-0 w-80 sm:w-96 glass rounded-2xl border border-[#D4AF37]/30 shadow-2xl overflow-hidden flex flex-col h-[500px]"
          >
            {/* Header */}
            <div className="bg-[#16100E] border-b border-[#D4AF37]/20 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37]">
                  <Coffee className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-retro text-[#F7E7CE] text-lg leading-none">Barista Bot</h3>
                  <span className="text-[#D4AF37] text-xs uppercase tracking-widest">Online</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-[#E8DCCB] hover:text-[#D4AF37] transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 flex flex-col bg-[#16100E]/80 backdrop-blur-md">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm font-sans ${
                    msg.sender === "user"
                      ? "bg-[#D4AF37] text-[#16100E] self-end rounded-br-none"
                      : "bg-[#2A1715] text-[#E8DCCB] self-start rounded-bl-none border border-[#D4AF37]/20"
                  }`}
                >
                  {msg.text}
                </motion.div>
              ))}
              {isTyping && (
                <div className="bg-[#2A1715] text-[#E8DCCB] self-start rounded-2xl rounded-bl-none border border-[#D4AF37]/20 px-4 py-2 max-w-[80%]">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-bounce" style={{ animationDelay: "0ms" }}></span>
                    <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-bounce" style={{ animationDelay: "150ms" }}></span>
                    <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-bounce" style={{ animationDelay: "300ms" }}></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-[#16100E] border-t border-[#D4AF37]/20">
              <form onSubmit={handleSend} className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask the Barista..."
                  className="w-full bg-[#2A1715] border border-[#D4AF37]/30 text-[#F7E7CE] rounded-full pl-4 pr-12 py-3 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors font-sans"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="absolute right-2 w-8 h-8 flex items-center justify-center text-[#D4AF37] disabled:opacity-50 hover:text-[#F7E7CE] transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative flex items-center gap-4">
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute right-20 bottom-1 w-64 glass p-3 rounded-xl border border-[#D4AF37]/30 shadow-lg flex items-start gap-3 cursor-pointer hover:bg-[#D4AF37]/10 transition-colors"
              onClick={() => setIsOpen(true)}
            >
              <div className="w-8 h-8 shrink-0 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37]">
                <Coffee className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[#F7E7CE] font-sans text-xs font-semibold mb-1">AI Recommendation</p>
                <p className="text-[#E8DCCB]/80 font-sans text-xs leading-relaxed">Try our Director's Matcha with Oat Milk! ✨</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full glass flex items-center justify-center text-[#D4AF37] border border-[#D4AF37]/30 hover:bg-[#D4AF37] hover:text-[#16100E] transition-colors shadow-2xl"
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
        </motion.button>
      </div>
    </div>
  );
}
