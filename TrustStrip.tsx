"use client";

import React, {
  useRef,
  useEffect,
  useState,
  useCallback,
  Suspense,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import * as THREE from "three";

/* ─────────────────────────────────────────────────────────
   ANIMATION PHASES
   0 = black screen
   1 = pizza fades in + starts spinning slow
   2 = ingredients appear
   3 = camera zooms in
   4 = pizza spins fast (pre-exit)
   5 = fade out → reveal site
───────────────────────────────────────────────────────── */

/* ─── 3D: Realistic Pizza ──────────────────────────── */
function LoaderPizza({
  phase,
  onPhaseComplete,
}: {
  phase: number;
  onPhaseComplete: (nextPhase: number) => void;
}) {
  const groupRef = useRef<THREE.Group>(null!);
  const spinSpeed = useRef(0.3);
  const targetSpeed = useRef(0.3);
  const opacity = useRef(0);
  const targetOpacity = useRef(0);
  const phaseRef = useRef(phase);
  const { camera } = useThree();

  // Sync phase changes
  useEffect(() => {
    phaseRef.current = phase;
    if (phase === 1) {
      targetOpacity.current = 1;
      targetSpeed.current = 0.3;
    } else if (phase === 4) {
      targetSpeed.current = 4.5;
    } else if (phase === 5) {
      targetOpacity.current = 0;
    }
  }, [phase]);

  // Camera initial position
  useEffect(() => {
    camera.position.set(0, 1.2, 9);
    camera.lookAt(0, 0, 0);
  }, [camera]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    // Smoothly lerp spin speed
    spinSpeed.current = THREE.MathUtils.lerp(
      spinSpeed.current,
      targetSpeed.current,
      delta * 1.5
    );

    // Smoothly lerp opacity on group materials
    opacity.current = THREE.MathUtils.lerp(
      opacity.current,
      targetOpacity.current,
      delta * 1.2
    );

    groupRef.current.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        const mat = child.material as THREE.MeshStandardMaterial;
        if (mat && mat.transparent !== undefined) {
          mat.transparent = true;
          mat.opacity = opacity.current;
        }
      }
    });

    // Pizza rotation
    groupRef.current.rotation.y += delta * spinSpeed.current;
    // Subtle floating
    groupRef.current.position.y = Math.sin(t * 0.6) * 0.12;

    // Camera zoom in during phase 3
    if (phaseRef.current === 3) {
      camera.position.z = THREE.MathUtils.lerp(
        camera.position.z,
        5.5,
        delta * 0.5
      );
      camera.position.y = THREE.MathUtils.lerp(
        camera.position.y,
        0.4,
        delta * 0.5
      );
    }
  });

  return (
    <group ref={groupRef}>
      {/* Crust */}
      <mesh receiveShadow castShadow>
        <cylinderGeometry args={[2.2, 2.45, 0.22, 72]} />
        <meshStandardMaterial color="#C4845A" roughness={0.88} metalness={0.05} />
      </mesh>

      {/* Crust Edge Darker */}
      <mesh position={[0, -0.01, 0]}>
        <cylinderGeometry args={[2.45, 2.45, 0.2, 72, 1, true]} />
        <meshStandardMaterial color="#A0603C" roughness={0.9} metalness={0} side={THREE.BackSide} />
      </mesh>

      {/* Tomato Sauce */}
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[1.97, 1.97, 0.05, 64]} />
        <meshStandardMaterial
          color="#B8101E"
          roughness={0.9}
          metalness={0}
          emissive="#6A0010"
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* Cheese */}
      <mesh position={[0, 0.16, 0]}>
        <cylinderGeometry args={[1.88, 1.88, 0.07, 64]} />
        <meshStandardMaterial
          color="#F5C840"
          roughness={0.65}
          metalness={0.08}
          emissive="#D4900A"
          emissiveIntensity={0.18}
        />
      </mesh>

      {/* Cheese glow emissive ring */}
      <mesh position={[0, 0.19, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0, 1.9, 64]} />
        <meshStandardMaterial
          color="#FFDD80"
          emissive="#FFB800"
          emissiveIntensity={0.35}
          transparent
          opacity={0.18}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Pepperoni (8 pieces) */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const r = i % 2 === 0 ? 1.15 : 0.7;
        return (
          <group key={`pep-${i}`} position={[Math.cos(rad) * r, 0.24, Math.sin(rad) * r]}>
            <mesh>
              <cylinderGeometry args={[0.26, 0.26, 0.08, 32]} />
              <meshStandardMaterial
                color="#8A0A1E"
                roughness={0.75}
                emissive="#500008"
                emissiveIntensity={0.3}
              />
            </mesh>
            {/* Pepperoni texture dots */}
            {[0, 120, 240].map((a, j) => {
              const ar = (a * Math.PI) / 180;
              return (
                <mesh key={j} position={[Math.cos(ar) * 0.14, 0.05, Math.sin(ar) * 0.14]}>
                  <sphereGeometry args={[0.025, 6, 6]} />
                  <meshStandardMaterial color="#5A0005" roughness={1} />
                </mesh>
              );
            })}
          </group>
        );
      })}

      {/* Mushrooms (6 pieces) */}
      {[25, 82, 145, 205, 265, 315].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const r = 1.5;
        return (
          <group key={`mush-${i}`} position={[Math.cos(rad) * r, 0.22, Math.sin(rad) * r]}>
            <mesh>
              <cylinderGeometry args={[0.22, 0.25, 0.06, 18]} />
              <meshStandardMaterial color="#7A6345" roughness={0.92} />
            </mesh>
            <mesh position={[0, 0.06, 0]}>
              <sphereGeometry args={[0.18, 12, 8]} />
              <meshStandardMaterial color="#8B7355" roughness={0.88} />
            </mesh>
          </group>
        );
      })}

      {/* Basil leaves (8 pieces) */}
      {[18, 58, 100, 148, 195, 240, 285, 330].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const r = i % 3 === 0 ? 0.55 : 1.1;
        return (
          <mesh
            key={`basil-${i}`}
            position={[Math.cos(rad) * r, 0.25, Math.sin(rad) * r]}
            rotation={[0, rad, 0]}
          >
            <boxGeometry args={[0.28, 0.03, 0.18]} />
            <meshStandardMaterial
              color="#1E6B18"
              roughness={0.95}
              emissive="#0D4008"
              emissiveIntensity={0.1}
            />
          </mesh>
        );
      })}

      {/* Crust highlight ring */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.9, 2.22, 72]} />
        <meshStandardMaterial
          color="#C8891E"
          roughness={0.9}
          transparent
          opacity={0.28}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

