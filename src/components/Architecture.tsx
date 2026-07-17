'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Radio, ShieldAlert, Cpu, ArrowRightLeft, Database, Sparkles } from 'lucide-react';
import GlowingCard from './GlowingCard';

interface NodeDetails {
  id: string;
  name: string;
  tech: string[];
  role: string;
}

export default function Architecture() {
  const [activeNode, setActiveNode] = useState<string>('gemini');

  const nodes: Record<string, NodeDetails> = {
    client: {
      id: 'client',
      name: 'Client Browser (Web Audio API)',
      role: 'Captures, downsamples, and chunk-streams 16kHz linear PCM audio packets over safe TLS WebSockets.',
      tech: ['AudioWorklet', 'WebSocket Client', 'HTML5 MediaRecorder'],
    },
    gateway: {
      id: 'gateway',
      name: 'FastAPI Gateway Session Manager',
      role: 'Coordinates session state, token rate limits, client authorizations, and logs WebSocket channels.',
      tech: ['Python / FastAPI', 'Redis Sockets', 'Uvicorn Edge'],
    },
    gemini: {
      id: 'gemini',
      name: 'Gemini Live API (Multimodal)',
      role: 'Core AI engine. Processes bidirectional audio streams, manages context memory, and performs real-time tool calling.',
      tech: ['Gemini Live API', 'Bidi WebSockets', 'Tool Execution'],
    },
    tools: {
      id: 'tools',
      name: 'Vector Database & Enterprise APIs',
      role: 'Provides semantic knowledge retrieval (RAG) and calls backend endpoints based on agent instructions.',
      tech: ['pgvector / Pinecone', 'LangChain Tools', 'FastAPI Webhooks'],
    },
  };

  return (
    <section id="architecture" className="py-24 relative overflow-hidden bg-[#050508]">
      {/* Background grid */}
      <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />
      
      {/* Background neon radial glow */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-cyber-blue/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyber-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
            Low Latency <span className="bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">Architecture</span> System Flow
          </h2>
          <p className="text-zinc-400 text-base md:text-lg">
            Inside the real-time audio pipeline. How our WebSocket gateway bridges the browser context straight into the Gemini Live API.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          {/* Interactive SVG Diagram */}
          <div className="lg:col-span-2 relative flex justify-center bg-black/35 p-6 md:p-10 rounded-3xl border border-white/5 overflow-x-auto min-h-[350px]">
            {/* SVG Canvas drawing routes with flowing dots */}
            <svg 
              width="600" 
              height="300" 
              viewBox="0 0 600 300" 
              fill="none" 
              className="w-[600px] h-[300px] select-none shrink-0"
            >
              {/* Connection Lines (Paths) */}
              <defs>
                <linearGradient id="gradient-blue" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity="0.5" />
                </linearGradient>
                <linearGradient id="gradient-purple" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#a855f7" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#00f0ff" stopOpacity="0.2" />
                </linearGradient>
              </defs>

              {/* Path 1: Client -> Gateway */}
              <path id="client-to-gateway" d="M 120 150 L 260 150" stroke="url(#gradient-blue)" strokeWidth="3" strokeDasharray="6 6" />
              {/* Path 2: Gateway -> Gemini */}
              <path id="gateway-to-gemini" d="M 320 150 L 460 150" stroke="url(#gradient-blue)" strokeWidth="3" strokeDasharray="6 6" />
              {/* Path 3: Gemini -> Tools (Top Arc) */}
              <path id="gemini-to-tools" d="M 480 120 C 440 50, 160 50, 120 120" stroke="url(#gradient-purple)" strokeWidth="2.5" strokeDasharray="8 8" />

              {/* Flowing animated dot particles along paths */}
              <circle r="4" fill="#00f0ff">
                <animateMotion dur="2.5s" repeatCount="indefinite" path="M 120 150 L 260 150" />
              </circle>
              <circle r="4" fill="#a855f7">
                <animateMotion dur="2s" begin="0.8s" repeatCount="indefinite" path="M 320 150 L 460 150" />
              </circle>
              <circle r="3.5" fill="#d946ef">
                <animateMotion dur="4s" repeatCount="indefinite" path="M 480 120 C 440 50, 160 50, 120 120" />
              </circle>

              {/* Node Circles/Icons */}
              {/* Node 1: Client Browser */}
              <g 
                onClick={() => setActiveNode('client')}
                className="cursor-pointer group"
              >
                <circle cx="100" cy="150" r="40" fill="#07070a" stroke={activeNode === 'client' ? '#00f0ff' : 'rgba(255, 255, 255, 0.1)'} strokeWidth="2" className="transition-all duration-300" />
                <foreignObject x="80" y="130" width="40" height="40" className="pointer-events-none">
                  <div className="w-full h-full flex items-center justify-center text-zinc-400 group-hover:text-cyber-blue transition-colors">
                    <Radio className="w-6 h-6" />
                  </div>
                </foreignObject>
                <text x="100" y="210" fill={activeNode === 'client' ? '#00f0ff' : '#a1a1aa'} fontSize="11" textAnchor="middle" fontFamily="monospace" fontWeight="bold">CLIENT</text>
              </g>

              {/* Node 2: FastAPI Gateway */}
              <g 
                onClick={() => setActiveNode('gateway')}
                className="cursor-pointer group"
              >
                <circle cx="300" cy="150" r="40" fill="#07070a" stroke={activeNode === 'gateway' ? '#00f0ff' : 'rgba(255, 255, 255, 0.1)'} strokeWidth="2" className="transition-all duration-300" />
                <foreignObject x="280" y="130" width="40" height="40" className="pointer-events-none">
                  <div className="w-full h-full flex items-center justify-center text-zinc-400 group-hover:text-cyber-blue transition-colors">
                    <ArrowRightLeft className="w-6 h-6" />
                  </div>
                </foreignObject>
                <text x="300" y="210" fill={activeNode === 'gateway' ? '#00f0ff' : '#a1a1aa'} fontSize="11" textAnchor="middle" fontFamily="monospace" fontWeight="bold">FASTAPI GW</text>
              </g>

              {/* Node 3: Gemini Live API */}
              <g 
                onClick={() => setActiveNode('gemini')}
                className="cursor-pointer group"
              >
                <circle cx="500" cy="150" r="40" fill="#07070a" stroke={activeNode === 'gemini' ? '#a855f7' : 'rgba(255, 255, 255, 0.1)'} strokeWidth="2" className="transition-all duration-300" />
                <foreignObject x="480" y="130" width="40" height="40" className="pointer-events-none">
                  <div className="w-full h-full flex items-center justify-center text-zinc-400 group-hover:text-cyber-purple transition-colors">
                    <Sparkles className="w-6 h-6" />
                  </div>
                </foreignObject>
                <text x="500" y="210" fill={activeNode === 'gemini' ? '#a855f7' : '#a1a1aa'} fontSize="11" textAnchor="middle" fontFamily="monospace" fontWeight="bold">GEMINI LIVE</text>
              </g>
            </svg>
            
            <div className="absolute bottom-4 left-6 text-zinc-500 font-mono text-[10px] select-none">
              * Click nodes to view architectural specs.
            </div>
          </div>

          {/* Node Spec Tooltip display panel */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <GlowingCard 
                  glowColor={activeNode === 'gemini' ? 'rgba(168, 85, 247, 0.15)' : 'rgba(0, 240, 255, 0.15)'}
                  className="min-h-[300px] flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block mb-2">Active Node Profile</span>
                    <h3 className="text-xl font-bold text-white mb-4">
                      {nodes[activeNode].name}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                      {nodes[activeNode].role}
                    </p>
                  </div>

                  <div>
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-3">Protocol / Tech Stack</span>
                    <div className="flex flex-wrap gap-2">
                      {nodes[activeNode].tech.map((t) => (
                        <span key={t} className="text-xs font-mono bg-white/5 border border-white/10 px-2.5 py-1 rounded text-zinc-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlowingCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
