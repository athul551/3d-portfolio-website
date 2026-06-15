"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import RingModel from "./RingModel";
import StudioEnvironment from "./StudioEnvironment";

type Props = {
  metalColor: string;
  metalEmissive: string;
  gemColor: string;
  autoRotate?: boolean;
  enableZoom?: boolean;
  className?: string;
};

export default function RingViewer({
  metalColor,
  metalEmissive,
  gemColor,
  autoRotate = false,
  enableZoom = true,
}: Props) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 0.5, 4.6], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.4} />
      <spotLight
        position={[5, 7, 5]}
        angle={0.3}
        penumbra={1}
        intensity={2}
        color="#fff3d6"
      />
      <pointLight position={[-5, -2, -3]} intensity={1} color="#d4af37" />

      <Suspense fallback={null}>
        <RingModel
          metalColor={metalColor}
          metalEmissive={metalEmissive}
          gemColor={gemColor}
          autoRotate={autoRotate}
          rotationSpeed={0.5}
          sparkle
          scale={1}
        />
        <StudioEnvironment />
        <ContactShadows
          position={[0, -1.7, 0]}
          opacity={0.5}
          scale={10}
          blur={2.6}
          far={4}
          color="#000000"
        />
      </Suspense>

      <OrbitControls
        enablePan={false}
        enableZoom={enableZoom}
        minDistance={2.6}
        maxDistance={7}
        autoRotate={autoRotate}
        autoRotateSpeed={1.1}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI - Math.PI / 6}
        makeDefault
      />
    </Canvas>
  );
}