/* ─── 3D: Floating Particle ────────────────────────── */
function FloatParticle({
  position,
  color,
  scale = 1,
  speed = 1,
  offset = 0,
  visible,
}: {
  position: [number, number, number];
  color: string;
  scale?: number;
  speed?: number;
  offset?: number;
  visible: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.position.y = position[1] + Math.sin(t * speed + offset) * 0.4;
    meshRef.current.rotation.x += delta * 0.8 * speed;
    meshRef.current.rotation.z += delta * 0.5 * speed;

    const mat = meshRef.current.material as THREE.MeshStandardMaterial;
    mat.opacity = THREE.MathUtils.lerp(mat.opacity, visible ? 1 : 0, delta * 1.5);
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <dodecahedronGeometry args={[0.18, 0]} />
      <meshStandardMaterial
        color={color}
        roughness={0.6}
        metalness={0.2}
        emissive={color}
        emissiveIntensity={0.15}
        transparent
        opacity={0}
      />
    </mesh>
  );
}

/* ─── 3D: Steam Particle System ────────────────────── */
function SteamParticles({ visible }: { visible: boolean }) {
  const count = 24;
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const data = useRef(
    Array.from({ length: count }, (_, i) => ({
      x: (Math.random() - 0.5) * 2.5,
      z: (Math.random() - 0.5) * 2.5,
      yBase: 0.5,
      speed: 0.4 + Math.random() * 0.6,
      offset: Math.random() * Math.PI * 2,
      life: Math.random(),
    }))
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    meshRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const d = data.current[i];
      d.life += delta * d.speed * 0.25;
      if (d.life > 1) d.life = 0;

      mesh.position.y = d.yBase + d.life * 2.5;
      mesh.position.x = d.x + Math.sin(t * 0.5 + d.offset) * 0.15;
      mesh.position.z = d.z + Math.cos(t * 0.5 + d.offset) * 0.15;
      mesh.scale.setScalar(0.08 + d.life * 0.25);

      const mat = mesh.material as THREE.MeshStandardMaterial;
      const targetOp = visible ? (1 - d.life) * 0.35 : 0;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOp, delta * 2);
    });
  });

  return (
    <>
      {data.current.map((d, i) => (
        <mesh
          key={i}
          ref={(el) => {
            meshRefs.current[i] = el;
          }}
          position={[d.x, d.yBase, d.z]}
        >
          <sphereGeometry args={[1, 8, 8]} />
          <meshStandardMaterial
            color="#FFFFFF"
            transparent
            opacity={0}
            roughness={1}
            metalness={0}
          />
        </mesh>
      ))}
    </>
  );
}

