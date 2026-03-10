/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, CreditCard, Truck, RefreshCw, Menu, X, ShoppingBag, LogIn, Globe } from 'lucide-react';
import React, { useState } from 'react';
import { LanguageToggle } from './LanguageToggle';

interface HeaderProps {
  activeView: 'bubbles' | 'list';
  onViewChange: (view: 'bubbles' | 'list') => void;
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  showIntro: boolean;
  lang: 'EN' | 'VN';
  setLang: (lang: 'EN' | 'VN') => void;
  onLoginClick: () => void;
  onCartClick: () => void;
  cartCount: number;
  t: any;
}

const CATEGORIES = ['All', 'Lighting', 'Soft Furnishings', 'Decor', 'Games & Fun'];
const CATEGORY_COLORS: Record<string, string> = {
  'All': 'var(--ink)',
  'Lighting': 'var(--accent-yellow)',
  'Soft Furnishings': 'var(--accent-pink)',
  'Decor': 'var(--accent-purple)',
  'Games & Fun': 'var(--accent-keylime)'
};

const FunkyText: React.FC<{ children: React.ReactNode; lang: 'EN' | 'VN' }> = ({ children, lang }) => {
  const handleClick = () => {
    const el = document.getElementById('products');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.span 
      className="relative inline group cursor-pointer"
      whileHover="hover"
      onClick={handleClick}
    >
      <motion.span 
        variants={{
          hover: { 
            color: '#6495ED', 
            textShadow: '0 0 12px rgba(100, 149, 237, 0.6)' 
          }
        }}
        initial={{ color: '#6495ED' }}
        className={`relative z-10 transition-all duration-300 ${lang === 'VN' ? 'font-funky-vn' : 'font-funky'} text-[1.05em] inline text-[#6495ED] align-baseline`}
      >
        {children}
      </motion.span>
    </motion.span>
  );
};

