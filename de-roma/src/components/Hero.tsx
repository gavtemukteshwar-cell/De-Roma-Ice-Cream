import React, { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { motion } from 'framer-motion';
import { isWebGLAvailable } from '@/hooks/use-webgl';

function GelatoSphere() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} color="#ffe8cc" />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#ffffff" />
      <Sphere args={[1.5, 64, 64]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#ffe8cc"
          envMapIntensity={1}
          clearcoat={0.8}
          clearcoatRoughness={0.1}
          metalness={0.1}
          roughness={0.4}
          distort={0.4}
          speed={1.5}
        />
      </Sphere>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1} />
    </>
  );
}

const HeroCanvasFallback = () => (
  <div className="absolute inset-0 z-0 pointer-events-none">
    <div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full animate-pulse"
      style={{
        background: 'radial-gradient(circle at 35% 35%, rgba(255,232,204,0.35), rgba(220,80,60,0.12), transparent 70%)',
        filter: 'blur(32px)',
      }}
    />
    <div
      className="absolute top-1/3 right-1/4 w-64 h-64 rounded-full"
      style={{
        background: 'radial-gradient(circle, rgba(100,180,100,0.15), transparent 70%)',
        filter: 'blur(24px)',
        animationDelay: '1s',
      }}
    />
  </div>
);

export function Hero() {
  const webgl = useMemo(() => isWebGLAvailable(), []);

  return (
    <section className="relative w-full h-[100dvh] bg-deroma-chocolate overflow-hidden flex items-center">
      {webgl ? (
        <div className="absolute inset-0 z-0 opacity-80">
          <Suspense fallback={<HeroCanvasFallback />}>
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
              <GelatoSphere />
            </Canvas>
          </Suspense>
        </div>
      ) : (
        <HeroCanvasFallback />
      )}

      <div className="container relative z-10 mx-auto px-6 h-full flex flex-col justify-center text-deroma-text-dark">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h2 className="font-accent text-xl md:text-2xl mb-4 tracking-widest text-deroma-vanilla uppercase">
            100% Natural Ingredients. Real Fruits.
          </h2>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium leading-tight mb-6 max-w-4xl">
            Italy's Gelato Craft.<br />
            <span className="italic text-deroma-vanilla">Made Fresh In Pune.</span>
          </h1>
          <p className="text-lg md:text-xl font-sans max-w-2xl text-white/80 mb-10 leading-relaxed">
            Authentic Italian Gelato Experience.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#order"
              className="px-8 py-4 bg-deroma-vanilla text-deroma-chocolate font-sans font-medium rounded-full hover:bg-white transition-colors duration-300 text-center"
            >
              Order Now
            </a>
            <a
              href="#locations"
              className="px-8 py-4 border border-white/30 text-white font-sans font-medium rounded-full hover:bg-white/10 transition-colors duration-300 text-center"
            >
              Find Nearest Store
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
