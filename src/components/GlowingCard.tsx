'use client';

import { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';

interface GlowingCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}

export default function GlowingCard({ 
  children, 
  className = '', 
  glowColor = 'rgba(0, 240, 255, 0.15)' 
}: GlowingCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cardRef = useRef<HTMLDivElement>(null);
  
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  function handleMouseMove({ clientX, clientY }: React.MouseEvent) {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    
    // Coordinates relative to the card's dimensions
    const x = clientX - left;
    const y = clientY - top;
    
    mouseX.set(x);
    mouseY.set(y);

    // Dynamic 3D tilt calculation (up to 5 degrees limit)
    const rx = ((y - height / 2) / (height / 2)) * -5;
    const ry = ((x - width / 2) / (width / 2)) * 5;
    
    setRotateX(rx);
    setRotateY(ry);
    setIsHovered(true);
  }

  function handleMouseLeave() {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        perspective: 1000
      }}
      animate={{
        rotateX,
        rotateY,
      }}
      transition={{ type: 'spring', stiffness: 150, damping: 20 }}
      className={`relative glass-panel rounded-2xl p-6 transition-all duration-300 overflow-hidden group ${className}`}
    >
      {/* Cursor spotlight hover glow */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl transition duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: useMotionTemplate`
            radial-gradient(
              300px circle at ${mouseX}px ${mouseY}px,
              ${glowColor},
              transparent 80%
            )
          `,
        }}
      />
      
      {/* Outer borders that light up when hovered */}
      <div className="absolute inset-0 border border-white/5 group-hover:border-cyber-blue/20 rounded-2xl pointer-events-none transition-colors duration-500" />
      
      <div style={{ transform: 'translateZ(15px)' }} className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}
