"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Float,
  Sparkles,
  AdaptiveDpr,
  PerformanceMonitor,
} from "@react-three/drei";
import { useState } from "react";
import RingModel from "./RingModel";
import StudioEnvironment from "./StudioEnvironment";

export default function HeroScene() {
  const [dpr, setDpr] = useState(1.5);

  return (
    <Canvas
      shadows
      dpr={dpr}
      camera={{ position: [0, 0.4, 5.2], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <PerformanceMonitor
        onIncline={() => setDpr(2)}
        onDecline={() => setDpr(1)}
      />
      <ambientLight intensity={0.35} />
      <spotLight
        position={[6, 8, 5]}
        angle={0.3}
        penumbra={1}
        intensity={2.2}
        color="#fff3d6"
        castShadow
      />
      <pointLight position={[-5, -2, -4]} intensity={1.2} color="#d4af37" />

      <Suspense fallback={null}>
        <RingModel scale={1.05} />
        <StudioEnvironment />
        <Float speed={1} rotationIntensity={0} floatIntensity={0.4}>
          <Sparkles
            count={70}
            scale={[9, 5, 4]}
            size={1.6}
            speed={0.3}
            opacity={0.6}
            color="#f0dd97"
          />
        </Float>
        <ContactShadows
          position={[0, -1.7, 0]}
          opacity={0.55}
          scale={11}
          blur={2.6}
          far={4}
          color="#000000"
        />
      </Suspense>

      <AdaptiveDpr pixelated />
    </Canvas>
  );
}
