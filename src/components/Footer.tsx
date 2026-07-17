'use client';

import { Activity } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-[#050508] pt-16 pb-8 overflow-hidden">
      {/* Glow highlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-cyber-blue/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Info Col */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
              NovaVoice<span className="text-cyber-blue">.AI</span>
            </span>
          </div>
          <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
            Build ultra-low latency, emotionally aware, multi-modal voice agents with Google's Gemini Live API. Enterprise-ready right out of the box.
          </p>
        </div>

        {/* Links Col 1 */}
        <div>
          <h4 className="text-white text-sm font-semibold mb-4 tracking-wider uppercase">Platform</h4>
          <ul className="flex flex-col gap-2">
            <li><a href="#features" className="text-zinc-400 hover:text-cyber-blue text-sm transition-colors">Features</a></li>
            <li><a href="#architecture" className="text-zinc-400 hover:text-cyber-blue text-sm transition-colors">Architecture</a></li>
            <li><a href="#console" className="text-zinc-400 hover:text-cyber-blue text-sm transition-colors">Live Console</a></li>
            <li><a href="#pricing" className="text-zinc-400 hover:text-cyber-blue text-sm transition-colors">Pricing Tiers</a></li>
          </ul>
        </div>

        {/* Links Col 2 */}
        <div>
          <h4 className="text-white text-sm font-semibold mb-4 tracking-wider uppercase">Resources</h4>
          <ul className="flex flex-col gap-2">
            <li><a href="#" className="text-zinc-400 hover:text-cyber-blue text-sm transition-colors">API Reference</a></li>
            <li><a href="#" className="text-zinc-400 hover:text-cyber-blue text-sm transition-colors">WebSocket Guide</a></li>
            <li><a href="#" className="text-zinc-400 hover:text-cyber-blue text-sm transition-colors">SDK Releases</a></li>
            <li><a href="#" className="text-zinc-400 hover:text-cyber-blue text-sm transition-colors">System Status</a></li>
          </ul>
        </div>

        {/* Active Node Ping Console */}
        <div className="glass-panel p-4 rounded-xl flex flex-col gap-3 max-w-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Edge API Nodes</span>
            <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-cyber-green/10 text-[10px] font-bold text-cyber-green">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-cyber-green"></span>
              </span>
              Healthy
            </span>
          </div>
          <div className="flex flex-col gap-2 text-[11px] font-mono text-zinc-500">
            <div className="flex justify-between items-center border-b border-white/5 pb-1">
              <span>wss://api.novavoice.ai/us-east1</span>
              <span className="text-cyber-blue">84ms</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/5 pb-1">
              <span>wss://api.novavoice.ai/eu-west1</span>
              <span className="text-cyber-blue">110ms</span>
            </div>
            <div className="flex justify-between items-center">
              <span>gemini-live-gateway</span>
              <span className="text-cyber-purple">48ms</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-zinc-500 text-xs font-mono">
          &copy; {new Date().getFullYear()} NovaVoice AI Inc. All rights reserved.
        </span>
        <div className="flex gap-6">
          <a href="#" className="text-zinc-500 hover:text-zinc-300 text-xs transition-colors">Terms of Service</a>
          <a href="#" className="text-zinc-500 hover:text-zinc-300 text-xs transition-colors">Privacy Policy</a>
          <a href="#" className="text-zinc-500 hover:text-zinc-300 text-xs transition-colors">Security Audit</a>
        </div>
      </div>
    </footer>
  );
}
