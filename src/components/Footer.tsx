/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Mail, Instagram, Facebook, Music2 } from 'lucide-react';

interface FooterProps {
  t: any;
  lang: 'EN' | 'VN';
}

export function Footer({ t, lang }: FooterProps) {
  const textWithoutDot = t.footer.touch.endsWith('.') ? t.footer.touch.slice(0, -1) : t.footer.touch;
  const words = textWithoutDot.split(' ');
  
  // Split into 3 lines for the specific translations
  const lines = lang === 'EN' ? ['Get', 'in', 'touch'] : ['Liên hệ', 'với', 'tụi mình'];
  const mobileLines = lines;

  const BouncingDot = () => (
    <motion.span
      animate={{ y: [0, -20, 0] }}
      transition={{ 
        duration: 0.8, 
        repeat: Infinity, 
        ease: "easeInOut"
      }}
      className="text-[var(--accent-pink)] inline-block ml-1"
    >
      .
    </motion.span>
  );

  return (
    <footer id="contacts" className="w-full bg-[#F9D991] pt-16 md:pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-4 w-full flex flex-col gap-12 md:gap-16">
        {/* Desktop Footer Content */}
        <div className="hidden md:flex flex-row justify-between items-start gap-16">
          <div className="md:w-1/2">
            <h2 className={`font-sans font-black text-7xl md:text-9xl ${lang === 'VN' ? 'leading-[1.1] tracking-tight' : 'leading-[0.8] tracking-tighter'} uppercase text-[var(--ink)]`}>
              {lines.map((line, i) => (
                <span key={i}>
                  {line}
                  {i === lines.length - 1 ? <BouncingDot /> : <br />}
                </span>
              ))}
            </h2>
          </div>

          <div className="md:w-1/2 grid grid-cols-2 gap-12">
            <div className="flex flex-col gap-8">
              <div>
                <p className="font-sans font-bold text-xs uppercase tracking-widest text-[var(--ink)] opacity-40 mb-4">{t.footer.studio}</p>
                <p className="font-sans font-bold text-lg text-[var(--ink)] leading-tight italic">
                  Coming soon
                </p>
              </div>
              <div>
                <p className="font-sans font-bold text-xs uppercase tracking-widest text-[var(--ink)] opacity-40 mb-4">{t.footer.email}</p>
                <p className="font-sans font-bold text-lg text-[var(--ink)]">hello@homini.vn</p>
              </div>
            </div>

            <div className="flex flex-col gap-8">
              <div>
                <p className="font-sans font-bold text-xs uppercase tracking-widest text-[var(--ink)] opacity-40 mb-4">{t.footer.socials}</p>
                <div className="flex flex-col gap-2 font-sans font-bold text-lg text-[var(--ink)]">
                  <a href="#" className="hover:opacity-50 transition-opacity">Instagram</a>
                  <a href="#" className="hover:opacity-50 transition-opacity">Facebook</a>
                  <a href="#" className="hover:opacity-50 transition-opacity">TikTok</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Footer Content - Simplified Icons */}
        <div className="flex md:hidden flex-col items-center gap-6">
          <h2 className={`font-sans font-black text-4xl ${lang === 'VN' ? 'leading-[1.1] tracking-tight' : 'leading-[0.8] tracking-tighter'} uppercase text-[var(--ink)] text-center`}>
            {mobileLines.map((line, i) => (
              <span key={i}>
                {line}
                {i === mobileLines.length - 1 ? <BouncingDot /> : <br />}
              </span>
            ))}
          </h2>
          <div className="flex items-center gap-6">
            <a href="mailto:hello@homini.vn" className="w-12 h-12 rounded-full border-2 border-[var(--ink)] flex items-center justify-center hover:bg-[var(--ink)] hover:text-[#F9D991] transition-all">
              <Mail size={20} />
            </a>
            <a href="#" className="w-12 h-12 rounded-full border-2 border-[var(--ink)] flex items-center justify-center hover:bg-[var(--ink)] hover:text-[#F9D991] transition-all">
              <Instagram size={20} />
            </a>
            <a href="#" className="w-12 h-12 rounded-full border-2 border-[var(--ink)] flex items-center justify-center hover:bg-[var(--ink)] hover:text-[#F9D991] transition-all">
              <Facebook size={20} />
            </a>
            <a href="#" className="w-12 h-12 rounded-full border-2 border-[var(--ink)] flex items-center justify-center hover:bg-[var(--ink)] hover:text-[#F9D991] transition-all">
              <Music2 size={20} />
            </a>
          </div>
        </div>
        
        <div className="border-t-2 border-[var(--ink)]/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] uppercase tracking-[0.2em] font-sans font-bold text-[var(--ink)] opacity-40">
          <div className="flex items-center gap-4">
            <img 
              src="https://storage.googleapis.com/birdseye-free-public/2026/03/06/02/05/17/homini-icon.png" 
              alt="homini Icon" 
              className="h-4 w-auto grayscale opacity-50"
              referrerPolicy="no-referrer"
            />
            <p>{t.footer.rights}</p>
          </div>
          <div className="flex gap-8">
            <a href="#">{t.footer.privacy}</a>
            <a href="#">{t.footer.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
