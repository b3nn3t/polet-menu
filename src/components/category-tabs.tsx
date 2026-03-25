'use client';

import { CATEGORIES } from '@/lib/menu-data';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface CategoryTabsProps {
  activeCategory: string;
  onCategoryChange: (id: string) => void;
}

export const CategoryTabs = ({ activeCategory, onCategoryChange }: CategoryTabsProps) => {
  return (
    <div className="sticky top-[73px] z-40 bg-white/80 backdrop-blur-md border-b border-gray-100 overflow-x-auto no-scrollbar py-3 px-4">
      <div className="flex gap-2 min-w-max">
        {CATEGORIES.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={cn(
              "relative px-5 py-2 rounded-full text-sm font-medium transition-all duration-300",
              activeCategory === category.id 
                ? "text-white" 
                : "text-gray-500 bg-gray-50 hover:bg-gray-100"
            )}
          >
            {activeCategory === category.id && (
              <motion.div
                layoutId="active-category"
                className="absolute inset-0 bg-red-500 rounded-full"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10">{category.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
