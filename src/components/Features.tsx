'use client';

import { Zap, Shield, Cpu, MessageSquareDashed, ArrowRightLeft, BarChart3 } from 'lucide-react';
import GlowingCard from './GlowingCard';

interface FeatureItem {
  icon: React.ReactNode;
  title: string;
  desc: string;
  glow: string;
}

export default function Features() {
  const featuresList: FeatureItem[] = [
    {
      icon: <Zap className="w-6 h-6 text-cyber-blue" />,
      title: 'Ultra-Low Latency',
      desc: 'Optimized WebSocket audio tunnels achieve under 150ms end-to-end token response times.',
      glow: 'rgba(0, 240, 255, 0.15)',
    },
    {
      icon: <Cpu className="w-6 h-6 text-cyber-purple" />,
      title: 'Native Gemini Live Integration',
      desc: 'Tap into Google\'s multimodal models with direct speech-to-speech rendering and tool calling.',
      glow: 'rgba(168, 85, 247, 0.15)',
    },
    {
      icon: <ArrowRightLeft className="w-6 h-6 text-cyber-green" />,
      title: 'Stateful Redis Session Sockets',
      desc: 'Maintain active memory and conversation flow between user reconnects or channel drops.',
      glow: 'rgba(16, 185, 129, 0.15)',
    },
    {
      icon: <MessageSquareDashed className="w-6 h-6 text-cyber-blue" />,
      title: 'Opus & PCM Audio Optimizations',
      desc: 'Automatic downsampling and chunking codecs built straight into our client and server packages.',
      glow: 'rgba(0, 240, 255, 0.15)',
    },
    {
      icon: <Shield className="w-6 h-6 text-cyber-purple" />,
      title: 'Enterprise API Auth & Key Rotation',
      desc: 'Secure sandboxed environment handles API limits, authorization, and scopes natively.',
      glow: 'rgba(168, 85, 247, 0.15)',
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-cyber-green" />,
      title: 'Real-time Sockets Analytics',
      desc: 'Analyze transmission speeds, user audio quality metrics, and latency charts on the fly.',
      glow: 'rgba(16, 185, 129, 0.15)',
    },
  ];

  return (
    <section id="features" className="py-24 bg-background relative overflow-hidden">
      {/* Background neon dots */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-cyber-blue/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-mono uppercase tracking-wider text-cyber-blue block mb-3">Enterprise Core Features</span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Built for <span className="bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">Real-Time Voice</span> Sockets
          </h2>
          <p className="text-zinc-400 text-base md:text-lg">
            A production-ready infrastructure that abstracts WebSocket logic and connects your clients straight into Google\'s Gemini Live API.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresList.map((f, idx) => (
            <GlowingCard key={idx} glowColor={f.glow} className="flex flex-col justify-between min-h-[220px]">
              <div>
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 mb-6 group-hover:border-cyber-blue/30 transition-colors duration-500">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3 tracking-wide">{f.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </GlowingCard>
          ))}
        </div>
      </div>
    </section>
  );
}
