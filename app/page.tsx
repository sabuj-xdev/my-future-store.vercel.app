"use client";
import React, { useState, useEffect, useRef } from 'react';
import { usePersonaStore } from '@/app/usePersonaStore';
import GenerativeProductCard from '@/app/shop/GenerativeProductCard';
// GhostChat ইমপোর্ট করা হলো
import GhostChat from '@/app/GhostChat';

export default function Home() {
  const { persona, setPersona } = usePersonaStore();
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  
  // প্রোডাক্ট স্টেট
  const [products, setProducts] = useState([
    { id: 1, name: "Liquid Neural-Link v2", price: 499, specs: ["Latency: 1ms", "AI: v12", "Battery: 100h"], image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400" },
    { id: 2, name: "Cyber-Visor OLED", price: 850, specs: ["Display: 8K", "Refresh: 240Hz", "Field of View: 120°"], image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=400" },
    { id: 3, name: "Quantum Data Pad", price: 1200, specs: ["Storage: 100TB", "Processor: Q-Bit 4", "Security: Bio-Lock"], image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400" }
  ]);

  // রিয়েল-টাইম প্রাইসিং লজিক
  useEffect(() => {
    const interval = setInterval(() => {
      setProducts((currentProducts) =>
        currentProducts.map((p) => {
          const change = Math.floor(Math.random() * 10) - 5; 
          return { ...p, price: p.price + change };
        })
      );
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleMouseEnter = () => {
    timerRef.current = setTimeout(() => setPersona('Researcher'), 2000);
  };

  const handleMouseLeave = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setPersona('Minimalist');
  };

  return (
    <main className={`relative min-h-screen p-10 transition-all duration-700 ${persona === 'Impulse Buyer' ? 'bg-red-950' : 'bg-black'}`}>
      
      {/* মুড চেঞ্জ বাটন সেকশন */}
      <div className="flex gap-4 mb-10 justify-center">
        {['Minimalist', 'Researcher', 'Impulse Buyer'].map((m) => (
          <button 
            key={m} 
            onClick={() => setPersona(m as any)} 
            className={`px-4 py-2 border border-white/20 text-white text-xs rounded-full transition-all ${persona === m ? 'bg-white text-black' : 'hover:bg-white/10'}`}
          >
            {m} Mode
          </button>
        ))}
      </div>

      {/* প্রোডাক্ট গ্রিড */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((item) => (
          <div key={item.id} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            <GenerativeProductCard product={{...item, price: `$${item.price}`}} />
          </div>
        ))}
      </div>
      
      {/* স্ট্যাটাস বার */}
      <div className="mt-10 text-center">
        <p className="text-white/30 text-[10px] uppercase tracking-[0.2em] animate-pulse">
          Real-time supply chain pricing active • Ghost_Inv Engine v3.0
        </p>
      </div>

      {/* Ghost AI Chatbot কম্পোনেন্ট এখানে বসানো হলো */}
      <GhostChat />

    </main>
  );
}