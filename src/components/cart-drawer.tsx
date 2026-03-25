'use client';

import { useState, useEffect } from 'react';
import { useCartStore } from '@/lib/store';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X, Plus, Minus, Trash2, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export const CartDrawer = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { items, updateQuantity, removeItem, totalPrice, totalCount } = useCartStore();

  const count = totalCount();
  const total = totalPrice();

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  return (
    <>
      {/* Floating Cart Button */}
      <AnimatePresence>
        {count > 0 && (
          <motion.button
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-red-500 text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 min-w-[200px] justify-between hover:bg-red-600 transition-colors"
          >
            <div className="flex items-center gap-2">
              <div className="relative">
                <ShoppingBag size={20} />
                <span className="absolute -top-2 -right-2 bg-white text-red-500 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {count}
                </span>
              </div>
              <span className="font-bold text-sm uppercase tracking-wider">Корзина</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="font-black text-lg">{total} ₽</span>
              <ChevronRight size={18} />
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />
        )}
      </AnimatePresence>

      {/* Bottom Sheet */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[40px] z-[70] max-h-[85vh] flex flex-col shadow-2xl"
          >
            {/* Handle */}
            <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mt-4 mb-2" />
            
            <div className="px-6 py-4 flex items-center justify-between border-b border-gray-50">
              <h2 className="text-2xl font-black text-gray-900">Ваш заказ</h2>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6 no-scrollbar">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-4">
                    <ShoppingBag size={32} />
                  </div>
                  <p className="text-gray-500 font-medium">В корзине пока пусто</p>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div 
                    layout
                    key={item.id} 
                    className="flex items-center gap-4"
                  >
                    <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-gray-900 truncate">{item.name}</h4>
                      <p className="text-red-500 font-black text-sm">{item.price} ₽</p>
                    </div>
                    <div className="flex items-center gap-3 bg-gray-50 p-1 rounded-2xl">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-8 h-8 bg-white rounded-xl flex items-center justify-center shadow-sm text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="font-bold text-gray-900 w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-8 h-8 bg-white rounded-xl flex items-center justify-center shadow-sm text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 bg-white border-t border-gray-50 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 font-medium">Итого к оплате</span>
                  <span className="text-3xl font-black text-gray-900">{total} ₽</span>
                </div>
                <button className="w-full bg-red-500 text-white py-5 rounded-3xl font-bold text-lg shadow-xl shadow-red-100 hover:bg-red-600 transition-all active:scale-[0.98]">
                  Оформить заказ
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
