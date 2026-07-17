'use client';

import { Star } from 'lucide-react';
import GlowingCard from './GlowingCard';

interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  glow: string;
}

export default function Testimonials() {
  const list: Testimonial[] = [
    {
      name: 'Dr. Sarah Chen',
      role: 'Head of AI Core Infrastructure',
      company: 'Vortex Learning Systems',
      quote: 'We spent months trying to optimize raw WebSocket packet chunking for the Gemini API. NovaVoice solved it in under ten minutes. Latency dropped from 400ms down to a crisp 114ms RTT.',
      rating: 5,
      glow: 'rgba(0, 240, 255, 0.1)',
    },
    {
      name: 'Marcus Brody',
      role: 'VP of Customer Experience',
      company: 'Apex Logistics Corp',
      quote: 'Handling thousands of concurrent customer success channels was a complete nightmare. NovaVoice\'s Redis session handoffs prevent disconnect crashes entirely. Our customers can\'t tell it is an AI agent.',
      rating: 5,
      glow: 'rgba(168, 85, 247, 0.1)',
    },
    {
      name: 'Elena Rostova',
      role: 'Lead Game Architect',
      company: 'Nova Interactive Games',
      quote: 'Adding conversational NPCs in an multiplayer environment requires massive throughput. The Webhooks tools gateway in NovaVoice is incredibly robust. Quest tracking state is retrieved seamlessly.',
      rating: 5,
      glow: 'rgba(16, 185, 129, 0.1)',
    },
  ];

  return (
    <section className="py-24 bg-[#050508] relative overflow-hidden">
      {/* Background neon dots */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyber-blue/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-mono uppercase tracking-wider text-cyber-purple block mb-3">Enterprise Feedback</span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Approved by <span className="bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">AI Tech Leads</span>
          </h2>
          <p className="text-zinc-400 text-base md:text-lg">
            Hear how developers and startup architects deploy enterprise voice agents at scale using NovaVoice.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {list.map((t, idx) => (
            <GlowingCard key={idx} glowColor={t.glow} className="flex flex-col justify-between p-8">
              <div>
                {/* Stars */}
                <div className="flex gap-1.5 mb-6">
                  {[...Array(t.rating)].map((_, sIdx) => (
                    <Star key={sIdx} className="w-4 h-4 text-cyber-blue fill-cyber-blue" />
                  ))}
                </div>
                <p className="text-zinc-300 text-sm leading-relaxed italic mb-8">
                  "{t.quote}"
                </p>
              </div>

              <div className="border-t border-white/5 pt-6">
                <h4 className="text-white text-sm font-bold">{t.name}</h4>
                <p className="text-zinc-500 text-xs font-mono mt-1">{t.role}</p>
                <p className="text-cyber-blue text-xs font-mono font-semibold mt-0.5">{t.company}</p>
              </div>
            </GlowingCard>
          ))}
        </div>
      </div>
    </section>
  );
}
