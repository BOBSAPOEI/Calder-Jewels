"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type JewelVariant = "ring" | "bracelet" | "necklace" | "earring";

const GOLD_COLOR = "#d8b568";
const GEM_COLOR = "#f4f7ff";

function GoldMaterial() {
  return (
    <meshPhysicalMaterial
      color={GOLD_COLOR}
      metalness={1}
      roughness={0.22}
      clearcoat={0.6}
      clearcoatRoughness={0.2}
      envMapIntensity={1.4}
    />
  );
}

function GemMaterial() {
  return (
    <meshPhysicalMaterial
      color={GEM_COLOR}
      metalness={0}
      roughness={0.03}
      transmission={1}
      thickness={0.6}
      ior={2.4}
      clearcoat={1}
      envMapIntensity={1.8}
    />
  );
}

function Gem({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <mesh position={position} scale={[scale, scale * 1.15, scale]}>
      <octahedronGeometry args={[0.22, 0]} />
      <GemMaterial />
    </mesh>
  );
}

function RingModel() {
  const smallGemAngles = useMemo(() => [-0.5, -0.28, 0.28, 0.5], []);
  return (
    <group rotation={[Math.PI / 2.15, 0, 0.25]}>
      <mesh>
        <torusGeometry args={[1, 0.12, 32, 128]} />
        <GoldMaterial />
      </mesh>
      <Gem position={[0, 1.02, 0.05]} scale={1.5} />
      {smallGemAngles.map((a) => (
        <Gem
          key={a}
          position={[Math.sin(a) * 1.0, Math.cos(a) * 1.0, 0.04]}
          scale={0.55}
        />
      ))}
    </group>
  );
}

function BraceletModel() {
  const studCount = 10;
  const studs = useMemo(
    () =>
      Array.from({ length: studCount }, (_, i) => {
        const angle = (i / studCount) * Math.PI * 2;
        return { angle, x: Math.sin(angle) * 1.32, y: Math.cos(angle) * 1.32 };
      }),
    []
  );
  return (
    <group rotation={[Math.PI / 2.6, 0, 0]}>
      <mesh>
        <torusGeometry args={[1.3, 0.14, 32, 128]} />
        <GoldMaterial />
      </mesh>
      {studs.map(({ angle, x, y }) => (
        <Gem key={angle} position={[x, y, 0.08]} scale={0.4} />
      ))}
    </group>
  );
}

function NecklaceModel() {
  return (
    <group rotation={[Math.PI / 2.3, 0, 0]}>
      <mesh>
        <torusGeometry args={[1.15, 0.045, 24, 128]} />
        <GoldMaterial />
      </mesh>
      <group position={[0, -1.15, 0]} rotation={[-Math.PI / 2.3, 0, 0]}>
        <mesh position={[0, -0.18, 0]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <GoldMaterial />
        </mesh>
        <mesh position={[0, -0.55, 0]} scale={[0.9, 1.6, 0.9]}>
          <octahedronGeometry args={[0.3, 0]} />
          <GemMaterial />
        </mesh>
      </group>
    </group>
  );
}

function EarringModel() {
  return (
    <group>
      <mesh position={[0, 0.95, 0]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <GoldMaterial />
      </mesh>
      <mesh position={[0, 0.55, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.14, 0.025, 16, 64]} />
        <GoldMaterial />
      </mesh>
      <mesh position={[0, 0.05, 0]} scale={[1, 1.7, 1]}>
        <octahedronGeometry args={[0.4, 0]} />
        <GemMaterial />
      </mesh>
    </group>
  );
}

const MODELS: Record<JewelVariant, () => React.JSX.Element> = {
  ring: RingModel,
  bracelet: BraceletModel,
  necklace: NecklaceModel,
  earring: EarringModel,
};

export default function Jewel({ variant }: { variant: JewelVariant }) {
  const groupRef = useRef<THREE.Group>(null);
  const Model = MODELS[variant];

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      <Model />
    </group>
  );
}
