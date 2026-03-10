/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export function BackgroundGrid() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Base Dotted Grid */}
      <div className="absolute inset-0 dotted-grid opacity-50" />
      
      {/* Atmospheric Gradients */}
      <div className="absolute inset-0 opacity-60">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[var(--accent-blue)]/30 via-[var(--accent-blue)]/10 to-transparent" />
      </div>

      {/* Large Floating Shapes - Immersive/Cinematic vibe */}
      <motion.div 
        animate={{ 
          x: [0, 50, 0],
          y: [0, 30, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-[var(--accent-blue)] opacity-20 rounded-full blur-[120px]"
      />
      <motion.div 
        animate={{ 
          x: [0, -40, 0],
          y: [0, 60, 0],
          scale: [1, 1.05, 1]
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-20%] right-[-10%] w-[70vw] h-[70vw] bg-[var(--accent-blue)] opacity-15 rounded-full blur-[150px]"
      />
      
      {/* Sun Graphic */}
      <motion.div
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[10%] right-[15%] w-48 h-48 bg-[var(--accent-yellow)] opacity-20 rounded-full blur-3xl"
      />

      {/* Background Clouds */}
      <motion.div
        animate={{ x: [-100, 100, -100] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute top-[20%] left-[10%] w-64 h-32 bg-white opacity-20 rounded-full blur-2xl"
      />
      <motion.div
        animate={{ x: [100, -100, 100] }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="absolute top-[40%] right-[20%] w-80 h-40 bg-white opacity-15 rounded-full blur-3xl"
      />
      
      {/* Prominent Wave Divider Pattern (SVG) */}
      <div className="absolute bottom-0 left-0 w-full h-[40vh] opacity-20">
        <svg viewBox="0 0 1440 320" className="w-full h-full preserve-3d" preserveAspectRatio="none">
          <path 
            fill="var(--accent-pink)" 
            d="M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,144C672,139,768,181,864,181.3C960,181,1056,139,1152,122.7C1248,107,1344,117,1392,122.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </div>

      {/* Secondary Wave */}
      <div className="absolute bottom-0 left-0 w-full h-[25vh] opacity-15">
        <svg viewBox="0 0 1440 320" className="w-full h-full preserve-3d" preserveAspectRatio="none">
          <path 
            fill="var(--accent-blue)" 
            d="M0,224L60,213.3C120,203,240,181,360,181.3C480,181,600,203,720,213.3C840,224,960,224,1080,202.7C1200,181,1320,139,1380,117.3L1440,96L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
          ></path>
        </svg>
      </div>
    </div>
  );
}
