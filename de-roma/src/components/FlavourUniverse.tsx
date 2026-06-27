import React, { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial, Stars, OrbitControls } from '@react-three/drei';
import { isWebGLAvailable } from '@/hooks/use-webgl';

function Planet({ color, position, speed, size }: { color: string, position: [number, number, number], speed: number, size: number }) {
  return (
    <Float speed={speed} rotationIntensity={2} floatIntensity={2} position={position}>
      <Sphere args={[size, 32, 32]}>
        <MeshDistortMaterial
          color={color}
          envMapIntensity={1}
          clearcoat={0.8}
          clearcoatRoughness={0.2}
          roughness={0.4}
          distort={0.3}
          speed={2}
        />
      </Sphere>
    </Float>
  );
}

const planets = [
  { color: '#ffe8cc', size: 160, top: '50%', left: '50%', label: 'Vanilla' },
  { color: '#ffadad', size: 96, top: '28%', left: '22%', label: 'Strawberry' },
  { color: '#b2f2bb', size: 120, top: '65%', left: '72%', label: 'Pistachio' },
  { color: '#ffd166', size: 80, top: '72%', left: '28%', label: 'Mango' },
  { color: '#e0f0ff', size: 104, top: '22%', left: '68%', label: 'Sitaphal' },
];

const UniverseFallback = () => (
  <div className="absolute inset-0 overflow-hidden">
    {planets.map((p, i) => (
      <div
        key={i}
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-300"
        style={{
          width: p.size,
          height: p.size,
          top: p.top,
          left: p.left,
          background: `radial-gradient(circle at 35% 35%, ${p.color}, ${p.color}88)`,
          boxShadow: `0 0 60px ${p.color}44, 0 0 20px ${p.color}22`,
          animation: `float-planet ${3 + i * 0.7}s ease-in-out infinite alternate`,
        }}
      >
        <span className="text-xs font-sans text-[#2a1a0a]/70 font-semibold tracking-wide">{p.label}</span>
      </div>
    ))}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background: 'radial-gradient(ellipse at center, rgba(255,232,204,0.05) 0%, transparent 70%)',
      }}
    />
  </div>
);

export function FlavourUniverse() {
  const webgl = useMemo(() => isWebGLAvailable(), []);

  return (
    <section className="h-[80vh] w-full bg-[#110e0c] relative overflow-hidden flex items-center justify-center">
      <style>{`
        @keyframes float-planet {
          from { transform: translate(-50%, -50%) translateY(0px); }
          to { transform: translate(-50%, -50%) translateY(-18px); }
        }
      `}</style>

      <div className="absolute inset-0 z-10 pointer-events-none flex flex-col items-center justify-center text-center p-6">
        <h2 className="text-4xl md:text-6xl font-serif text-deroma-vanilla mb-4">The Flavour Universe</h2>
        <p className="text-white/60 font-sans tracking-widest uppercase text-sm">
          {webgl ? 'Drag to explore' : 'Hover to explore'}
        </p>
      </div>

      {webgl ? (
        <Suspense fallback={<UniverseFallback />}>
          <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1.5} color="#ffffff" />
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            <Planet color="#ffe8cc" position={[0, 0, 0]} speed={1} size={2} />
            <Planet color="#ffadad" position={[-5, 2, -2]} speed={1.5} size={1.2} />
            <Planet color="#b2f2bb" position={[4, -3, 1]} speed={2} size={1.5} />
            <Planet color="#ffd166" position={[-3, -4, 3]} speed={1.2} size={1} />
            <Planet color="#ffffff" position={[6, 4, -4]} speed={1.8} size={1.3} />
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
          </Canvas>
        </Suspense>
      ) : (
        <UniverseFallback />
      )}
    </section>
  );
}
