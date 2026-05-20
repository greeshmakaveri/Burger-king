"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Moon, Sun, Music } from "lucide-react";

export default function AmbianceToggle() {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setMounted(true);
    
    // Initialize audio
    audioRef.current = new Audio("https://upload.wikimedia.org/wikipedia/commons/1/1a/Cafe_noise.ogg");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    // Check initial theme
    if (document.documentElement.classList.contains("dark")) {
      setIsDark(true);
    } else {
      setIsDark(false);
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  };

  const toggleAudio = () => {
    if (!audioRef.current) return;

    if (isAudioPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
    }
    setIsAudioPlaying(!isAudioPlaying);
  };

  if (!mounted) return null;

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleTheme}
        className="w-12 h-12 rounded-full glass flex items-center justify-center text-[#D4AF37] border border-[#D4AF37]/30 hover:bg-[#D4AF37] hover:text-[#16100E] transition-colors shadow-lg"
      >
        {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      </motion.button>
      
      <div className="relative group">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleAudio}
          className="w-12 h-12 rounded-full glass flex items-center justify-center text-[#D4AF37] border border-[#D4AF37]/30 hover:bg-[#D4AF37] hover:text-[#16100E] transition-colors shadow-lg relative"
        >
          {isAudioPlaying ? (
            <>
              <Volume2 className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#D4AF37]"></span>
              </span>
            </>
          ) : (
            <VolumeX className="w-5 h-5" />
          )}
        </motion.button>

        {/* Tooltip */}
        <div className="absolute right-16 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          <div className="glass px-4 py-2 rounded text-xs font-sans text-[#E8DCCB] border border-[#D4AF37]/20 flex items-center gap-2">
            <Music className="w-3 h-3 text-[#D4AF37]" />
            {isAudioPlaying ? "Now Playing: Cafe Ambience" : "Toggle Cafe Ambience"}
          </div>
        </div>
      </div>
    </div>
  );
}
