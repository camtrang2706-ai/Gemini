/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

interface ProductGridProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  lang: 'EN' | 'VN';
  t: any;
}

export function ProductGrid({ products, onProductClick, onAddToCart, lang, t }: ProductGridProps) {
  const accentColors = ['var(--accent-blue)', 'var(--accent-pink)', 'var(--accent-yellow)', 'var(--accent-keylime)', 'var(--accent-purple)'];

  return (
    <section className="w-full px-2 md:px-4 py-12 md:py-24 overflow-visible">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 md:gap-x-12 gap-y-16 md:gap-y-48 justify-items-center">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="relative group flex flex-col items-center gap-4 md:gap-6 w-full"
          >
            {/* Image Container */}
            <div className="relative">
              {/* Thought Bubble Label */}
              <motion.div
                animate={{ 
                  y: [0, -8, 0],
                  rotate: [-1, 1, -1]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: index * 0.2
                }}
                onClick={() => onProductClick(product)}
                className="absolute -top-8 md:-top-10 left-1/2 -translate-x-1/2 z-20 w-fit cursor-pointer whitespace-nowrap"
              >
                <div 
                  style={{ backgroundColor: accentColors[index % accentColors.length] }}
                  className="relative py-3 px-6 md:py-5 md:px-10 rounded-full shadow-lg flex items-center justify-center text-center"
                >
                  <span className={`font-black text-[10px] md:text-base uppercase tracking-tight text-[var(--ink)] leading-none ${lang === 'VN' ? 'font-funky-vn' : 'font-funky'}`}>
                    {lang === 'VN' && product.nameVN ? product.nameVN : product.name}
                  </span>
                  
                  {/* Thought Bubble Tail (Circles) */}
                  <div 
                    style={{ backgroundColor: accentColors[index % accentColors.length] }}
                    className="absolute -bottom-1 right-2 md:right-4 w-3 h-3 md:w-5 md:h-5 rounded-full shadow-sm" 
                  />
                  <div 
                    style={{ backgroundColor: accentColors[index % accentColors.length] }}
                    className="absolute -bottom-3 right-1 md:right-2 w-2 h-2 md:w-3 md:h-3 rounded-full shadow-sm" 
                  />
                </div>
              </motion.div>

              <div 
                onClick={() => onProductClick(product)}
                className="w-36 h-36 md:w-64 md:h-64 rounded-[24px] md:rounded-[40px] overflow-hidden bubble-shadow transition-transform duration-300 group-hover:scale-105 bg-white cursor-pointer"
              >
                <img 
                  src={product.image} 
                  alt={lang === 'VN' && product.nameVN ? product.nameVN : product.name}
                  className="w-full h-full object-cover transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col items-center gap-2 md:gap-4 w-full">
              {/* Price and Add to Cart */}
              <div className="flex flex-col items-center gap-2 md:gap-3">
                <div className="bg-white/80 backdrop-blur-sm px-3 py-0.5 md:px-4 md:py-1 rounded-full border border-[var(--ink)]/10">
                  <span className="font-sans font-black text-lg md:text-2xl text-[var(--ink)] tracking-tighter">
                    {product.price}
                  </span>
                </div>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToCart(product);
                  }}
                  className="px-4 md:px-10 py-2 md:py-3 rounded-full border-2 border-[var(--accent-blue)] bg-white text-[var(--accent-blue)] font-sans font-black text-[10px] md:text-sm uppercase tracking-widest hover:bg-[var(--accent-blue)] hover:text-white transition-all active:scale-95 shadow-sm"
                >
                  {t.cart.add}
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
