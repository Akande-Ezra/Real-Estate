"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, PlayCircle, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";

interface VirtualTourModalProps {
  isOpen: boolean;
  onClose: () => void;
  propertyTitle: string;
}

export default function VirtualTourModal({ isOpen, onClose, propertyTitle }: VirtualTourModalProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setIsLoading(true);
      const timer = setTimeout(() => setIsLoading(false), 1500);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none p-4 md:p-10">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-md pointer-events-auto"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-5xl bg-card rounded-2xl md:rounded-[2rem] overflow-hidden shadow-2xl pointer-events-auto flex flex-col items-center justify-center border border-border/10 aspect-video"
          >
            <div className="absolute top-4 right-4 z-20">
              <button 
                onClick={onClose}
                className="p-2 rounded-full bg-black/40 text-white hover:bg-black/60 backdrop-blur-md transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="absolute top-4 left-6 z-20">
              <span className="px-4 py-2 bg-black/40 backdrop-blur-md rounded-full text-white text-sm font-medium tracking-wide">
                Virtual Tour: {propertyTitle}
              </span>
            </div>

            {isLoading ? (
              <div className="flex flex-col items-center justify-center text-foreground/50">
                <Loader2 className="h-12 w-12 animate-spin mb-4 text-primary" />
                <p className="font-medium animate-pulse">Loading 3D Environment...</p>
              </div>
            ) : (
              <div className="relative w-full h-full bg-slate-900 group flex items-center justify-center overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop" 
                  alt="3D Tour Environment" 
                  className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105"
                  style={{ animation: 'pan 30s linear infinite' }}
                />
                
                <style dangerouslySetInnerHTML={{__html: `
                  @keyframes pan {
                    0% { transform: scale(1.1) translateX(0); }
                    50% { transform: scale(1.1) translateX(-2%); }
                    100% { transform: scale(1.1) translateX(0); }
                  }
                `}} />

                <div className="z-10 flex flex-col items-center">
                   <button className="h-20 w-20 rounded-full bg-primary/20 backdrop-blur-md text-white flex items-center justify-center border border-white/20 hover:bg-primary hover:scale-110 transition-all duration-300">
                     <PlayCircle className="h-10 w-10 ml-1" />
                   </button>
                   <p className="mt-4 font-medium text-white/90 drop-shadow-md tracking-wide">Click to interact</p>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