/* ─── 3D: Scene ─────────────────────────────────────── */
function LoaderScene({
  phase,
  onPhaseComplete,
}: {
  phase: number;
  onPhaseComplete: (n: number) => void;
}) {
  const ingredientsVisible = phase >= 2;
  const steamVisible = phase >= 1 && phase < 5;

  return (
    <>
      {/* Cinematic dark lighting */}
      <ambientLight intensity={0.4} color="#1a1a2e" />
      <pointLight position={[0, 6, 4]} intensity={5} color="#FFF0C8" castShadow />
      <pointLight position={[-5, 2, -2]} intensity={3} color="#C8102E" />
      <pointLight position={[5, 1, -2]} intensity={2} color="#F5C518" />
      <pointLight position={[0, -3, 3]} intensity={2.5} color="#FF6B35" />
      <spotLight
        position={[0, 10, 0]}
        intensity={8}
        angle={0.3}
        penumbra={0.8}
        color="#FFE8B0"
        castShadow
      />
      {/* Rim light */}
      <pointLight position={[0, -1, -5]} intensity={2} color="#C8102E" />

      {/* Steam */}
      <SteamParticles visible={steamVisible} />

      {/* Main pizza */}
      <Float speed={0.8} rotationIntensity={0.05} floatIntensity={0.15}>
        <Suspense fallback={null}>
          <LoaderPizza phase={phase} onPhaseComplete={onPhaseComplete} />
        </Suspense>
      </Float>

      {/* Floating ingredients – cheese, pepperoni, basil */}
      <FloatParticle position={[-4.2, 0.8, 0.5]} color="#F5C518" scale={1.4} speed={0.8} offset={0} visible={ingredientsVisible} />
      <FloatParticle position={[4.0, 0.5, -0.5]} color="#9A0C23" scale={1.2} speed={1.1} offset={1.2} visible={ingredientsVisible} />
      <FloatParticle position={[-3.5, -1.2, 1.0]} color="#2D5A27" scale={0.9} speed={0.7} offset={2} visible={ingredientsVisible} />
      <FloatParticle position={[3.8, -0.8, 0.8]} color="#D4956A" scale={1.1} speed={1.3} offset={3} visible={ingredientsVisible} />
      <FloatParticle position={[0.5, 3.0, -2.5]} color="#C8102E" scale={1.3} speed={0.9} offset={1.5} visible={ingredientsVisible} />
      <FloatParticle position={[-2.5, -2.5, -1.5]} color="#F0A500" scale={1.0} speed={1.2} offset={4} visible={ingredientsVisible} />
      <FloatParticle position={[2.5, 2.8, -2.0]} color="#8B7355" scale={0.8} speed={0.6} offset={2.5} visible={ingredientsVisible} />
      <FloatParticle position={[-1.0, 3.5, -1.0]} color="#FFDD80" scale={1.1} speed={1.0} offset={0.8} visible={ingredientsVisible} />
    </>
  );
}

/* ─── LOADER TEXT OVERLAY ───────────────────────────── */
const BRAND_LETTERS = ["I", "C", "C", "O"];

function BrandTitle({ phase }: { phase: number }) {
  return (
    <div className="flex items-center gap-1 md:gap-2">
      {BRAND_LETTERS.map((letter, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 30, rotateX: -90 }}
          animate={phase >= 1 ? { opacity: 1, y: 0, rotateX: 0 } : {}}
          transition={{
            duration: 0.6,
            delay: 0.3 + i * 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(3rem, 8vw, 6rem)",
            fontWeight: 900,
            color: "#FFFFFF",
            display: "inline-block",
            textShadow: "0 0 40px rgba(245,197,24,0.6), 0 0 80px rgba(200,16,46,0.3)",
          }}
        >
          {letter}
        </motion.span>
      ))}
    </div>
  );
}

