"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  OrbitControls,
  Float,
  Sparkles,
  ContactShadows,
} from "@react-three/drei";
import Jewel, { JewelVariant } from "./Jewel";

export default function JewelryScene({
  variant,
  className,
  interactive = true,
}: {
  variant: JewelVariant;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 40 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[3, 4, 5]} intensity={1.6} />
          <directionalLight position={[-3, -2, -4]} intensity={0.4} />

          <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.6}>
            <Jewel variant={variant} />
          </Float>

          <Sparkles count={40} scale={3.2} size={2.5} speed={0.3} color="#e4c98a" />

          <Environment resolution={256}>
            <Lightformer
              intensity={3}
              color="#ffffff"
              position={[0, 3, 2]}
              scale={[5, 1, 1]}
              form="rect"
            />
            <Lightformer
              intensity={2}
              color="#e4c98a"
              position={[-3, 1, 2]}
              scale={[2, 3, 1]}
              form="rect"
            />
            <Lightformer
              intensity={1.5}
              color="#ffffff"
              position={[3, -1, -2]}
              scale={[3, 2, 1]}
              form="rect"
            />
            <Lightformer
              intensity={1}
              color="#ffffff"
              position={[0, -3, 1]}
              scale={[4, 1, 1]}
              form="rect"
            />
          </Environment>
          <ContactShadows
            position={[0, -1.6, 0]}
            opacity={0.45}
            scale={6}
            blur={2.6}
            far={2}
          />
        </Suspense>

        {interactive && (
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            autoRotate
            autoRotateSpeed={1.2}
            minPolarAngle={Math.PI / 2.6}
            maxPolarAngle={Math.PI / 1.6}
          />
        )}
      </Canvas>
    </div>
  );
}
