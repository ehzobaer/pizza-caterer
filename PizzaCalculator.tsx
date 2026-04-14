"use client";

/**
 * FloatingPizzaBackground
 *
 * Drop-in 3D background layer for any section.
 * Uses an absolute-positioned Canvas so the section lays
 * its normal content on top (z-index wise).
 *
 * Props:
 *  - count       number of pizzas (default 5)
 *  - opacity     overall transparency (default 0.11)
 *  - scrollY     Framer Motion scrollY for parallax (optional)
 *  - dark        true = dark-tinted bg tint (for light sections keep false)
 */

import React, { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useScroll, useTransform, MotionValue } from "framer-motion";
import * as THREE from "three";

/* ─── Single floating pizza mesh (inline, lightweight) ─── */
interface FloatingPizzaProps {
  position: [number, number, number];
  scale: number;
  rotSpeed: number;
  floatAmp: number;
  floatSpeed: number;
  timeOffset: number;
  opacity: number;
}

function FloatingPizza({
  position,
  scale,
  rotSpeed,
  floatAmp,
  floatSpeed,
  timeOffset,
  opacity,
}: FloatingPizzaProps) {
  const ref = useRef<THREE.Group>(null!);

  useFrame((state, delta) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime() + timeOffset;
    ref.current.rotation.y += delta * rotSpeed;
    ref.current.rotation.z = Math.sin(t * 0.3) * 0.04;
    ref.current.position.y = position[1] + Math.sin(t * floatSpeed) * floatAmp;
  });

  return (
    <group ref={ref} position={position} scale={scale}>
      {/* Crust */}
      <mesh>
        <cylinderGeometry args={[2.2, 2.45, 0.22, 48]} />
        <meshStandardMaterial color="#C07850" roughness={0.88} transparent opacity={opacity} />
      </mesh>
      {/* Sauce */}
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[1.97, 1.97, 0.05, 48]} />
        <meshStandardMaterial color="#A8101C" roughness={0.92} transparent opacity={opacity} emissive="#4A0006" emissiveIntensity={0.15} />
      </mesh>
      {/* Cheese */}
      <mesh position={[0, 0.165, 0]}>
        <cylinderGeometry args={[1.88, 1.88, 0.07, 48]} />
        <meshStandardMaterial color="#F5C840" roughness={0.65} emissive="#D4900A" emissiveIntensity={0.2} transparent opacity={opacity} />
      </mesh>
      {/* 4 pepperoni */}
      {[0, 90, 180, 270].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <mesh key={i} position={[Math.cos(rad) * 1.1, 0.24, Math.sin(rad) * 1.1]}>
            <cylinderGeometry args={[0.25, 0.25, 0.08, 20]} />
            <meshStandardMaterial color="#8A0A1E" roughness={0.75} transparent opacity={opacity} />
          </mesh>
        );
      })}
      {/* 4 basil dots */}
      {[45, 135, 225, 315].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <mesh key={i} position={[Math.cos(rad) * 0.8, 0.24, Math.sin(rad) * 0.8]}>
            <boxGeometry args={[0.22, 0.03, 0.15]} />
            <meshStandardMaterial color="#1A6214" roughness={0.95} transparent opacity={opacity} />
          </mesh>
        );
      })}
    </group>
  );
}

/* ─── Scene: positions / props generated once ─── */
interface SceneProps {
  count: number;
  opacity: number;
}

function BgScene({ count, opacity }: SceneProps) {
  const pizzas = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        position: [
          (Math.random() - 0.5) * 28,
          (Math.random() - 0.5) * 14,
          -4 - Math.random() * 10,
        ] as [number, number, number],
        scale: 0.06 + Math.random() * 0.1,
        rotSpeed: 0.08 + Math.random() * 0.18,
        floatAmp: 0.08 + Math.random() * 0.18,
        floatSpeed: 0.25 + Math.random() * 0.4,
        timeOffset: Math.random() * Math.PI * 2,
        opacity,
      })),
    [count, opacity]
  );

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={3} color="#FFF0C8" />
      <pointLight position={[-5, -3, 2]} intensity={2} color="#C8102E" />
      {pizzas.map((p, i) => (
        <Suspense key={i} fallback={null}>
          <FloatingPizza {...p} />
        </Suspense>
      ))}
    </>
  );
}

/* ─── Public Component ─── */
export default function FloatingPizzaBackground({
  count = 6,
  opacity = 0.09,
}: {
  count?: number;
  opacity?: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
      }}
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 12], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <BgScene count={count} opacity={opacity} />
      </Canvas>
    </div>
  );
}
