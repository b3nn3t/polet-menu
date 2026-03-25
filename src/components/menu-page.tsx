'use client';

import { useState, useMemo } from 'react';
import { MENU_DATA, CATEGORIES } from '@/lib/menu-data';
import { MenuHeader } from './menu-header';
import { CategoryTabs } from './category-tabs';
import { MenuCard } from './menu-card';
import { CartDrawer } from './cart-drawer';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

export const MenuPage = () => {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].id);

  const filteredItems = useMemo(() => 
    MENU_DATA.filter(item => item.category === activeCategory),
    [activeCategory]
  );

  const recommendedItems = useMemo(() => 
    MENU_DATA.filter(item => item.isPopular).slice(0, 4),
    []
  );

  return (
    <div className="min-h-screen bg-[#FAFAFA] pb-32">
      <MenuHeader />
      
      {/* Hero Section */}
      <section className="px-6 py-8 bg-white">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-[40px] bg-gray-900 p-8 text-white aspect-[16/9] flex flex-col justify-end"
        >
          <img 
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop" 
            alt="Hero" 
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={16} className="text-red-400" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-red-400">Special Offer</span>
            </div>
            <h2 className="text-3xl font-black leading-tight mb-2">Вкус Кореи в сердце города</h2>
            <p className="text-sm text-gray-300 font-medium max-w-[200px]">Откройте для себя аутентичные рецепты и европейский комфорт.</p>
          </div>
        </motion.div>
      </section>

      {/* Recommendations (AI Block) */}
      <section className="py-6">
        <div className="px-6 flex items-center justify-between mb-4">
          <h3 className="text-xl font-black text-gray-900">Рекомендуем вам</h3>
          <button className="text-red-500 text-sm font-bold flex items-center gap-1">
            Все <ArrowRight size={14} />
          </button>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar px-6">
          {recommendedItems.map((item) => (
            <div key={item.id} className="min-w-[280px]">
              <MenuCard item={item} />
            </div>
          ))}
        </div>
      </section>

      <CategoryTabs 
        activeCategory={activeCategory} 
        onCategoryChange={setActiveCategory} 
      />

      {/* Menu Grid */}
      <main className="px-6 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </div>
      </main>

      <CartDrawer />
    </div>
  );
};
