import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Architecture from '@/components/Architecture';
import VoiceConsole from '@/components/VoiceConsole';
import UseCases from '@/components/UseCases';
import Pricing from '@/components/Pricing';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';

export default function Home() {
  return (
    <>
      {/* Client-side GSAP Scroll Trigger listener */}
      <ScrollReveal />
      
      {/* Navigation Header */}
      <Header />
      
      <main className="flex-1">
        {/* Hero Landing area with dynamic 3D Orb Canvas */}
        <Hero />
        
        {/* Core platform highlights (Grid layout) */}
        <div className="reveal-section">
          <Features />
        </div>
        
        {/* Sockets data flow architectural block */}
        <div className="reveal-section">
          <Architecture />
        </div>
        
        {/* Real-time Web Audio API and WebSocket simulator console */}
        <div className="reveal-section">
          <VoiceConsole />
        </div>
        
        {/* Interactive tabbed use case previews */}
        <div className="reveal-section">
          <UseCases />
        </div>
        
        {/* Transparent billing subscription tiers */}
        <div className="reveal-section">
          <Pricing />
        </div>
        
        {/* Tech lead reviews */}
        <div className="reveal-section">
          <Testimonials />
        </div>
        
        {/* Collapsible FAQ accordions */}
        <div className="reveal-section">
          <FAQ />
        </div>
        
        {/* Sales / Token request form catcher */}
        <div className="reveal-section">
          <Contact />
        </div>
      </main>
      
      {/* Developer footer and real-time node latency status */}
      <Footer />
    </>
  );
}
