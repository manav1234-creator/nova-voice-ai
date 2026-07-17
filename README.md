# NovaVoice AI – Production-Grade Gemini Live API Voice Agent Platform

NovaVoice AI is a state-of-the-art, developer-first voice agent platform built to connect client devices (WebRTC / Sockets) straight to Google's Gemini Live API. It abstracts complex audio downsampling, packet routing, and stateful WebSocket reconnections into a high-performance framework achieving under 150ms round-trip latency.

---

## 🏗️ Architecture Sockets Flow

Below is the architectural data pipeline showing how audio streams from client microphone contexts, gets routed through the FastAPI Gateway, and binds into the Gemini Live WebSocket server:

```mermaid
flowchart LR
    A[Browser Client] -- PCM Audio Chunk (16kHz Sockets) --> B[FastAPI Gateway]
    B -- WebSocket Gateway Relay --> C[Gemini Live API]
    C -- Tool Call Callback Trigger --> D[Enterprise Webhooks / Vector DB]
    D -- Context Response Payload --> C
    C -- Bidirectional Audio PCM Stream --> B
    B -- Playback Array Buffer --> A
    
    style A fill:#07070a,stroke:#00f0ff,stroke-width:2px,color:#fff
    style B fill:#07070a,stroke:#00f0ff,stroke-width:2px,color:#fff
    style C fill:#07070a,stroke:#a855f7,stroke-width:3px,color:#fff
    style D fill:#07070a,stroke:#10b981,stroke-width:2px,color:#fff
```

---

## ⏱️ Real-time WebSocket Protocol Sequence

The timing loop below diagrams session setup, continuous duplex audio transfer, database retrieval triggers, and final audio playback:

```mermaid
sequenceDiagram
    autonumber
    actor Client as Browser Client
    participant GW as FastAPI Gateway
    participant Gemini as Gemini Live Sockets
    participant DB as Vector DB & Tools

    Client->>GW: WS Connect (wss://api.novavoice.ai/v1/live)
    GW->>Gemini: Bidi WebSocket Handshake
    Gemini-->>GW: Server.SessionReady
    GW-->>Client: Sockets Authorized & Connected
    
    rect rgb(10, 10, 15)
        note right of Client: Duplex Stream Loop
        Client->>GW: Client.AudioStream (Raw PCM 16kHz Chunk)
        GW->>Gemini: relay_stream(client_pcm_buffer)
        
        opt Tool Execution / RAG Context Need
            Gemini->>DB: function_call(query)
            DB-->>Gemini: return_context_payload
        end
        
        Gemini->>GW: Server.AudioStream (Vocal response chunk)
        GW->>Client: Playback Buffer Array (Decoded to Web Audio API)
    end
```

---

## ⚡ Key Features

* **Sub-150ms Round-trip Latency**: Peered regional edge WebSocket nodes designed to skip standard HTTP headers, optimizing raw audio playback.
* **Direct Gemini Live integration**: Duplex speech-to-speech engine support, allowing agents to respond naturally to interruption and tone.
* **Stateful Session Recovery**: Queue sessions inside Redis databases. If a mobile user switches towers or drops socket connectivity, the session state is preserved.
* **Interactive Sockets Inspector**: Live terminal logs, temperature controls, voice profiles (Aria, Atlas, Nova), and latency meters built straight into the Developer Console.
* **Production Analytics**: Track packet transfer rates, token usage metrics, and audio quality diagnostics.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A Google Gemini API Key (e.g. `AQ.Ab8RN...`)

### 1. Installation
Clone the repository and install dependencies:
```bash
git clone https://github.com/manav1234-creator/nova-voice-ai.git
cd nova-voice-ai
npm install
```

### 2. Configuration
Create a `.env` file in the root directory:
```env
NEXT_PUBLIC_GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

### 3. Run Development Server
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## 🛠️ Stack Components

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS v4
- **3D Graphics**: Three.js, `@react-three/fiber`, `@react-three/drei`
- **Animations**: Framer Motion, GSAP ScrollTrigger
- **Audio pipeline**: Web Audio API (`AudioContext`, `AnalyserNode`)
