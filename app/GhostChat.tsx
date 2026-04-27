"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import { usePersonaStore } from '@/app/usePersonaStore';

export default function GhostChat() {
  const [isOpen, setIsOpen] = useState(false);
  const { persona } = usePersonaStore();
  const [message, setMessage] = useState("Hello! I am Ghost AI. Looking for something special?");

  // এআই নিজেই কথা বলা শুরু করবে ইউজারের মুড দেখে
  useEffect(() => {
    if (persona === 'Researcher') {
      setMessage("I see you're checking the technical specs. Need a comparison chart?");
    } else if (persona === 'Impulse Buyer') {
      setMessage("Hurry! Prices are fluctuating. Want a 10% secret discount code?");
    }
  }, [persona]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 100, scale: 0.5 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.5 }}
            className="bg-zinc-900 border border-white/10 w-80 h-96 rounded-3xl shadow-2xl overflow-hidden flex flex-col mb-4"
          >
            {/* Chat Header */}
            <div className="p-4 bg-white/5 border-b border-white/10 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Bot size={18} className="text-blue-400" />
                <span className="text-xs font-bold text-white uppercase tracking-widest">Ghost AI</span>
              </div>
              <button onClick={() => setIsOpen(false)}><X size={18} className="text-white/50" /></button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 flex flex-col gap-4 overflow-y-auto">
              <div className="bg-blue-500/10 border border-blue-500/20 p-3 rounded-2xl rounded-tl-none">
                <p className="text-sm text-blue-100">{message}</p>
              </div>
            </div>

            {/* Chat Input */}
            <div className="p-4 bg-white/5 border-t border-white/10 flex gap-2">
              <input 
                type="text" 
                placeholder="Ask Ghost..." 
                className="bg-transparent text-xs text-white outline-none flex-1"
              />
              <button className="text-blue-400"><Send size={16} /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-white text-black p-4 rounded-full shadow-xl hover:scale-110 transition-transform active:scale-95"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>
    </div>
  );
}