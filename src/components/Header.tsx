'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Menu, X, Cpu } from 'lucide-react';
import MagneticButton from './MagneticButton';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Architecture', href: '#architecture' },
    { name: 'Console', href: '#console' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-background/60 backdrop-blur-xl border-b border-white/5 py-4' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="relative w-8 h-8 flex items-center justify-center rounded-lg bg-gradient-to-tr from-cyber-blue to-cyber-purple p-[1px]">
              <div className="w-full h-full bg-background rounded-[7px] flex items-center justify-center">
                <Cpu className="w-4.5 h-4.5 text-cyber-blue group-hover:text-cyber-purple transition-colors duration-300" />
              </div>
              <div className="absolute inset-0 bg-cyber-blue/40 rounded-lg blur-sm group-hover:blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 -z-10" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent group-hover:to-cyber-blue transition-all duration-300 tracking-tight">
              NovaVoice<span className="text-cyber-blue">.AI</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-zinc-400 hover:text-white text-sm font-medium transition-colors relative group py-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-cyber-blue to-cyber-purple transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Action Buttons & Status Badge */}
          <div className="hidden md:flex items-center gap-6">
            {/* Status Badge */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyber-green/5 border border-cyber-green/20 text-xs font-semibold text-cyber-green">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber-green"></span>
              </span>
              Gemini Live API: Active
            </div>

            <MagneticButton>
              <a
                href="#console"
                className="px-5 py-2.5 rounded-lg text-sm font-bold bg-gradient-to-r from-cyber-blue to-cyber-purple text-black transition-transform shadow-[0_0_15px_rgba(0,240,255,0.25)] hover:shadow-[0_0_25px_rgba(0,240,255,0.45)] hover:scale-105"
              >
                Launch Console
              </a>
            </MagneticButton>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-400 hover:text-white transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[70px] left-0 w-full bg-background/95 backdrop-blur-2xl border-b border-white/5 z-40 py-6 px-6 flex flex-col gap-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-zinc-300 hover:text-white text-lg font-medium py-1 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <hr className="border-white/5" />
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 justify-center py-2 rounded-lg bg-cyber-green/5 border border-cyber-green/20 text-xs font-semibold text-cyber-green">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-green opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber-green"></span>
                </span>
                Gemini Live API: Active
              </div>
              <a
                href="#console"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3 rounded-lg text-sm font-bold bg-gradient-to-r from-cyber-blue to-cyber-purple text-black"
              >
                Launch Console
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