export function Header({ activeView, onViewChange, activeCategory, onCategoryChange, showIntro, lang, setLang, onLoginClick, onCartClick, cartCount, t }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const renderSubtitle = (text: string) => {
    // Group the words into a single phrase for collective interaction
    const targetPhrases = [
      'funky home accessories', 
      'phụ kiện trang trí nhà cửa độc đáo',
      'decor xinh, funky và có gu'
    ];
    
    const regex = new RegExp(`(${targetPhrases.join('|')})`, 'g');
    
    if (!regex.test(text)) return text;
    
    const parts = text.split(regex);
    return parts.map((part, i) => {
      if (targetPhrases.includes(part)) {
        return <FunkyText key={i} lang={lang}>{part}</FunkyText>;
      }
      return part;
    });
  };

  return (
    <header className="flex flex-col items-center text-center pt-8 pb-8">
      {/* Top Menu */}
      <motion.nav 
        initial={{ opacity: 0 }}
        animate={!showIntro ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="w-full max-w-7xl mx-auto px-4 flex justify-between items-center mb-16 relative z-50"
      >
        <div className="font-sans font-black text-2xl tracking-tighter text-[var(--ink)] md:w-1/4 text-left">
          homini
        </div>

        {/* Desktop Navigation - Centered */}
        <div className="hidden md:flex flex-1 justify-center gap-12 items-center font-sans font-bold text-sm uppercase tracking-widest text-[var(--ink)]">
          <a href="#products" className="hover:text-[var(--accent-pink)] transition-colors">{t.nav.products}</a>
          <a href="#services" className="hover:text-[var(--accent-blue)] transition-colors">{t.nav.services}</a>
          <a href="#contacts" className="hover:text-[var(--accent-purple)] transition-colors">{t.nav.contacts}</a>
          <button 
            onClick={onLoginClick}
            className="px-6 py-2 rounded-full border-2 border-[#6495ED] hover:bg-[#6495ED] hover:text-white transition-all active:scale-95"
          >
            {t.nav.login}
          </button>
        </div>

        {/* Right side (Language Toggle + Mobile controls) */}
        <div className="flex items-center justify-end gap-4 md:w-1/4">
          <div className="hidden md:block">
            <LanguageToggle lang={lang} setLang={setLang} />
          </div>
          
          {/* Mobile Navigation Controls */}
          <div className="flex md:hidden items-center gap-4">
            {/* Cart Button - Sits between menu button and the top of the text homini */}
            <button 
              onClick={onCartClick}
              className="relative p-2 text-[var(--ink)] hover:scale-110 transition-transform"
            >
              <ShoppingBag size={24} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-[var(--accent-pink)] text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-[var(--ink)] hover:scale-110 transition-transform"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-white shadow-2xl rounded-3xl mt-4 p-8 flex flex-col gap-6 md:hidden z-50 border-2 border-[var(--ink)]"
            >
              <a 
                href="#products" 
                onClick={() => setIsMenuOpen(false)}
                className="font-sans font-black text-2xl uppercase tracking-tighter text-[var(--ink)] border-b border-[var(--ink)]/10 pb-2"
              >
                {t.nav.products}
              </a>
              <a 
                href="#services" 
                onClick={() => setIsMenuOpen(false)}
                className="font-sans font-black text-2xl uppercase tracking-tighter text-[var(--ink)] border-b border-[var(--ink)]/10 pb-2"
              >
                {t.nav.services}
              </a>
              <a 
                href="#contacts" 
                onClick={() => setIsMenuOpen(false)}
                className="font-sans font-black text-2xl uppercase tracking-tighter text-[var(--ink)] border-b border-[var(--ink)]/10 pb-2"
              >
                {t.nav.contacts}
              </a>
              <button 
                onClick={() => {
                  onLoginClick();
                  setIsMenuOpen(false);
                }}
                className="flex items-center gap-3 font-sans font-black text-2xl uppercase tracking-tighter text-[#6495ED] border-b border-[var(--ink)]/10 pb-2"
              >
                <LogIn size={24} />
                {t.nav.login}
              </button>
              
              <div className="pt-4 flex flex-col gap-4">
                <div className="flex items-center gap-2 text-[var(--ink)] opacity-50 uppercase font-bold text-xs tracking-widest">
                  <Globe size={14} />
                  <span>Language / Ngôn ngữ</span>
                </div>
                <div className="flex justify-center">
                  <LanguageToggle lang={lang} setLang={setLang} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <div className="max-w-5xl mx-auto px-4 flex flex-col items-center gap-12 mb-16">
        <motion.h1 
          initial={{ 
            opacity: 0, 
            y: "35vh", 
            scale: 0.8,
            filter: 'blur(20px)'
          }}
          animate={{ 
            opacity: 1, 
            y: showIntro ? "35vh" : 0,
            scale: showIntro ? 1.2 : 1,
            filter: showIntro ? 'blur(0px)' : 'blur(0px)'
          }}
          transition={{ 
            duration: 2,
            ease: [0.22, 1, 0.36, 1]
          }}
          className="font-sans font-black text-5xl md:text-9xl tracking-tighter leading-[0.8] text-[var(--ink)]"
        >
          homini
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={!showIntro ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="max-w-3xl"
        >
          <h2 className="font-sans text-lg md:text-3xl font-normal leading-[1.6] text-[var(--ink)]">
            {renderSubtitle(t.hero.subtitle)}
          </h2>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={!showIntro ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1.5, delay: 0.8 }}
        className="w-full py-8 overflow-hidden"
      >
        <div className="flex whitespace-nowrap">
          <motion.div 
            animate={{ x: [0, -2400] }}
            transition={{ 
              duration: 40, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="flex gap-0.5 md:gap-6 items-center px-12"
          >
            {[...Array(8)].map((_, i) => (
              <div key={i} className="flex gap-0.5 md:gap-6 items-center">
                {/* Affordable Design */}
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  animate={{ 
                    y: [0, -10, 0],
                    filter: "drop-shadow(0 0 20px rgba(255,255,255,0.9))"
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative w-[330px] md:w-[506px] h-[176px] md:h-[253px] flex items-center justify-center cursor-pointer group"
                >
                  
                  <svg 
                    viewBox="0 0 24 24" 
                    className="absolute inset-0 w-full h-full drop-shadow-sm"
                    fill="white"
                    stroke="none"
                  >
                    <path d="M17.5,19c3.037,0,5.5-2.463,5.5-5.5c0-2.97-2.354-5.391-5.291-5.491C16.892,5.017,14.212,3,11,3 C8.21,3,5.831,4.537,4.605,6.811C2.507,7.461,1,9.392,1,11.667c0,2.945,2.389,5.333,5.333,5.333" />
                  </svg>
                  <div className="relative z-10 flex flex-col items-center justify-center w-full h-full px-8 pt-8 pb-4">
                    <div className="absolute top-2 md:top-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[var(--accent-yellow)] flex items-center justify-center shadow-md z-20">
                      <Sparkles size={24} />
                    </div>
                    <span className="font-sans font-black text-xs md:text-lg uppercase tracking-tighter text-[var(--ink)] leading-tight flex flex-col items-center text-center md:flex-row md:gap-1.5">
                      {lang === 'VN' ? (
                        <>
                          <span className="md:hidden">{t.features.affordable.title.split(' ').slice(0, 2).join(' ')}</span>
                          <span className="md:hidden">{t.features.affordable.title.split(' ').slice(2).join(' ')}</span>
                          <div className="hidden md:flex md:gap-1.5">
                            {t.features.affordable.title.split(' ').map((word: string, i: number) => (
                              <span key={i}>{word}</span>
                            ))}
                          </div>
                        </>
                      ) : (
                        t.features.affordable.title.split(' ').map((word: string, i: number) => (
                          <span key={i}>{word}</span>
                        ))
                      )}
                    </span>
                  </div>
                </motion.div>

                {/* Easy Payments */}
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  animate={{ 
                    y: [0, -15, 0],
                    filter: "drop-shadow(0 0 20px rgba(255,255,255,0.9))"
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="relative w-[330px] md:w-[506px] h-[176px] md:h-[253px] flex items-center justify-center cursor-pointer group"
                >

                  <svg 
                    viewBox="0 0 24 24" 
                    className="absolute inset-0 w-full h-full drop-shadow-sm"
                    fill="white"
                    stroke="none"
                  >
                    <path d="M17.5,19c3.037,0,5.5-2.463,5.5-5.5c0-2.97-2.354-5.391-5.291-5.491C16.892,5.017,14.212,3,11,3 C8.21,3,5.831,4.537,4.605,6.811C2.507,7.461,1,9.392,1,11.667c0,2.945,2.389,5.333,5.333,5.333" />
                  </svg>
                  <div className="relative z-10 flex flex-col items-center justify-center w-full h-full px-8 pt-8 pb-4">
                    <div className="absolute top-2 md:top-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[var(--accent-pink)] flex items-center justify-center shadow-md z-20">
                      <CreditCard size={24} />
                    </div>
                    <span className="font-sans font-black text-xs md:text-lg uppercase tracking-tighter text-[var(--ink)] leading-tight flex flex-col items-center text-center md:flex-row md:gap-1.5">
                      {lang === 'VN' ? (
                        <>
                          <span className="md:hidden">{t.features.payments.title.split(' ').slice(0, 2).join(' ')}</span>
                          <span className="md:hidden">{t.features.payments.title.split(' ').slice(2).join(' ')}</span>
                          <div className="hidden md:flex md:gap-1.5">
                            {t.features.payments.title.split(' ').map((word: string, i: number) => (
                              <span key={i}>{word}</span>
                            ))}
                          </div>
                        </>
                      ) : (
                        t.features.payments.title.split(' ').map((word: string, i: number) => (
                          <span key={i}>{word}</span>
                        ))
                      )}
                    </span>
                  </div>
                </motion.div>

                {/* Same-day Delivery */}
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  animate={{ 
                    y: [0, -12, 0],
                    filter: "drop-shadow(0 0 20px rgba(255,255,255,0.9))"
                  }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="relative w-[330px] md:w-[506px] h-[176px] md:h-[253px] flex items-center justify-center cursor-pointer group"
                >

                  <svg 
                    viewBox="0 0 24 24" 
                    className="absolute inset-0 w-full h-full drop-shadow-sm"
                    fill="white"
                    stroke="none"
                  >
                    <path d="M17.5,19c3.037,0,5.5-2.463,5.5-5.5c0-2.97-2.354-5.391-5.291-5.491C16.892,5.017,14.212,3,11,3 C8.21,3,5.831,4.537,4.605,6.811C2.507,7.461,1,9.392,1,11.667c0,2.945,2.389,5.333,5.333,5.333" />
                  </svg>
                  <div className="relative z-10 flex flex-col items-center justify-center w-full h-full px-8 pt-8 pb-4">
                    <div className="absolute top-2 md:top-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[var(--accent-blue)] flex items-center justify-center shadow-md z-20">
                      <Truck size={24} />
                    </div>
                    <span className="font-sans font-black text-xs md:text-lg uppercase tracking-tighter text-[var(--ink)] leading-tight flex flex-col items-center text-center md:flex-row md:gap-1.5">
                      {lang === 'VN' ? (
                        <>
                          <span className="md:hidden">{t.features.delivery.title.split(' ').slice(0, 2).join(' ')}</span>
                          <span className="md:hidden">{t.features.delivery.title.split(' ').slice(2).join(' ')}</span>
                          <div className="hidden md:flex md:gap-1.5">
                            {t.features.delivery.title.split(' ').map((word: string, i: number) => (
                              <span key={i}>{word}</span>
                            ))}
                          </div>
                        </>
                      ) : (
                        t.features.delivery.title.split(' ').map((word: string, i: number) => (
                          <span key={i}>{word}</span>
                        ))
                      )}
                    </span>
                  </div>
                </motion.div>

                {/* Buy-back Option */}
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  animate={{ 
                    y: [0, -8, 0],
                    filter: "drop-shadow(0 0 20px rgba(255,255,255,0.9))"
                  }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                  className="relative w-[330px] md:w-[506px] h-[176px] md:h-[253px] flex items-center justify-center cursor-pointer group"
                >

                  <svg 
                    viewBox="0 0 24 24" 
                    className="absolute inset-0 w-full h-full drop-shadow-sm"
                    fill="white"
                    stroke="none"
                  >
                    <path d="M17.5,19c3.037,0,5.5-2.463,5.5-5.5c0-2.97-2.354-5.391-5.291-5.491C16.892,5.017,14.212,3,11,3 C8.21,3,5.831,4.537,4.605,6.811C2.507,7.461,1,9.392,1,11.667c0,2.945,2.389,5.333,5.333,5.333" />
                  </svg>
                  <div className="relative z-10 flex flex-col items-center justify-center w-full h-full px-8 pt-8 pb-4">
                    <div className="absolute top-2 md:top-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[var(--accent-keylime)] flex items-center justify-center shadow-md z-20">
                      <RefreshCw size={24} />
                    </div>
                    <span className="font-sans font-black text-xs md:text-lg uppercase tracking-tighter text-[var(--ink)] leading-tight flex flex-col items-center text-center md:flex-row md:gap-1.5">
                      {lang === 'VN' ? (
                        <>
                          <span className="md:hidden">{t.features.buyback.title.split(' ').slice(0, 2).join(' ')}</span>
                          <span className="md:hidden">{t.features.buyback.title.split(' ').slice(2).join(' ')}</span>
                          <div className="hidden md:flex md:gap-1.5">
                            {t.features.buyback.title.split(' ').map((word: string, i: number) => (
                              <span key={i}>{word}</span>
                            ))}
                          </div>
                        </>
                      ) : (
                        t.features.buyback.title.split(' ').map((word: string, i: number) => (
                          <span key={i}>{word}</span>
                        ))
                      )}
                    </span>
                  </div>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
      
      {/* Categories removed from here to be moved after the products title */}
    </header>
  );
}
