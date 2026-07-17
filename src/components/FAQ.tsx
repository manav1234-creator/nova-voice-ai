'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Plus, Minus } from 'lucide-react';
import GlowingCard from './GlowingCard';

interface FaqItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FaqItem[] = [
    {
      question: 'How does NovaVoice achieve sub-150ms latency?',
      answer: 'NovaVoice deploys edge-optimized regional WebSocket gateways directly peered with cloud backbone servers. By converting browser microphone arrays to linear PCM chunks dynamically and bypassing typical HTTP handshake overhead, we stream raw voice frames instantly to the Gemini Live API.',
    },
    {
      question: 'Can my agent perform database lookups and API updates?',
      answer: 'Yes! The Gemini Live API supports native function and tool calling. You declare the functions schema JSON (e.g. getAccountBalance, updateCalendar) and NovaVoice handles the callback router execution dynamically, streaming data back to the voice buffer without ending the audio session.',
    },
    {
      question: 'How do you handle audio packet drops or browser disconnects?',
      answer: 'We utilize stateful Redis cache queues to manage sessions. If a client connection drops briefly due to network switching, the browser client reconnects with the session identifier. The Redis socket gateway restores conversational state, preventing agent memory wipe.',
    },
    {
      question: 'Can I connect custom voice synthesizers like ElevenLabs?',
      answer: 'Yes, NovaVoice features dynamic TTS routing. You can select Google\'s native voice options, or map custom API configurations from ElevenLabs, Play.ht, or Cartesia, complete with automated TTS caching to reduce token replication costs.',
    },
  ];

  return (
    <section id="faq" className="py-24 bg-background relative overflow-hidden">
      {/* Background highlight */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-cyber-blue/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-wider text-cyber-blue block mb-3">FAQ Knowledge</span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Frequently Asked <span className="bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">Questions</span>
          </h2>
          <p className="text-zinc-400 text-sm md:text-base">
            Technical answers to questions regarding pipeline architecture, WebSockets connection management, and agent functions.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <GlowingCard
                key={idx}
                glowColor="rgba(0, 240, 255, 0.08)"
                className="p-5 cursor-pointer border border-white/5 select-none"
              >
                <div 
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex items-center justify-between py-2"
                >
                  <h3 className="text-base md:text-lg font-bold text-white tracking-wide pr-6">
                    {faq.question}
                  </h3>
                  <div className="shrink-0 p-1 bg-white/5 border border-white/10 rounded-lg text-cyber-blue">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="text-zinc-400 text-sm leading-relaxed pt-4 border-t border-white/5 mt-2">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </GlowingCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
