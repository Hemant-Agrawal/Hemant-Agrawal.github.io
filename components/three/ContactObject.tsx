"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { BLUE, CYAN, Dust, Glow, HOT, Studio, VIOLET, applyLook, look, pointer } from "./parts";
import { useTheme } from "@/lib/theme";
import type { SceneProps } from "./SceneMount";

const RINGS = [
  { r: 2.25, tube: 0.075, axis: [1, 0.2, 0], speed: 0.22 },
  { r: 1.75, tube: 0.06, axis: [0.1, 1, 0.3], speed: -0.34 },
  { r: 1.3, tube: 0.048, axis: [0.7, 0, 1], speed: 0.5 },
].map((x) => ({ ...x, axis: new THREE.Vector3(...(x.axis as [number, number, number])).normalize() }));

/** A gyroscope: independent rings that stay balanced around one light. */
function Gyroscope({ still }: { still: boolean }) {
  const root = useRef<THREE.Group>(null);
  const rings = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((_, dt) => {
    if (still || !root.current) return;
    const step = Math.min(dt, 0.05);
    rings.current.forEach((m, i) => m?.rotateOnWorldAxis(RINGS[i].axis, RINGS[i].speed * step));
    const k = 1 - Math.exp(-step * 3);
    root.current.rotation.y += (pointer.x * 0.5 - root.current.rotation.y) * k;
    root.current.rotation.x += (-pointer.y * 0.35 - root.current.rotation.x) * k;
  });

  return (
    <group ref={root}>
      <Glow size={6.4} inner={BLUE} outer={VIOLET} strength={look.light ? 0.28 : 0.4} />
      <Glow size={2.4} inner={look.light ? BLUE : HOT} outer={CYAN} strength={look.light ? 0.55 : 0.85} />
      <mesh>
        <icosahedronGeometry args={[0.5, 1]} />
        <meshPhysicalMaterial color="#9db2ff" metalness={0.9} roughness={0.1} iridescence={1} emissive="#2a49d6" emissiveIntensity={0.8} flatShading />
      </mesh>
      {RINGS.map((x, i) => (
        <mesh key={x.r} ref={(m) => { rings.current[i] = m; }} rotation={[0.9 + i * 0.7, 0.5 * i, 0.4]}>
          <torusGeometry args={[x.r, x.tube, 24, 160]} />
          <meshPhysicalMaterial color={i === 1 ? "#e3c08d" : look.light ? "#9fb0e8" : "#cfd8fb"} metalness={1} roughness={0.14} clearcoat={1} />
        </mesh>
      ))}
    </group>
  );
}

export default function ContactObject({ active, still, compact, onReady }: SceneProps) {
  const { light } = useTheme();
  applyLook(light);
  return (
    <Canvas
      key={light ? "light" : "dark"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 8], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
      frameloop={still ? "demand" : active ? "always" : "never"}
      onCreated={onReady}
      style={{ pointerEvents: "none" }}
    >
      <Studio />
      <Dust count={compact ? 40 : 90} spread={[8, 7, 5]} />
      <Gyroscope still={still} />
    </Canvas>
  );
}
