"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Billboard, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

/*
 * Scene colours. The objects keep their identity and change value with the theme;
 * each Canvas is keyed by theme, so everything built from them is rebuilt together.
 */
export const BLUE = new THREE.Color();
export const CYAN = new THREE.Color();
export const VIOLET = new THREE.Color();
/** Centre of a glow: white on dark, deep on light, where white would vanish. */
export const HOT = new THREE.Color();
export const look = { light: false, blending: THREE.AdditiveBlending as THREE.Blending };

export function applyLook(light: boolean) {
  look.light = light;
  look.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
  BLUE.set(light ? "#3d62f0" : "#4668ee");
  CYAN.set(light ? "#2a49d6" : "#93abff");
  VIOLET.set(light ? "#c08a35" : "#d9ac6c");
  HOT.set(light ? "#1c33a8" : "#ffffff");
}

/** Repeatable random numbers, so the scene looks the same on each visit. */
export function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Three coloured softboxes. Built in memory, so no HDR file is downloaded. */
export function Studio() {
  return (
    <>
      <Environment resolution={128} frames={1}>
        <color attach="background" args={[look.light ? "#c9d2ee" : "#05060a"]} />
        <Lightformer form="rect" intensity={7} color="#ffffff" position={[0, 5, 3]} scale={[7, 1.2, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={6} color={look.light ? "#5b7bff" : "#4668ee"} position={[-5, 0, 2]} scale={[2, 7, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={5} color="#e0b270" position={[5, -1, 1]} scale={[2, 6, 1]} target={[0, 0, 0]} />
        <Lightformer form="ring" intensity={4} color="#93abff" position={[2, -4, 3]} scale={2} target={[0, 0, 0]} />
      </Environment>
      <directionalLight position={[3, 5, 4]} intensity={1.4} />
    </>
  );
}

const glowVertex = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const glowFragment = `
  uniform vec3 uInner; uniform vec3 uOuter; uniform float uStrength; varying vec2 vUv;
  void main(){
    float d = length(vUv - 0.5) * 2.0;
    float a = pow(max(0.0, 1.0 - d), 2.6);
    gl_FragColor = vec4(mix(uOuter, uInner, a), a * uStrength);
  }`;

export function Glow({ size, inner = CYAN, outer = BLUE, strength = 1 }: { size: number; inner?: THREE.Color; outer?: THREE.Color; strength?: number }) {
  const uniforms = useMemo(
    () => ({ uInner: { value: inner }, uOuter: { value: outer }, uStrength: { value: strength } }),
    [inner, outer, strength],
  );
  return (
    <Billboard>
      <mesh>
        <planeGeometry args={[size, size]} />
        <shaderMaterial args={[{ uniforms, vertexShader: glowVertex, fragmentShader: glowFragment }]} transparent depthWrite={false} blending={look.blending} />
      </mesh>
    </Billboard>
  );
}

const dustVertex = `
  uniform float uTime; uniform float uDpr; attribute float aSeed; varying float vA;
  void main(){
    vec3 p = position;
    p.y += sin(uTime * 0.18 + aSeed * 40.0) * 0.35;
    p.x += cos(uTime * 0.13 + aSeed * 60.0) * 0.3;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vA = 0.25 + 0.55 * abs(sin(uTime * 0.5 + aSeed * 90.0));
    gl_PointSize = uDpr * (0.6 + aSeed * 1.6) * (14.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }`;
const dustFragment = `
  uniform vec3 uColor; varying float vA;
  void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(uColor, smoothstep(0.5, 0.0, d) * vA); }`;

export function Dust({ count, spread }: { count: number; spread: [number, number, number] }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const [sx, sy, sz] = spread;
  const geometry = useMemo(() => {
    const r = seeded(11);
    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos.set([(r() - 0.5) * sx, (r() - 0.5) * sy, (r() - 0.5) * sz], i * 3);
      seed[i] = r();
    }
    return new THREE.BufferGeometry()
      .setAttribute("position", new THREE.BufferAttribute(pos, 3))
      .setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
  }, [count, sx, sy, sz]);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uDpr: { value: 1 }, uColor: { value: new THREE.Color(look.light ? "#6f82c9" : "#b3bfe8") } }), []);

  useFrame((s) => {
    if (!mat.current) return;
    mat.current.uniforms.uTime.value = s.clock.elapsedTime;
    mat.current.uniforms.uDpr.value = s.viewport.dpr;
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial ref={mat} args={[{ uniforms, vertexShader: dustVertex, fragmentShader: dustFragment }]} transparent depthWrite={false} blending={look.blending} />
    </points>
  );
}

/** Normalised window pointer, readable without re-rendering. */
export const pointer = { x: 0, y: 0 };
if (typeof window !== "undefined") {
  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    },
    { passive: true },
  );
}
