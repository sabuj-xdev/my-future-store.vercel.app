"use client";
import { usePersonaStore } from '@/app/usePersonaStore';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Zap, BarChart3 } from 'lucide-react';

export default function GenerativeProductCard({ product }: any) {
  const { persona } = usePersonaStore();
  const isImpulse = persona === 'Impulse Buyer';
  const isResearcher = persona === 'Researcher';

  return (
    <motion.div layout className="relative p-6 rounded-3xl bg-zinc-900 border border-white/10 text-white overflow-hidden">
      <img src={product.image} className={`w-full object-cover rounded-xl transition-all ${isImpulse ? 'h-64' : 'h-40'}`} />
      <h3 className="text-xl font-bold mt-4">{product.name}</h3>
      <p className="text-2xl font-black mt-2">{product.price}</p>
      
      {isResearcher && (
        <div className="mt-4 text-xs text-blue-400 space-y-1">
          <p>Specs: {product.specs.join(', ')}</p>
        </div>
      )}

      {isImpulse && (
        <div className="mt-2 text-orange-500 text-xs font-bold animate-bounce flex items-center">
          <Zap size={14} /> 5 people buying right now!
        </div>
      )}

      <button className={`w-full mt-4 py-3 rounded-xl font-bold transition-all ${isImpulse ? 'bg-orange-600 scale-105' : 'bg-white text-black'}`}>
        {isImpulse ? 'GRAB NOW' : 'Add to Cart'}
      </button>
    </motion.div>
  );
}