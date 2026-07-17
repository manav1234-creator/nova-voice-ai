'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Headphones, GraduationCap, Gamepad2, HeartHandshake, CheckCircle2 } from 'lucide-react';
import GlowingCard from './GlowingCard';

interface UseCaseData {
  id: string;
  icon: React.ReactNode;
  label: string;
  title: string;
  desc: string;
  metrics: string[];
  snippet: string;
}

export default function UseCases() {
  const [activeTab, setActiveTab] = useState<string>('support');

  const useCases: Record<string, UseCaseData> = {
    support: {
      id: 'support',
      icon: <Headphones className="w-5 h-5" />,
      label: 'Customer Support',
      title: 'Empathetic Customer Success Agents',
      desc: 'Deploy voice agents that listen, understand sentiment, query databases dynamically via tool calls, and resolve client tickets with natural vocal cadence.',
      metrics: ['Average Latency: 120ms', 'Sentiment Accuracy: 98.4%', 'WebSocket Max Streams: 10,000+'],
      snippet: `// Client websocket event payload
const response = await fetch('/api/agents/support', {
  method: 'POST',
  body: JSON.stringify({
    prompt: "Acknowledge client refund request...",
    voice: "aria-empathetic"
  })
});`,
    },
    learning: {
      id: 'learning',
      icon: <GraduationCap className="w-5 h-5" />,
      label: 'Language Learning',
      title: 'Real-Time Conversational Mentors',
      desc: 'Build immersive pronunciation feedback tools. Voice agents evaluate speaking accents, correct grammar structure in real-time, and run dynamic speaking sessions.',
      metrics: ['Pronunciation scoring: Real-time', 'Voice sample rates: 24kHz Opus', 'Session timeout: Unlimited'],
      snippet: `// Real-time phoneme evaluation stream
session.on('server.audio.transcript', (event) => {
  const phonemes = evaluateAccent(event.audioBuffer);
  renderAccentHighlight(phonemes);
});`,
    },
    gaming: {
      id: 'gaming',
      icon: <Gamepad2 className="w-5 h-5" />,
      label: 'NPC / Gaming',
      title: 'Immersive Voice-Activated NPCs',
      desc: 'Give game characters natural, context-aware speech. NPCs react to player choices, retrieve quest states from game servers, and reply inside multiplayer lobbies.',
      metrics: ['Tick Rate: 60 fps packet evaluation', 'Dynamic Memory: Redis Cache', 'Multi-user proximity stream: Enabled'],
      snippet: `// Quest lookup via tool-calling API
const questTool = {
  name: "getQuestDetails",
  description: "Queries current local quest progression",
  parameters: { type: "object", properties: { questId: "string" } }
};`,
    },
    accessibility: {
      id: 'accessibility',
      icon: <HeartHandshake className="w-5 h-5" />,
      label: 'Accessibility Agents',
      title: 'Multimodal Companions',
      desc: 'Provide audio-guided companions for visually impaired users, web navigational commands, or real-time transcription assistance over high-fidelity WebSockets.',
      metrics: ['Screen-reader lag: Under 50ms', 'Direct WebRTC interface: Enabled', 'Vocal speed adjustment: 0.5x - 2.0x'],
      snippet: `// Listen to screen reader navigation triggers
navigation.on('page-section-focus', (section) => {
  geminiLive.streamAudio(\`Reading section: \${section.text}\`);
});`,
    },
  };

  return (
    <section id="use-cases" className="py-24 bg-[#050508] relative overflow-hidden">
      {/* Glow highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-cyber-blue/3 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-wider text-cyber-purple block mb-3">Target Industry Use Cases</span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Transforming <span className="bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">Voice Experiences</span>
          </h2>
          <p className="text-zinc-400 text-base md:text-lg">
            Deploy voice AI platforms across any workspace requiring sub-150ms voice latency, tools interaction, and custom vocal styles.
          </p>
        </div>

        {/* Dynamic Tab Switcher */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 p-1.5 bg-[#0a0a0d] border border-white/5 rounded-2xl max-w-4xl mx-auto">
          {Object.values(useCases).map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-colors duration-300 cursor-pointer ${
                  isActive ? 'text-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-gradient-to-r from-cyber-blue to-cyber-purple rounded-xl"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab.icon}</span>
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Display */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="flex"
            >
              <GlowingCard glowColor="rgba(0, 240, 255, 0.12)" className="w-full flex flex-col justify-between p-8">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    {useCases[activeTab].title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-8">
                    {useCases[activeTab].desc}
                  </p>
                  
                  <div className="flex flex-col gap-3">
                    {useCases[activeTab].metrics.map((m, i) => (
                      <div key={i} className="flex items-center gap-2 text-zinc-300 text-sm font-mono">
                        <CheckCircle2 className="w-4 h-4 text-cyber-green shrink-0" />
                        <span>{m}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </GlowingCard>
            </motion.div>
          </AnimatePresence>

          {/* Code Spec Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeTab}-code`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="flex"
            >
              <div className="w-full bg-[#07070a] border border-white/5 rounded-2xl p-6 flex flex-col justify-between font-mono text-xs overflow-x-auto select-all">
                <div>
                  <div className="flex items-center gap-1.5 border-b border-white/5 pb-3 mb-4 select-none">
                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                    <span className="text-[10px] text-zinc-500 ml-4">schema_payload.js</span>
                  </div>
                  <pre className="text-cyber-blue font-mono leading-relaxed whitespace-pre">
                    {useCases[activeTab].snippet}
                  </pre>
                </div>
                <div className="text-[10px] text-zinc-600 mt-6 select-none font-mono">
                  * SDK integration models are available for Node, Python, and Dart.
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
