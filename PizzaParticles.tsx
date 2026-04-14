"use client";

/**
 * HeroPizzaScene — the large cinematic 3D pizza in the hero section.
 * Replaces the old Scene/Pizza3D in Hero3D.  Full-quality PBR pizza
 * with steam, glow orbs, and mouse-parallax tilt.
 */

import React, { useRef, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

/* ── Steam particles rising from the pizza ── */
function Steam() {
  const count = 20;
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const data = useRef(
    Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 2.8,
      z: (Math.random() - 0.5) * 2.8,
      yBase: 0.6,
      speed: 0.35 + Math.random() * 0.5,
      offset: Math.random() * Math.PI * 2,
      life: Math.random(),
    }))
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const d = data.current[i];
      d.life += delta * d.speed * 0.22;
      if (d.life > 1) d.life = 0;
      mesh.position.y = d.yBase + d.life * 2.8;
      mesh.position.x = d.x + Math.sin(t * 0.5 + d.offset) * 0.18;
      mesh.position.z = d.z + Math.cos(t * 0.4 + d.offset) * 0.18;
      mesh.scale.setScalar(0.06 + d.life * 0.28);
      const mat = mesh.material as THREE.MeshStandardMaterial;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, (1 - d.life) * 0.28, delta * 2.5);
    });
  });

  return (
    <>
      {data.current.map((d, i) => (
        <mesh
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          position={[d.x, d.yBase, d.z]}
        >
          <sphereGeometry args={[1, 8, 8]} />
          <meshStandardMaterial color="#FFFFFF" transparent opacity={0} roughness={1} />
        </mesh>
      ))}
    </>
  );
}

/* ── Ambient glow orb ── */
function GlowOrb({ position, color }: { position: [number, number, number]; color: string }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state, delta) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.position.y = position[1] + Math.sin(t * 0.45) * 0.35;
    (ref.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
      0.35 + Math.sin(t * 1.4) * 0.12;
  });
  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.9, 24, 24]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.4}
        transparent
        opacity={0.1}
      />
    </mesh>
  );
}

/* ── Floating ingredient helper ── */
function FloatIngredient({
  position, color, radius = 0.2, speed = 1, offset = 0,
}: {
  position: [number, number, number];
  color: string;
  radius?: number;
  speed?: number;
  offset?: number;
}) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state, delta) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.position.y = position[1] + Math.sin(t * speed + offset) * 0.32;
    ref.current.rotation.x += delta * 0.9 * speed;
    ref.current.rotation.z += delta * 0.55 * speed;
  });
  return (
    <mesh ref={ref} position={position} castShadow>
      <dodecahedronGeometry args={[radius, 0]} />
      <meshStandardMaterial
        color={color}
        roughness={0.6}
        metalness={0.2}
        emissive={color}
        emissiveIntensity={0.12}
      />
    </mesh>
  );
}

