"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "@/lib/theme/store";
import { getPalette } from "@/lib/theme/tokens";

function rgbToHex(rgb: string) {
  const [r, g, b] = rgb.split(" ").map(Number);
  return new THREE.Color(r / 255, g / 255, b / 255);
}

function Particles({ count, color }: { count: number; color: THREE.Color }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.6 + Math.random() * 2.6, t = Math.random() * Math.PI * 2, p = Math.acos(2 * Math.random() - 1);
      arr.set([r * Math.sin(p) * Math.cos(t), r * Math.sin(p) * Math.sin(t) * 0.8, r * Math.cos(p)], i * 3);
    }
    return arr;
  }, [count]);
  useFrame((_, dt) => { if (ref.current) { ref.current.rotation.y += dt * 0.025; ref.current.rotation.x += dt * 0.008; } });
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
      <pointsMaterial size={0.035} color={color} transparent opacity={0.75} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function Sculpture({ accent, glow }: { accent: THREE.Color; glow: THREE.Color }) {
  const group = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const ringC = useRef<THREE.Mesh>(null);
  useFrame((state, dt) => {
    const g = group.current; if (!g) return;
    // Smooth pointer response (kept subtle) on top of slow ambient rotation.
    g.rotation.y += dt * 0.18;
    g.rotation.x += (state.pointer.y * 0.25 - g.rotation.x) * Math.min(1, dt * 2);
    g.position.x += (state.pointer.x * 0.25 - g.position.x) * Math.min(1, dt * 2);
    g.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.08;
    if (ringA.current) ringA.current.rotation.z += dt * 0.35;
    if (ringB.current) ringB.current.rotation.x += dt * 0.28;
    if (ringC.current) ringC.current.rotation.y -= dt * 0.22;
  });
  const metal = { metalness: 0.85, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 1.2 } as const;
  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[0.95, 3]} />
        <meshPhysicalMaterial color={accent} {...metal} emissive={glow} emissiveIntensity={0.18} />
      </mesh>
      {/* Medical cross, inset in the core */}
      <mesh><boxGeometry args={[1.5, 0.34, 0.34]} /><meshPhysicalMaterial color="#ffffff" roughness={0.25} metalness={0.2} emissive={glow} emissiveIntensity={0.5} /></mesh>
      <mesh><boxGeometry args={[0.34, 1.5, 0.34]} /><meshPhysicalMaterial color="#ffffff" roughness={0.25} metalness={0.2} emissive={glow} emissiveIntensity={0.5} /></mesh>
      <mesh ref={ringA} rotation={[Math.PI / 2.3, 0, 0]}><torusGeometry args={[1.75, 0.035, 24, 160]} /><meshPhysicalMaterial color={accent} {...metal} emissive={glow} emissiveIntensity={0.5} /></mesh>
      <mesh ref={ringB} rotation={[0.4, 0.8, 0]}><torusGeometry args={[2.15, 0.028, 24, 160]} /><meshPhysicalMaterial color="#ffffff" {...metal} emissive={glow} emissiveIntensity={0.25} /></mesh>
      <mesh ref={ringC} rotation={[1.2, 0, 0.6]}><torusGeometry args={[2.55, 0.02, 24, 160]} /><meshPhysicalMaterial color={accent} {...metal} /></mesh>
    </group>
  );
}

export default function HeroScene({ visible, small, onReady }: { visible: boolean; small: boolean; onReady: () => void }) {
  const { mood } = useTheme();
  const p = getPalette(mood, "dark");
  const accent = useMemo(() => new THREE.Color(p.accent), [p.accent]);
  const glow = useMemo(() => rgbToHex(p.glow), [p.glow]);
  return (
    <Canvas
      frameloop={visible ? "always" : "never"}
      dpr={[1, small ? 1.25 : 1.75]}
      camera={{ position: [0, 0, 6.4], fov: 38 }}
      gl={{ antialias: !small, alpha: true, powerPreference: "high-performance" }}
      onCreated={() => onReady()}
      aria-hidden="true"
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 3, 4]} intensity={40} color={glow} />
      <pointLight position={[-4, -2, 3]} intensity={18} color={accent} />
      {/* Procedural studio lighting: no external HDR download. */}
      <Environment resolution={64}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 2]} scale={[8, 2, 1]} color={glow} />
        <Lightformer form="rect" intensity={1.6} position={[-5, 0, 2]} scale={[2, 6, 1]} color="#ffffff" />
        <Lightformer form="ring" intensity={2} position={[4, -2, 3]} scale={3} color={accent} />
      </Environment>
      <Sculpture accent={accent} glow={glow} />
      <Particles count={small ? 70 : 220} color={glow} />
    </Canvas>
  );
}
