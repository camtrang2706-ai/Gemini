/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, CreditCard } from 'lucide-react';
import { Product } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: Product[];
  onRemove: (index: number) => void;
  onCheckout: () => void;
  onProductClick: (product: Product) => void;
  t: any;
  lang: 'EN' | 'VN';
}

export function CartDrawer({ isOpen, onClose, cart, onRemove, onCheckout, onProductClick, t, lang }: CartDrawerProps) {
  const total = cart.reduce((acc, item) => {
    // Simple price parsing for demo purposes
    const priceStr = item.price.replace(/[^0-9.]/g, '');
    const price = parseFloat(priceStr) * (item.price.includes('M') ? 1000000 : 1000);
    return acc + price;
  }, 0);

  const formattedTotal = total >= 1000000 
    ? `${(total / 1000000).toFixed(1)}M VND` 
    : `${(total / 1000).toFixed(0)}k VND`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            onClick={onClose}
            className="absolute inset-0 bg-white/60 backdrop-blur-md"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
            className="absolute top-0 right-0 h-full w-full max-w-md bg-[#F5F2ED] shadow-2xl flex flex-col border-l border-white/40 overflow-hidden"
          >
            {/* Decorative pastel blobs */}
            <div className="absolute top-[-5%] right-[-10%] w-32 h-32 bg-[var(--accent-blue)]/10 blur-3xl rounded-full pointer-events-none" />
            <div className="absolute bottom-[20%] left-[-10%] w-40 h-40 bg-[var(--accent-pink)]/10 blur-3xl rounded-full pointer-events-none" />

            {/* Header */}
            <div className="relative p-6 md:p-10 flex justify-between items-center bg-white/40 backdrop-blur-md border-b border-white/60">
              <h2 className="font-display font-normal text-4xl md:text-5xl uppercase tracking-tighter leading-none text-[var(--ink)]">
                {t.nav.products}
              </h2>
              <button 
                onClick={onClose}
                className="p-2 text-[var(--ink)]/40 hover:text-[var(--ink)] transition-all"
              >
                <X size={28} />
              </button>
            </div>

            {/* Items List */}
            <div className="relative flex-1 overflow-y-auto p-6 md:p-10 flex flex-col gap-8">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center gap-6">
                  <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-inner">
                    <X size={32} className="text-zinc-200" />
                  </div>
                  <p className="text-zinc-400 italic text-xl font-serif">{t.cart.empty}.</p>
                  <button 
                    onClick={onClose}
                    className="px-8 py-3 bg-[var(--accent-blue)] text-white rounded-full font-sans font-black uppercase tracking-widest text-xs hover:shadow-lg hover:shadow-[var(--accent-blue)]/20 transition-all active:scale-[0.95]"
                  >
                    {t.products.shopNow}
                  </button>
                </div>
              ) : (
                cart.map((item, index) => (
                  <motion.div 
                    key={`${item.id}-${index}`}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex gap-5 group relative"
                  >
                    <div className="w-24 h-24 md:w-28 md:h-28 rounded-2xl overflow-hidden flex-shrink-0 bg-white shadow-sm border border-white/60">
                      <img 
                        src={item.image} 
                        alt={lang === 'VN' && item.nameVN ? item.nameVN : item.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h3 
                          onClick={() => {
                            onProductClick(item);
                            onClose();
                          }}
                          className={`font-black text-xl md:text-2xl leading-tight uppercase tracking-tight cursor-pointer hover:text-[var(--accent-pink)] transition-colors ${lang === 'VN' ? 'font-funky-vn' : 'font-funky'}`}
                        >
                          {lang === 'VN' && item.nameVN ? item.nameVN : item.name}
                        </h3>
                        <p className="text-zinc-400 text-[10px] uppercase tracking-widest font-bold mt-1">{(t.categories as any)[item.category] || item.category}</p>
                      </div>
                      <div className="flex justify-between items-end">
                        <span className="font-sans font-black text-lg md:text-xl text-[var(--ink)]">{item.price}</span>
                        <button 
                          onClick={() => onRemove(index)}
                          className="text-zinc-300 hover:text-red-400 transition-colors p-2 hover:bg-red-50 rounded-full"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="relative p-8 md:p-10 bg-white/60 backdrop-blur-xl border-t border-white/80">
                <div className="flex justify-between items-center mb-8">
                  <span className="font-sans text-zinc-400 uppercase tracking-widest text-xs font-black">{t.cart.total}</span>
                  <span className="font-display text-4xl md:text-5xl tracking-tighter text-[var(--ink)]">{formattedTotal}</span>
                </div>
                <button 
                  onClick={onCheckout}
                  className="w-full bg-[var(--accent-blue)] text-white py-5 md:py-6 rounded-[24px] font-sans font-black text-xl flex items-center justify-center gap-4 hover:bg-[var(--accent-pink)] hover:shadow-2xl hover:shadow-[var(--accent-pink)]/30 active:scale-[0.98] transition-all"
                >
                  <CreditCard size={24} />
                  {t.cart.checkout}
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