/* ── Full pizza geometry (high quality) ── */
function CinematicPizza() {
  const groupRef = useRef<THREE.Group>(null!);
  const { pointer } = useThree();

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.18 + pointer.x * 0.25;
    groupRef.current.rotation.x = -0.18 + pointer.y * 0.12;
    groupRef.current.position.y = Math.sin(t * 0.55) * 0.1;
  });

  return (
    <group ref={groupRef}>
      {/* Crust */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[2.22, 2.46, 0.24, 72]} />
        <meshStandardMaterial color="#C07850" roughness={0.87} metalness={0.06} />
      </mesh>
      {/* Crust edge inner shadow */}
      <mesh position={[0, -0.04, 0]}>
        <cylinderGeometry args={[2.45, 2.45, 0.16, 72, 1, true]} />
        <meshStandardMaterial color="#7A3E18" roughness={0.93} side={THREE.BackSide} />
      </mesh>
      {/* Tomato sauce */}
      <mesh position={[0, 0.13, 0]}>
        <cylinderGeometry args={[1.96, 1.96, 0.055, 64]} />
        <meshStandardMaterial color="#A8101C" roughness={0.92} emissive="#5A0008" emissiveIntensity={0.22} />
      </mesh>
      {/* Cheese */}
      <mesh position={[0, 0.17, 0]}>
        <cylinderGeometry args={[1.87, 1.87, 0.075, 64]} />
        <meshStandardMaterial color="#F5C840" roughness={0.62} metalness={0.08} emissive="#D4900A" emissiveIntensity={0.25} />
      </mesh>
      {/* Cheese glow disc */}
      <mesh position={[0, 0.21, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0, 1.9, 64]} />
        <meshStandardMaterial color="#FFDD80" emissive="#FFB800" emissiveIntensity={0.45} transparent opacity={0.18} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      {/* Oil sheen */}
      {[0, 72, 144, 216, 288].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <mesh key={i} position={[Math.cos(rad) * 1.1, 0.25, Math.sin(rad) * 1.1]}>
            <sphereGeometry args={[0.09, 8, 8]} />
            <meshStandardMaterial color="#FFE890" emissive="#FFD060" emissiveIntensity={0.5} transparent opacity={0.55} roughness={0.2} metalness={0.3} />
          </mesh>
        );
      })}
      {/* Pepperoni (8) */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const r = i % 2 === 0 ? 1.16 : 0.7;
        return (
          <group key={i} position={[Math.cos(rad) * r, 0.25, Math.sin(rad) * r]}>
            <mesh>
              <cylinderGeometry args={[0.26, 0.26, 0.08, 32]} />
              <meshStandardMaterial color="#8A0A1E" roughness={0.75} emissive="#500008" emissiveIntensity={0.3} />
            </mesh>
            {[0, 120, 240].map((a, j) => {
              const ar = (a * Math.PI) / 180;
              return (
                <mesh key={j} position={[Math.cos(ar) * 0.13, 0.05, Math.sin(ar) * 0.13]}>
                  <sphereGeometry args={[0.022, 6, 6]} />
                  <meshStandardMaterial color="#5A0004" roughness={1} />
                </mesh>
              );
            })}
          </group>
        );
      })}
      {/* Mushrooms (6) */}
      {[25, 82, 145, 205, 265, 315].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <group key={i} position={[Math.cos(rad) * 1.5, 0.23, Math.sin(rad) * 1.5]}>
            <mesh>
              <cylinderGeometry args={[0.21, 0.24, 0.06, 18]} />
              <meshStandardMaterial color="#7A6045" roughness={0.92} />
            </mesh>
            <mesh position={[0, 0.07, 0]}>
              <sphereGeometry args={[0.17, 12, 8]} />
              <meshStandardMaterial color="#8B7355" roughness={0.88} />
            </mesh>
          </group>
        );
      })}
      {/* Basil leaves (8) */}
      {[18, 58, 100, 148, 195, 240, 285, 330].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const r = i % 3 === 0 ? 0.5 : 1.08;
        return (
          <mesh key={i} position={[Math.cos(rad) * r, 0.26, Math.sin(rad) * r]} rotation={[0, rad + 0.3, 0]}>
            <boxGeometry args={[0.3, 0.035, 0.2]} />
            <meshStandardMaterial color="#1A6214" roughness={0.95} emissive="#0A3808" emissiveIntensity={0.1} />
          </mesh>
        );
      })}
      {/* Crust rim */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.9, 2.22, 72]} />
        <meshStandardMaterial color="#C8891E" roughness={0.9} transparent opacity={0.3} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
    </group>
  );
}

/* ── Full 3D hero scene ── */
function HeroScene() {
  return (
    <>
      {/* Lighting — warm food photography */}
      <ambientLight intensity={0.6} color="#FFF8E8" />
      <pointLight position={[0, 7, 5]} intensity={5} color="#FFF0C0" castShadow />
      <pointLight position={[-6, 2, -3]} intensity={3} color="#C8102E" />
      <pointLight position={[6, 1, -2]} intensity={2} color="#F5C518" />
      <pointLight position={[0, -4, 4]} intensity={2.5} color="#FF6B35" />
      <spotLight position={[0, 12, 0]} intensity={10} angle={0.28} penumbra={0.85} color="#FFE8B0" castShadow />
      {/* Rim light */}
      <pointLight position={[0, -1, -6]} intensity={2.5} color="#C8102E" />

      {/* Glow orbs */}
      <GlowOrb position={[-5, 0.5, -3]} color="#C8102E" />
      <GlowOrb position={[5, -1, -2.5]} color="#F5C518" />

      {/* Steam rising from pizza */}
      <Steam />

      {/* Main pizza, gently floating */}
      <Float speed={1.0} rotationIntensity={0.08} floatIntensity={0.25}>
        <Suspense fallback={null}>
          <CinematicPizza />
        </Suspense>
      </Float>

      {/* Scattered ingredient particles */}
      <FloatIngredient position={[-3.8, 0.6, 0.5]}  color="#F5C518" radius={0.2}  speed={0.9} offset={0}   />
      <FloatIngredient position={[3.8,  0.5, -0.5]} color="#9A0C23" radius={0.18} speed={1.1} offset={1.2} />
      <FloatIngredient position={[-3.4, -1.2, 1.0]} color="#2D5A27" radius={0.15} speed={0.7} offset={2}   />
      <FloatIngredient position={[3.6,  -0.9, 0.8]} color="#D4956A" radius={0.19} speed={1.3} offset={3}   />
      <FloatIngredient position={[0.4,  2.8, -2.4]} color="#C8102E" radius={0.22} speed={0.9} offset={1.5} />
      <FloatIngredient position={[-2.4, -2.4, -1.4]} color="#F0A500" radius={0.16} speed={1.2} offset={4}  />
      <FloatIngredient position={[2.4,  2.6, -2.0]} color="#8B7355" radius={0.14} speed={0.6} offset={2.5} />
    </>
  );
}

export default function HeroPizzaScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.5, 7.5], fov: 44 }}
      dpr={[1, 2]}
      shadows
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent", width: "100%", height: "100%" }}
    >
      <HeroScene />
    </Canvas>
  );
}
