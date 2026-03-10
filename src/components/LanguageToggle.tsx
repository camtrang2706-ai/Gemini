/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { useState } from 'react';

interface LanguageToggleProps {
  lang: 'EN' | 'VN';
  setLang: (lang: 'EN' | 'VN') => void;
}

export function LanguageToggle({ lang, setLang }: LanguageToggleProps) {
  return (
    <div className="flex items-center gap-4">
      <button
        onClick={() => setLang(lang === 'EN' ? 'VN' : 'EN')}
        className="relative group flex items-center"
      >
        {/* EN Label */}
        <span className={`font-sans font-black text-xs md:text-sm transition-all duration-300 mr-3 ${lang === 'EN' ? 'text-[var(--ink)] scale-110' : 'text-[var(--ink)]/20'}`}>
          EN
        </span>

        {/* Toggle Track */}
        <div className="relative w-16 h-8 bg-[#f0f0f0] rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)] flex items-center p-1">
          <motion.div
            animate={{ x: lang === 'EN' ? 0 : 32 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="w-6 h-6 rounded-full bg-white shadow-[0_2px_5px_rgba(0,0,0,0.2)] overflow-hidden flex items-center justify-center"
          >
            <img 
              src={lang === 'EN' ? "https://flagcdn.com/w80/gb.png" : "https://flagcdn.com/w80/vn.png"} 
              alt={lang}
              className="w-full h-full object-cover scale-125"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>

        {/* VN Label */}
        <span className={`font-sans font-black text-xs md:text-sm transition-all duration-300 ml-3 ${lang === 'VN' ? 'text-[var(--ink)] scale-110' : 'text-[var(--ink)]/20'}`}>
          VN
        </span>
      </button>
    </div>
  );
}
