'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function PulsingOrb() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    // Smooth dual-axis rotation
    meshRef.current.rotation.y = time * 0.12;
    meshRef.current.rotation.x = time * 0.06;
  });

  return (
    <Sphere ref={meshRef} args={[1.6, 64, 64]}>
      <MeshDistortMaterial
        color="#a855f7"
        attach="material"
        distort={0.42}
        speed={2.2}
        roughness={0.15}
        metalness={0.85}
        clearcoat={1.0}
        clearcoatRoughness={0.1}
      />
    </Sphere>
  );
}

function ParticleRing() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 350;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Circle layout along the horizontal plane with variance
      const angle = (i / count) * Math.PI * 2;
      const radius = 2.4 + Math.random() * 0.5;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y = (Math.random() - 0.5) * 0.5;
      
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();
    // Rotate counter-clockwise to contrast the orb
    pointsRef.current.rotation.y = -time * 0.07;
    pointsRef.current.rotation.x = Math.sin(time * 0.04) * 0.08;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#00f0ff"
        transparent
        opacity={0.65}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function CinematicLights() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[8, 8, 8]} intensity={1.5} color="#00f0ff" />
      <pointLight position={[-8, -8, -8]} intensity={1.2} color="#a855f7" />
      <directionalLight position={[0, 4, 4]} intensity={1.0} color="#ffffff" />
      <spotLight position={[4, 5, -4]} intensity={2.2} angle={0.5} penumbra={1} color="#d946ef" />
    </>
  );
}

export default function ThreeOrbCanvas() {
  return (
    <div className="w-full h-full min-h-[350px] md:min-h-[500px] relative select-none">
      {/* Core neon ambient glow beneath WebGL */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyber-purple/10 to-cyber-blue/10 rounded-full blur-[80px] pointer-events-none transform -translate-y-10" />
      
      <Canvas camera={{ position: [0, 0, 5.2], fov: 45 }} className="w-full h-full">
        <CinematicLights />
        <PulsingOrb />
        <ParticleRing />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.4} />
      </Canvas>
    </div>
  );
}
