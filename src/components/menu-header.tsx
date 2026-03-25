'use client';

import { motion } from 'framer-motion';
import { Plane } from 'lucide-react';

export const MenuHeader = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex items-center justify-between">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-2"
      >
        <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white">
          <Plane size={20} />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900">ПОЛЁТ</h1>
          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-medium">Restaurant & Bar</p>
        </div>
      </motion.div>
      
      <div className="flex items-center gap-4">
        <div className="text-right hidden sm:block">
          <p className="text-xs text-gray-400">Европейская & Корейская</p>
          <p className="text-sm font-medium text-gray-900">Открыто до 23:00</p>
        </div>
      </div>
    </header>
  );
};
