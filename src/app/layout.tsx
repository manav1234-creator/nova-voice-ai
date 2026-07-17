import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NovaVoice AI – Production-Grade Gemini Live API Voice Agent Platform",
  description: "Build ultra-low latency, stateful, emotionally aware AI voice agents using Google's Gemini Live API. Enterprise-ready WebSocket and WebRTC relay infrastructure.",
  keywords: ["Gemini Live API", "Voice Agent Platform", "WebSocket Gateway", "AI Voice AI", "Low Latency Speech AI", "ElevenLabs Integration"],
  openGraph: {
    title: "NovaVoice AI – Production-Grade Gemini Live API Voice Agent Platform",
    description: "Build low-latency AI voice agents over stateful WebSockets.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground scroll-smooth">{children}</body>
    </html>
  );
}
