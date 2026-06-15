"use client";

import { Environment, Lightformer } from "@react-three/drei";

/**
 * A self-contained cinematic studio environment built from Lightformers.
 * No external HDR file is fetched, so reflections render instantly and offline.
 */
export default function StudioEnvironment() {
  return (
    <Environment resolution={256} frames={1}>
      <color attach="background" args={["#050505"]} />
      {/* Key softbox */}
      <Lightformer
        intensity={3.2}
        color="#fff3d6"
        position={[0, 4, 3]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[8, 6, 1]}
      />
      {/* Warm gold rim from the right */}
      <Lightformer
        intensity={2.4}
        color="#f0c674"
        position={[5, 1, 1]}
        rotation={[0, -Math.PI / 2, 0]}
        scale={[6, 6, 1]}
      />
      {/* Cool fill from the left for contrast */}
      <Lightformer
        intensity={1.4}
        color="#cfe0ff"
        position={[-5, 0, 1]}
        rotation={[0, Math.PI / 2, 0]}
        scale={[6, 6, 1]}
      />
      {/* Top streak for crisp metallic highlight */}
      <Lightformer
        form="ring"
        intensity={2}
        color="#ffffff"
        position={[0, 5, -2]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[3, 3, 1]}
      />
      <Lightformer
        intensity={1.2}
        color="#d4af37"
        position={[0, -3, 2]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[6, 4, 1]}
      />
    </Environment>
  );
}
