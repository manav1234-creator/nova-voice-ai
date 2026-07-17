'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, HelpCircle } from 'lucide-react';
import GlowingCard from './GlowingCard';
import MagneticButton from './MagneticButton';

interface PriceTier {
  name: string;
  priceMonthly: number;
  priceYearly: number;
  desc: string;
  features: string[];
  cta: string;
  popular: boolean;
  glow: string;
}

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const tiers: PriceTier[] = [
    {
      name: 'Developer',
      priceMonthly: 0,
      priceYearly: 0,
      desc: 'Perfect for building prototypes and testing WebSocket connections.',
      features: [
        '1,000 live session minutes/mo',
        'Standard latency relay (US-East)',
        'Access to Gemini 2.0 Flash',
        'Community Discord support',
      ],
      cta: 'Get Started Free',
      popular: false,
      glow: 'rgba(0, 240, 255, 0.05)',
    },
    {
      name: 'Growth',
      priceMonthly: 79,
      priceYearly: 59,
      desc: 'Designed for production apps requiring dedicated endpoints.',
      features: [
        '25,000 live session minutes/mo',
        'Dedicated edge socket relay node',
        'Prioritized low-latency pipeline (<110ms)',
        'Custom vocabulary injection',
        'API logs & metadata metrics panel',
      ],
      cta: 'Upgrade to Growth',
      popular: true,
      glow: 'rgba(168, 85, 247, 0.15)',
    },
    {
      name: 'Enterprise',
      priceMonthly: 499,
      priceYearly: 399,
      desc: 'For high-scale apps with dedicated SLAs and custom models.',
      features: [
        'Unlimited live session minutes',
        'Multi-region failover nodes',
        'Dedicated server instance (zero-cold start)',
        'Custom brand voice training options',
        '24/7 Enterprise phone & chat SLA',
      ],
      cta: 'Contact Sales',
      popular: false,
      glow: 'rgba(16, 185, 129, 0.05)',
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-background relative overflow-hidden">
      {/* Background neon light glow */}
      <div className="absolute top-1/2 left-0 w-[450px] h-[450px] bg-cyber-blue/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-cyber-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-wider text-cyber-blue block mb-3">Transparent Sockets Pricing</span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Predictable <span className="bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">Developer Tiers</span>
          </h2>
          <p className="text-zinc-400 text-base md:text-lg">
            No hidden fees. Scale your live voice session metrics naturally as your agent count grows.
          </p>

          {/* Toggle Billing Cycle */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className={`text-sm font-semibold transition-colors ${billingCycle === 'monthly' ? 'text-white' : 'text-zinc-500'}`}>
              Monthly Billing
            </span>
            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
              className="w-14 h-8 bg-zinc-950 border border-white/10 rounded-full p-1 relative flex items-center cursor-pointer transition-colors duration-300 hover:border-cyber-blue/40"
            >
              <motion.div
                className="w-5.5 h-5.5 bg-gradient-to-r from-cyber-blue to-cyber-purple rounded-full"
                animate={{ x: billingCycle === 'monthly' ? 0 : 24 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </button>
            <span className={`text-sm font-semibold transition-colors ${billingCycle === 'yearly' ? 'text-cyber-green' : 'text-zinc-500'}`}>
              Annual Billing <span className="text-xs font-mono bg-cyber-green/10 text-cyber-green px-1.5 py-0.5 rounded border border-cyber-green/20 ml-1">Save 20%</span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {tiers.map((tier, idx) => {
            const price = billingCycle === 'monthly' ? tier.priceMonthly : tier.priceYearly;
            return (
              <GlowingCard
                key={idx}
                glowColor={tier.glow}
                className={`flex flex-col justify-between p-8 min-h-[500px] border-2 relative ${
                  tier.popular ? 'border-cyber-purple/40 bg-zinc-900/10' : 'border-white/5'
                }`}
              >
                {tier.popular && (
                  <span className="absolute top-4 right-4 bg-cyber-purple/20 border border-cyber-purple/40 text-cyber-purple text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full select-none animate-pulse">
                    MOST POPULAR
                  </span>
                )}
                
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{tier.name}</h3>
                  <p className="text-zinc-500 text-xs leading-relaxed mb-6 min-h-[36px]">{tier.desc}</p>
                  
                  {/* Price */}
                  <div className="flex items-baseline gap-1 mb-8 border-b border-white/5 pb-6">
                    <span className="text-5xl font-extrabold text-white tracking-tight">
                      ${price}
                    </span>
                    <span className="text-sm font-semibold text-zinc-500">
                      /mo
                    </span>
                  </div>

                  {/* Feature Checklist */}
                  <ul className="flex flex-col gap-4 mb-8">
                    {tier.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-zinc-300 text-sm">
                        <Check className="w-4 h-4 text-cyber-green shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4">
                  <MagneticButton className="w-full">
                    <button
                      className={`w-full py-3.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                        tier.popular
                          ? 'bg-gradient-to-r from-cyber-blue to-cyber-purple text-black font-extrabold shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]'
                          : 'bg-zinc-800 hover:bg-zinc-900 border border-white/10 text-white'
                      }`}
                    >
                      {tier.cta}
                    </button>
                  </MagneticButton>
                </div>
              </GlowingCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
