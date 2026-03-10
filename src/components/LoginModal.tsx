/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Apple, Chrome } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: any;
}

export function LoginModal({ isOpen, onClose, t }: LoginModalProps) {
  const [mode, setMode] = useState<'signIn' | 'signUp'>('signIn');

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-md"
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="relative w-full max-w-md max-h-[90vh] overflow-hidden bg-[#F5F2ED] rounded-[40px] shadow-2xl border border-white/40"
          >
            {/* Decorative pastel blobs */}
            <div className="absolute top-[-10%] right-[-10%] w-40 h-40 bg-[var(--accent-pink)]/20 blur-3xl rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-40 h-40 bg-[var(--accent-blue)]/20 blur-3xl rounded-full pointer-events-none" />

            <div className="relative p-8 md:p-12">
              <div className="flex justify-between items-center mb-10">
                <h2 className="font-display text-4xl md:text-5xl text-[var(--ink)] uppercase leading-none tracking-tighter">
                  {mode === 'signIn' ? t.auth.signIn : t.auth.signUp}
                </h2>
                <button 
                  onClick={onClose}
                  className="p-2 text-[var(--ink)]/40 hover:text-[var(--ink)] transition-colors"
                >
                  <X size={28} />
                </button>
              </div>

              <div className="flex flex-col gap-4">
                {/* Social Logins */}
                <div className="grid grid-cols-2 gap-3">
                  <button className="py-4 px-4 rounded-2xl bg-white border border-zinc-100 flex items-center justify-center gap-2 font-sans font-bold text-[var(--ink)] hover:border-[var(--accent-blue)] hover:bg-[var(--accent-blue)]/5 transition-all active:scale-[0.98] shadow-sm">
                    <Chrome size={18} />
                    <span className="text-[10px] tracking-widest uppercase">{t.auth.google}</span>
                  </button>
                  <button className="py-4 px-4 rounded-2xl bg-white border border-zinc-100 flex items-center justify-center gap-2 font-sans font-bold text-[var(--ink)] hover:border-[var(--accent-pink)] hover:bg-[var(--accent-pink)]/5 transition-all active:scale-[0.98] shadow-sm">
                    <Apple size={18} />
                    <span className="text-[10px] tracking-widest uppercase">{t.auth.apple}</span>
                  </button>
                </div>

                <div className="relative my-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-zinc-200/60"></div>
                  </div>
                  <div className="relative flex justify-center text-[9px] uppercase tracking-[0.3em] font-bold">
                    <span className="bg-[#F5F2ED] px-4 text-zinc-400">{t.auth.continueWith}</span>
                  </div>
                </div>

                {/* Email Form */}
                <div className="flex flex-col gap-3">
                  <div className="relative">
                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-300" size={18} />
                    <input 
                      type="email" 
                      placeholder={t.auth.email}
                      className="w-full py-4 pl-14 pr-6 rounded-2xl bg-white border border-zinc-100 focus:border-[var(--accent-blue)] outline-none transition-all font-sans text-sm"
                    />
                  </div>
                  <input 
                    type="password" 
                    placeholder={t.auth.password}
                    className="w-full py-4 px-6 rounded-2xl bg-white border border-zinc-100 focus:border-[var(--accent-pink)] outline-none transition-all font-sans text-sm"
                  />
                  <button className="w-full py-5 bg-[var(--ink)] text-white rounded-2xl font-sans font-black uppercase tracking-[0.2em] text-xs hover:bg-[var(--accent-pink)] hover:shadow-lg hover:shadow-[var(--accent-pink)]/20 transition-all active:scale-[0.98] mt-4">
                    {mode === 'signIn' ? t.auth.signIn : t.auth.signUp}
                  </button>
                </div>

                <div className="mt-8 text-center">
                  <button 
                    onClick={() => setMode(mode === 'signIn' ? 'signUp' : 'signIn')}
                    className="font-sans font-bold text-[10px] uppercase tracking-[0.2em] text-zinc-400 hover:text-[var(--accent-blue)] transition-colors"
                  >
                    {mode === 'signIn' ? t.auth.noAccount : t.auth.hasAccount}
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
