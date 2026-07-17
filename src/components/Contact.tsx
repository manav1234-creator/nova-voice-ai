'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, Mail, Briefcase, User } from 'lucide-react';
import GlowingCard from './GlowingCard';
import MagneticButton from './MagneticButton';

export default function Contact() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#050508] relative overflow-hidden">
      {/* Background neon dots */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-cyber-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <GlowingCard glowColor="rgba(168, 85, 247, 0.12)" className="p-8 md:p-12 border border-white/5">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-mono uppercase tracking-wider text-cyber-purple block mb-3">API Early Access</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 text-white">
              Ready to Build in <span className="bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">Real-Time</span>?
            </h2>
            <p className="text-zinc-400 text-sm">
              Request developer early access tokens or schedule a custom integration session with our socket architects.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-6 max-w-xl mx-auto"
              >
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Full Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alan Turing"
                      className="w-full bg-[#121217] border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-cyber-purple transition-all duration-300 focus:shadow-[0_0_15px_rgba(168,85,247,0.15)] font-medium"
                    />
                    <User className="absolute left-4 top-4.5 w-4 h-4 text-zinc-500" />
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Email Address</label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alan@turing.org"
                      className="w-full bg-[#121217] border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-cyber-purple transition-all duration-300 focus:shadow-[0_0_15px_rgba(168,85,247,0.15)] font-medium"
                    />
                    <Mail className="absolute left-4 top-4.5 w-4 h-4 text-zinc-500" />
                  </div>
                </div>

                {/* Company */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Company / Org</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Bletchley Park Inc."
                      className="w-full bg-[#121217] border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-cyber-purple transition-all duration-300 focus:shadow-[0_0_15px_rgba(168,85,247,0.15)] font-medium"
                    />
                    <Briefcase className="absolute left-4 top-4.5 w-4 h-4 text-zinc-500" />
                  </div>
                </div>

                <div className="pt-4 flex justify-center">
                  <MagneticButton className="w-full sm:w-auto">
                    <button
                      type="submit"
                      className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-bold bg-gradient-to-r from-cyber-blue to-cyber-purple text-black flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(168,85,247,0.2)] hover:shadow-[0_0_25px_rgba(168,85,247,0.4)]"
                    >
                      <Send className="w-4 h-4 fill-black" />
                      Request Access Token
                    </button>
                  </MagneticButton>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                className="flex flex-col items-center text-center py-10"
              >
                <div className="w-16 h-16 bg-cyber-green/10 border border-cyber-green/30 text-cyber-green rounded-full flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Request Submitted!</h3>
                <p className="text-zinc-400 text-sm max-w-sm">
                  Thank you, {name}. Our gateway engineers will review your request and send early access credentials to <span className="text-cyber-blue font-mono font-medium">{email}</span> within 24 hours.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </GlowingCard>
      </div>
    </section>
  );
}
