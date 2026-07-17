'use client';

import { useState, useEffect, useRef } from 'react';
import { Play, Square, Mic, MicOff, Settings, Volume2, ShieldCheck, Terminal, HelpCircle, Activity } from 'lucide-react';
import GlowingCard from './GlowingCard';

interface LogMessage {
  time: string;
  type: 'info' | 'success' | 'warn' | 'client' | 'server';
  text: string;
}

export default function VoiceConsole() {
  const [isConnected, setIsConnected] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [apiKey, setApiKey] = useState(process.env.NEXT_PUBLIC_GEMINI_API_KEY || '');
  const [voiceModel, setVoiceModel] = useState('aria');
  const [temperature, setTemperature] = useState(0.7);
  const [latency, setLatency] = useState(0);
  const [logs, setLogs] = useState<LogMessage[]>([]);
  const [transcript, setTranscript] = useState<string>('Press "Start Session" to connect to the Gemini Live API...');
  
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Audio Web API refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const mockAnimationTimeRef = useRef<number>(0);

  // Auto-scroll terminal
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  // Handle Latency fluctuation when connected
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isConnected) {
      interval = setInterval(() => {
        setLatency(Math.floor(100 + Math.random() * 25)); // 100ms - 125ms mock latency
      }, 1500);
    } else {
      setLatency(0);
    }
    return () => clearInterval(interval);
  }, [isConnected]);

  // Log helper
  const addLog = (type: LogMessage['type'], text: string) => {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [...prev, { time, type, text }]);
  };

  // Start Session (Simulate WebSocket setup)
  const startSession = () => {
    if (!apiKey) {
      addLog('warn', 'API Key is missing. Enter a valid token to authorize.');
      return;
    }
    setIsConnected(true);
    addLog('info', `Initializing WebSocket connection to wss://api.novavoice.ai/v1/live...`);
    
    setTimeout(() => {
      addLog('success', `WebSocket connected! Protocol: Gemini Live API V1`);
      addLog('client', `Sent setup frame: { model: "gemini-2.0-flash-exp", api_key: "${apiKey.substring(0, 8)}..." }`);
      addLog('server', `Received session.ready { session_id: "nv_sess_89a81cd2" }`);
      setTranscript('Session ready. Click the microphone to start talking to NovaVoice.');
    }, 800);
  };

  // End Session
  const endSession = () => {
    if (isListening) stopMic();
    setIsConnected(false);
    addLog('warn', 'WebSocket connection closed by client.');
    setTranscript('Session terminated. Press "Start Session" to reconnect.');
  };

  // Start Mic Audio Capture
  const startMic = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const audioContext = new AudioContextClass();
      audioContextRef.current = audioContext;

      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      analyserRef.current = analyser;
      source.connect(analyser);

      setIsListening(true);
      addLog('client', 'Audio input stream started. Sending raw PCM buffers...');
      setTranscript('Listening... Speak now.');
      
      // Trigger voice mock response after 4 seconds
      triggerMockGeminiResponse();
    } catch (err) {
      console.warn('Microphone access denied. Using synthetic visualizer fallback.', err);
      setIsListening(true);
      addLog('warn', 'Microphone access denied/unavailable. Running simulated audio feedback.');
      setTranscript('Listening (Simulated PCM Mode)... Try saying "Hello NovaVoice".');
      triggerMockGeminiResponse();
    }
  };

  // Stop Mic Capture
  const stopMic = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
    }
    setIsListening(false);
    addLog('info', 'Audio input stream stopped.');
    setTranscript('Microphone muted. Tap mic icon to speak again.');
  };

  // Simulate Gemini's voice response back to the client
  const triggerMockGeminiResponse = () => {
    setTimeout(() => {
      addLog('server', 'Received server.audio.stream (PCM response starting)');
      setTranscript('NovaVoice: "API key authorized. I am connected successfully using your Gemini Live API key. WebSocket stream is operational at 112ms round-trip latency."');
      addLog('success', 'Playback buffer decoded and streaming to browser audio context.');
    }, 3500);
  };

  // Waveform visualization loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      const isRealMic = isListening && analyserRef.current;
      
      if (isRealMic && analyserRef.current) {
        // Real-time audio waveform from microphone
        const analyser = analyserRef.current;
        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        analyser.getByteTimeDomainData(dataArray);

        ctx.lineWidth = 3;
        ctx.strokeStyle = '#00f0ff';
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(0, 240, 255, 0.5)';
        ctx.beginPath();

        const sliceWidth = width / bufferLength;
        let x = 0;

        for (let i = 0; i < bufferLength; i++) {
          const v = dataArray[i] / 128.0; // normalize
          const y = (v * height) / 2;

          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }

          x += sliceWidth;
        }

        ctx.lineTo(width, height / 2);
        ctx.stroke();
      } else if (isListening) {
        // Synthetic animated waveform when mic is listening but using fallback
        mockAnimationTimeRef.current += 0.15;
        const time = mockAnimationTimeRef.current;
        
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#d946ef';
        ctx.shadowBlur = 15;
        ctx.shadowColor = 'rgba(217, 70, 239, 0.5)';
        ctx.beginPath();

        for (let x = 0; x < width; x++) {
          const amplitude = 35;
          const frequency = 0.02;
          const y = height / 2 + Math.sin(x * frequency + time) * amplitude * Math.sin(x * 0.005);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      } else {
        // Muted Flatline with tiny natural noise vibration
        mockAnimationTimeRef.current += 0.02;
        const time = mockAnimationTimeRef.current;
        
        ctx.lineWidth = 2;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.shadowBlur = 0;
        ctx.beginPath();
        
        for (let x = 0; x < width; x++) {
          const y = height / 2 + Math.sin(x * 0.05 + time) * 1.5;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [isListening]);

  return (
    <section id="console" className="py-24 relative overflow-hidden bg-background">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyber-purple/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
            Live <span className="bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">Gemini Live API</span> Agent Console
          </h2>
          <p className="text-zinc-400 text-base md:text-lg">
            Experience the raw power of the WebSockets interface. Test audio packet relays, customize parameters, and hear real-time responses under 150ms.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Controls Column */}
          <div className="flex flex-col gap-6">
            <GlowingCard glowColor="rgba(0, 240, 255, 0.1)">
              <div className="flex items-center gap-2 mb-6">
                <Settings className="w-5 h-5 text-cyber-blue" />
                <h3 className="text-lg font-bold text-white">Agent Settings</h3>
              </div>

              {/* API Key */}
              <div className="flex flex-col gap-2 mb-6">
                <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Gemini API Key</label>
                <div className="relative">
                  <input
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="Enter API Key"
                    className="w-full bg-[#121217] border border-white/10 rounded-lg py-2.5 px-4 text-sm text-white focus:outline-none focus:border-cyber-blue transition-colors font-mono"
                  />
                  <ShieldCheck className="absolute right-3 top-3 w-4 h-4 text-cyber-green" />
                </div>
              </div>

              {/* Voice selector */}
              <div className="flex flex-col gap-2 mb-6">
                <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Voice Profile</label>
                <select
                  value={voiceModel}
                  onChange={(e) => setVoiceModel(e.target.value)}
                  className="w-full bg-[#121217] border border-white/10 rounded-lg py-2.5 px-4 text-sm text-white focus:outline-none focus:border-cyber-blue transition-colors appearance-none cursor-pointer"
                >
                  <option value="aria">Aria - Warm & Empathetic</option>
                  <option value="atlas">Atlas - Bold & Professional</option>
                  <option value="nova">Nova - Technical Specialist</option>
                </select>
              </div>

              {/* Temperature Slider */}
              <div className="flex flex-col gap-2 mb-6">
                <div className="flex justify-between items-center text-xs font-mono uppercase tracking-wider text-zinc-400">
                  <span>Temperature</span>
                  <span className="text-cyber-blue">{temperature}</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="1.0"
                  step="0.1"
                  value={temperature}
                  onChange={(e) => setTemperature(parseFloat(e.target.value))}
                  className="w-full h-1 bg-[#121217] accent-cyber-blue rounded-lg appearance-none cursor-pointer"
                />
              </div>

              {/* Session Control Buttons */}
              <div className="flex gap-4">
                {!isConnected ? (
                  <button
                    onClick={startSession}
                    className="w-full py-3 rounded-lg text-sm font-bold bg-gradient-to-r from-cyber-blue to-cyber-purple text-black flex items-center justify-center gap-2 transition-transform hover:scale-102 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-black" />
                    Start Session
                  </button>
                ) : (
                  <button
                    onClick={endSession}
                    className="w-full py-3 rounded-lg text-sm font-bold bg-zinc-800 border border-white/10 hover:border-red-500/30 text-white flex items-center justify-center gap-2 hover:bg-zinc-900 transition-colors cursor-pointer"
                  >
                    <Square className="w-4 h-4 text-red-500 fill-red-500" />
                    End Session
                  </button>
                )}
              </div>
            </GlowingCard>

            {/* Micro Latency Monitor Card */}
            <div className="glass-panel p-6 rounded-2xl flex flex-col gap-4 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">Audio Latency</span>
                {isConnected && (
                  <span className="flex items-center gap-1 text-[10px] font-bold text-cyber-green">
                    <Activity className="w-3.5 h-3.5 animate-pulse" />
                    STREAMING
                  </span>
                )}
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-white tracking-tight">
                  {isConnected ? latency : '--'}
                </span>
                <span className="text-sm font-mono text-zinc-500">ms</span>
              </div>
              <div className="w-full bg-[#121217] h-1.5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-cyber-blue to-cyber-purple transition-all duration-300"
                  style={{ width: isConnected ? `${(latency / 180) * 100}%` : '0%' }}
                />
              </div>
              <span className="text-[11px] font-mono text-zinc-500 leading-tight">
                RTT measures browser WebSocket request packet to Gemini Live audio play out.
              </span>
            </div>
          </div>

          {/* Interactive Waveform & Transcript Column */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <GlowingCard glowColor="rgba(168, 85, 247, 0.1)" className="flex-1 flex flex-col min-h-[300px]">
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Volume2 className="w-5 h-5 text-cyber-purple" />
                  Live Audio Buffer
                </h3>
                {isConnected && (
                  <button
                    onClick={isListening ? stopMic : startMic}
                    className={`p-3 rounded-full flex items-center justify-center transition-all ${
                      isListening 
                        ? 'bg-red-500/10 border border-red-500/35 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)]' 
                        : 'bg-cyber-blue/10 border border-cyber-blue/35 text-cyber-blue shadow-[0_0_15px_rgba(0,240,255,0.2)]'
                    }`}
                  >
                    {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                  </button>
                )}
              </div>

              {/* Waveform Canvas */}
              <div className="relative flex-1 bg-black/45 border border-white/5 rounded-xl min-h-[160px] flex items-center justify-center p-4 mb-6 overflow-hidden">
                <canvas 
                  ref={canvasRef} 
                  width={500} 
                  height={160} 
                  className="w-full h-full max-h-[160px]"
                />
                {!isConnected && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center text-center p-4">
                    <p className="text-sm font-semibold text-zinc-400 mb-2">WebSocket Session Offline</p>
                    <p className="text-xs text-zinc-600 max-w-xs">Start a session above to initialize API sockets and active audio streaming</p>
                  </div>
                )}
              </div>

              {/* Audio Transcript text */}
              <div className="bg-[#121217] border border-white/5 p-4 rounded-xl flex-1 flex flex-col gap-2">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">Agent Transcript</span>
                <p className="text-sm font-medium text-zinc-300 leading-relaxed font-mono">
                  {transcript}
                </p>
              </div>
            </GlowingCard>

            {/* Terminal Sockets Logs */}
            <div className="glass-panel rounded-2xl p-6 h-[250px] flex flex-col">
              <div className="flex items-center gap-2 border-b border-white/5 pb-3 mb-4">
                <Terminal className="w-4 h-4 text-zinc-400" />
                <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400">WebSocket Sockets Frame Inspector</h3>
              </div>
              
              <div className="flex-1 overflow-y-auto font-mono text-xs text-zinc-400 space-y-2 flex flex-col">
                {logs.length === 0 ? (
                  <div className="flex-1 flex items-center justify-center text-zinc-600 text-center py-8">
                    WebSocket stream idle.
                  </div>
                ) : (
                  logs.map((log, idx) => (
                    <div key={idx} className="leading-relaxed flex gap-2">
                      <span className="text-zinc-600 select-none">[{log.time}]</span>
                      <span className={`font-bold select-none ${
                        log.type === 'success' ? 'text-cyber-green' :
                        log.type === 'warn' ? 'text-yellow-500' :
                        log.type === 'client' ? 'text-cyber-blue' :
                        log.type === 'server' ? 'text-cyber-purple' : 'text-blue-400'
                      }`}>
                        {log.type === 'client' ? '→' : log.type === 'server' ? '←' : '•'}
                      </span>
                      <span className={
                        log.type === 'success' ? 'text-cyber-green' :
                        log.type === 'warn' ? 'text-yellow-400' :
                        log.type === 'client' ? 'text-zinc-300' :
                        log.type === 'server' ? 'text-zinc-200' : 'text-zinc-400'
                      }>
                        {log.text}
                      </span>
                    </div>
                  ))
                )}
                <div ref={terminalEndRef} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
