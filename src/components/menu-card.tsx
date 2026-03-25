'use client';

import { MenuItem } from '@/lib/menu-data';
import { useCartStore } from '@/lib/store';
import { motion } from 'framer-motion';
import { Plus, Flame, Star, Info } from 'lucide-react';
import Image from 'next/image';

interface MenuCardProps {
  item: MenuItem;
}

export const MenuCard = ({ item }: MenuCardProps) => {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="group relative bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {item.isPopular && (
            <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1 shadow-sm">
              <Star size={12} className="text-yellow-500 fill-yellow-500" />
              <span className="text-[10px] font-bold text-gray-900 uppercase tracking-wider">Хит</span>
            </div>
          )}
          {item.isSpicy && (
            <div className="bg-red-500/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1 shadow-sm">
              <Flame size={12} className="text-white fill-white" />
              <span className="text-[10px] font-bold text-white uppercase tracking-wider">Остро</span>
            </div>
          )}
        </div>
      </div>

      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <h3 className="text-lg font-bold text-gray-900 leading-tight">{item.name}</h3>
          <span className="text-lg font-black text-red-500">{item.price} ₽</span>
        </div>
        <p className="text-xs text-gray-500 line-clamp-2 mb-4 leading-relaxed">
          {item.description}
        </p>
        
        <div className="flex items-center justify-between">
          <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
            <Info size={18} />
          </button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => addItem(item)}
            className="bg-gray-900 text-white w-10 h-10 rounded-2xl flex items-center justify-center shadow-lg shadow-gray-200 hover:bg-red-500 transition-colors duration-300"
          >
            <Plus size={20} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};
