'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { Play, ArrowRight, Sparkles } from 'lucide-react';
import MagneticButton from './MagneticButton';

// Dynamically import ThreeOrb with SSR disabled to prevent server-side WebGL canvas crashes
const ThreeOrb = dynamic(() => import('./ThreeOrb'), { ssr: false });

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring' as const, stiffness: 100, damping: 15 },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-background">
      {/* Scroll Background Scanlines and Grid */}
      <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />
      <div className="absolute inset-0 scanlines opacity-5 pointer-events-none" />
      
      {/* Massive radial ambient spotlights */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyber-blue/5 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyber-purple/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full relative z-10">
        {/* Pitch / Headings Column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6"
        >
          {/* Active beta floating tag */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyber-blue/10 border border-cyber-blue/30 text-xs font-mono font-bold text-cyber-blue self-start"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Gemini Live Sockets Gateway v2.1
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white"
          >
            Production-Grade <br />
            <span className="bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink bg-clip-text text-transparent">
              Gemini Live API
            </span> <br />
            Voice Agent Platform
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-xl"
          >
            Connect WebRTC arrays or WebSocket client buffers straight into Google's Gemini. Manage active session queues, customize workflows, and achieve round-trip latency under 150ms.
          </motion.p>

          {/* Call-to-actions */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4 pt-4"
          >
            <MagneticButton>
              <a
                href="#console"
                className="px-6 py-4 rounded-xl text-sm font-bold bg-gradient-to-r from-cyber-blue to-cyber-purple text-black transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] scale-100 hover:scale-102"
              >
                Launch Live Demo
                <Play className="w-3.5 h-3.5 fill-black" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href="#features"
                className="px-6 py-4 rounded-xl text-sm font-bold bg-zinc-900 border border-white/10 hover:border-cyber-blue/30 text-zinc-300 hover:text-white transition-all flex items-center gap-1.5"
              >
                Explore Docs
                <ArrowRight className="w-4 h-4" />
              </a>
            </MagneticButton>
            
            <MagneticButton>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-xl bg-zinc-950 border border-white/5 hover:border-white/20 text-zinc-400 hover:text-white transition-colors"
                aria-label="GitHub Repository"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* 3D Orb Display Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
          className="relative flex justify-center items-center"
        >
          <div className="w-full max-w-[500px] h-[350px] sm:h-[450px] md:h-[500px]">
            <ThreeOrb />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
