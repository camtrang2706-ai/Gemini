/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '../types';
import React, { useState, useEffect } from 'react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  t: any;
  lang: 'EN' | 'VN';
}

export function ProductModal({ product, onClose, onAddToCart, t, lang }: ProductModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    setCurrentImageIndex(0);
  }, [product]);

  const images = product?.images || (product?.image ? [product.image] : []);
  const hasMultipleImages = images.length > 1;

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-white/80 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl max-h-[90vh] bg-[var(--bg)] rounded-3xl overflow-hidden bubble-shadow flex flex-col md:flex-row"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 md:top-6 md:right-6 z-30 p-2 bg-white/90 backdrop-blur-sm border border-zinc-200 rounded-full hover:bg-[var(--ink)] hover:text-white transition-all shadow-sm"
            >
              <X size={20} />
            </button>

            {/* Scrollable Container for Mobile */}
            <div className="flex flex-col md:flex-row w-full overflow-y-auto md:overflow-visible">
              {/* Image Section */}
              <div className="md:w-1/2 h-64 md:h-auto bg-zinc-100 relative group overflow-hidden flex-shrink-0">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImageIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    src={images[currentImageIndex]}
                    alt={lang === 'VN' && product.nameVN ? product.nameVN : product.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>

                {hasMultipleImages && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-[var(--accent-blue)] hover:text-white transition-all opacity-0 md:group-hover:opacity-100"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-[var(--accent-pink)] hover:text-white transition-all opacity-0 md:group-hover:opacity-100"
                    >
                      <ChevronRight size={20} />
                    </button>

                    {/* Dots Indicator */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                      {images.map((_, i) => (
                        <div
                          key={i}
                          className={`w-1.5 h-1.5 rounded-full transition-all ${
                            i === currentImageIndex ? 'bg-[var(--ink)] w-3' : 'bg-[var(--ink)]/30'
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Details Section */}
              <div className="md:w-1/2 p-6 md:p-12 flex flex-col justify-between bg-[#F5F2ED]">
                <div>
                  <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-400 mb-2 md:mb-4 block font-bold">
                    {(t.categories as any)[product.category] || product.category}
                  </span>
                  <h2 className={`font-black text-3xl md:text-6xl mb-4 md:mb-6 leading-[0.9] uppercase tracking-tighter text-[var(--ink)] ${lang === 'VN' ? 'font-funky-vn' : 'font-funky'}`}>
                    {lang === 'VN' && product.nameVN ? product.nameVN : product.name}
                  </h2>
                  <p className="font-sans text-base md:text-2xl leading-tight text-[var(--ink)] mb-6 md:mb-8">
                    {lang === 'VN' && product.descriptionVN ? product.descriptionVN : product.description}
                  </p>
                  <div className="font-sans font-black text-2xl md:text-5xl text-[var(--accent-blue)]">
                    {product.price}
                  </div>
                </div>

                <div className="mt-8 md:mt-12">
                  <button
                    onClick={() => {
                      onAddToCart(product);
                      onClose();
                    }}
                    className="w-full bg-[#FF66B2] text-white py-4 md:py-6 rounded-2xl font-sans font-bold text-lg md:text-xl flex items-center justify-center gap-4 hover:bg-[var(--accent-blue)] active:bg-[var(--accent-blue)] transition-all active:scale-[0.98] shadow-lg"
                  >
                    <ShoppingCart size={20} className="md:w-6 md:h-6" />
                    {t.cart.add}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}