/* ─── LOADING PROGRESS BAR ──────────────────────────── */
function ProgressBar({ phase }: { phase: number }) {
  const progress = Math.min((phase / 4) * 100, 100);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: phase >= 1 ? 1 : 0 }}
      transition={{ duration: 0.5 }}
      className="w-48 md:w-64"
    >
      <div
        style={{
          height: "2px",
          background: "rgba(255,255,255,0.15)",
          borderRadius: "1px",
          overflow: "hidden",
        }}
      >
        <motion.div
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          style={{
            height: "100%",
            background: "linear-gradient(90deg, #C8102E, #F5C518, #C8102E)",
            backgroundSize: "200% 100%",
            animation: "shimmer 2s linear infinite",
            borderRadius: "1px",
          }}
        />
      </div>
      <motion.p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "0.65rem",
          letterSpacing: "0.25em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.45)",
          marginTop: "0.75rem",
          textAlign: "center",
        }}
      >
        {phase < 2
          ? "Preparing your experience..."
          : phase < 3
          ? "Adding fresh ingredients..."
          : phase < 4
          ? "Almost ready..."
          : "Let's eat!"}
      </motion.p>
    </motion.div>
  );
}

/* ─── MAIN PIZZA LOADER ─────────────────────────────── */
export default function PizzaLoader({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [phase, setPhase] = useState(0);
  const [visible, setVisible] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const advance = useCallback((to: number) => {
    setPhase(to);
  }, []);

  useEffect(() => {
    // Phase timeline
    const phases = [
      { delay: 300, next: 1 },   // 0→1: black screen → pizza appears
      { delay: 1400, next: 2 },  // 1→2: ingredients appear
      { delay: 2200, next: 3 },  // 2→3: camera zooms
      { delay: 1800, next: 4 },  // 3→4: speed up
      { delay: 1000, next: 5 },  // 4→5: exit
    ];

    let totalDelay = 0;
    const timers: NodeJS.Timeout[] = [];

    phases.forEach(({ delay, next }) => {
      totalDelay += delay;
      const t = setTimeout(() => {
        setPhase(next);
      }, totalDelay);
      timers.push(t);
    });

    // After phase 5, fade out loader and call onComplete
    const exitTimer = setTimeout(() => {
      setVisible(false);
      setTimeout(onComplete, 800);
    }, totalDelay + 900);
    timers.push(exitTimer);

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="pizza-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "#030303",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          {/* Ambient glow */}
          <motion.div
            animate={{ opacity: phase >= 1 ? 1 : 0 }}
            transition={{ duration: 1.2 }}
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(200,16,46,0.12) 0%, rgba(245,197,24,0.06) 40%, transparent 70%)",
              pointerEvents: "none",
            }}
          />

          {/* Vignette */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 40%, rgba(0,0,0,0.7) 100%)",
              pointerEvents: "none",
              zIndex: 1,
            }}
          />

          {/* 3D Canvas */}
          <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
            <Canvas
              camera={{ position: [0, 1.2, 9], fov: 42 }}
              dpr={[1, 2]}
              shadows
              gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
              style={{ background: "transparent" }}
            >
              <LoaderScene phase={phase} onPhaseComplete={advance} />
            </Canvas>
          </div>

          {/* UI Overlay */}
          <div
            style={{
              position: "absolute",
              bottom: "12%",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 10,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "1.5rem",
            }}
          >
            {/* Brand name */}
            <BrandTitle phase={phase} />

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={phase >= 1 ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "clamp(0.75rem, 1.5vw, 0.9rem)",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "rgba(245,197,24,0.8)",
                textAlign: "center",
              }}
            >
              London&apos;s Legendary Pizza Catering · Since 1999
            </motion.p>

            {/* Progress */}
            <ProgressBar phase={phase} />
          </div>

          {/* Grain texture overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E\")",
              opacity: 0.025,
              pointerEvents: "none",
              zIndex: 5,
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
