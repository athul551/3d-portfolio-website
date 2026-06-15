"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial, Sparkles } from "@react-three/drei";
import * as THREE from "three";

type RingModelProps = {
  metalColor?: string;
  metalEmissive?: string;
  gemColor?: string;
  autoRotate?: boolean;
  rotationSpeed?: number;
  sparkle?: boolean;
  scale?: number;
};

export default function RingModel({
  metalColor = "#e6b422",
  metalEmissive = "#5a4410",
  gemColor = "#ffffff",
  autoRotate = true,
  rotationSpeed = 0.35,
  sparkle = true,
  scale = 1,
}: RingModelProps) {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (autoRotate && group.current) {
      group.current.rotation.y += delta * rotationSpeed;
    }
  });

  // Pavé accent stones distributed around the upper arc of the band.
  const paveStones = useMemo(() => {
    const stones: { position: [number, number, number] }[] = [];
    const count = 16;
    for (let i = 0; i < count; i++) {
      const a = Math.PI * 0.18 + (i / (count - 1)) * Math.PI * 0.64;
      stones.push({
        position: [Math.cos(a) * 1.02, Math.sin(a) * 1.02, 0],
      });
    }
    return stones;
  }, []);

  return (
    <Float
      speed={autoRotate ? 1.4 : 0}
      rotationIntensity={autoRotate ? 0.25 : 0}
      floatIntensity={autoRotate ? 0.55 : 0}
    >
      <group ref={group} rotation={[0.5, 0, 0.05]} scale={scale}>
        {/* Gold band */}
        <mesh castShadow receiveShadow>
          <torusGeometry args={[1, 0.16, 48, 160]} />
          <meshPhysicalMaterial
            color={metalColor}
            emissive={metalEmissive}
            emissiveIntensity={0.18}
            metalness={1}
            roughness={0.16}
            clearcoat={1}
            clearcoatRoughness={0.18}
            envMapIntensity={1.6}
          />
        </mesh>

        {/* Pavé accent stones */}
        {paveStones.map((s, i) => (
          <mesh key={i} position={s.position} scale={0.07}>
            <octahedronGeometry args={[1, 0]} />
            <meshPhysicalMaterial
              color="#ffffff"
              metalness={0.1}
              roughness={0}
              transmission={0.9}
              ior={2.4}
              thickness={0.4}
              envMapIntensity={2}
            />
          </mesh>
        ))}

        {/* Setting / basket */}
        <group position={[0, 1.34, 0]}>
          <mesh position={[0, -0.18, 0]}>
            <cylinderGeometry args={[0.2, 0.26, 0.18, 12]} />
            <meshPhysicalMaterial
              color={metalColor}
              emissive={metalEmissive}
              emissiveIntensity={0.15}
              metalness={1}
              roughness={0.2}
              clearcoat={1}
              envMapIntensity={1.5}
            />
          </mesh>

          {/* Prongs */}
          {[0, 1, 2, 3].map((i) => {
            const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
            return (
              <mesh
                key={i}
                position={[Math.cos(a) * 0.26, 0.04, Math.sin(a) * 0.26]}
                rotation={[0, 0, 0]}
              >
                <cylinderGeometry args={[0.028, 0.028, 0.34, 8]} />
                <meshPhysicalMaterial
                  color={metalColor}
                  metalness={1}
                  roughness={0.2}
                  envMapIntensity={1.5}
                />
              </mesh>
            );
          })}

          {/* Diamond — crown (frustum) + pavilion (cone) */}
          <group position={[0, 0.16, 0]}>
            <mesh position={[0, 0.07, 0]}>
              <cylinderGeometry args={[0.2, 0.34, 0.16, 12]} />
              <MeshTransmissionMaterial
                color={gemColor}
                thickness={0.6}
                roughness={0}
                ior={2.42}
                chromaticAberration={0.06}
                anisotropy={0.2}
                distortion={0.1}
                distortionScale={0.2}
                temporalDistortion={0.1}
                transmission={1}
                samples={6}
                resolution={256}
                background={new THREE.Color("#0a0a0b")}
              />
            </mesh>
            <mesh position={[0, -0.18, 0]} rotation={[Math.PI, 0, 0]}>
              <coneGeometry args={[0.34, 0.42, 12]} />
              <MeshTransmissionMaterial
                color={gemColor}
                thickness={0.7}
                roughness={0}
                ior={2.42}
                chromaticAberration={0.08}
                anisotropy={0.2}
                transmission={1}
                samples={6}
                resolution={256}
                background={new THREE.Color("#0a0a0b")}
              />
            </mesh>
          </group>

          {sparkle && (
            <Sparkles
              count={36}
              scale={1.6}
              size={3}
              speed={0.4}
              color={gemColor === "#ffffff" ? "#fff5d6" : gemColor}
              position={[0, 0.2, 0]}
            />
          )}
        </group>
      </group>
    </Float>
  );
}
