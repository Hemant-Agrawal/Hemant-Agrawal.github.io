"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Billboard, Float, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { BLUE, CYAN, Dust, Glow, HOT, Studio, VIOLET, applyLook, look, pointer, seeded } from "./parts";
import { LOGOS, type Logo } from "@/lib/logos";
import { useTheme } from "@/lib/theme";
import type { SceneProps } from "./SceneMount";

const RADIUS = 2;

/** Where the technology bubbles sit around the sphere. */
const AGENT_POS = [
  [2.7, 1.35, 0.7], [-2.5, 1.55, 0.5], [3.05, -0.75, -0.3], [-2.95, -0.45, 0.9],
  [1.15, -2.65, 1.0], [-1.25, -2.4, -0.9], [0.45, 2.85, -0.5],
].map((p) => new THREE.Vector3(...(p as [number, number, number])));
const AGENT_COLORS = [CYAN, VIOLET, BLUE, CYAN, VIOLET, BLUE, CYAN];

const pointVertex = `
  uniform float uTime; uniform float uDpr; attribute float aSeed; varying float vA; varying float vS;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vec3 n = normalize(normalMatrix * normalize(position));
    vA = mix(0.16, 1.0, smoothstep(-0.7, 0.8, n.z));
    vS = aSeed;
    float pulse = 1.0 + 0.45 * sin(uTime * 1.6 + aSeed * 30.0);
    gl_PointSize = uDpr * (6.0 + aSeed * 9.0) * pulse * (9.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }`;
const pointFragment = `
  uniform vec3 uA; uniform vec3 uB; uniform vec3 uHot; varying float vA; varying float vS;
  void main(){
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float core = smoothstep(0.42, 0.2, d); float halo = pow(max(0.0, 1.0 - d), 2.0) * 0.55;
    vec3 c = mix(uA, uB, step(0.62, vS));
    gl_FragColor = vec4(mix(c, uHot, core * 0.75), (core + halo) * vA);
  }`;
const linkVertex = `
  attribute float aT; attribute float aSeed; varying float vT; varying float vS; varying float vA;
  void main(){
    vec3 n = normalize(normalMatrix * normalize(position));
    vA = mix(0.12, 1.0, smoothstep(-0.7, 0.8, n.z)); vT = aT; vS = aSeed;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;
const linkFragment = `
  uniform float uTime; uniform vec3 uA; uniform vec3 uB; varying float vT; varying float vS; varying float vA;
  void main(){
    float head = fract(uTime * (0.12 + vS * 0.16) + vS * 7.0) * 1.6 - 0.3;
    float pulse = smoothstep(0.2, 0.0, abs(vT - head)) * step(0.45, vS);
    gl_FragColor = vec4(mix(uA, uB, pulse), (0.5 + pulse) * vA);
  }`;
const streamVertex = `
  uniform float uTime; uniform float uDpr; attribute vec3 aP1; attribute vec3 aP2; attribute vec3 aColor; attribute vec2 aFlow;
  varying float vA; varying vec3 vC;
  void main(){
    float t = fract(aFlow.x + uTime * aFlow.y);
    vec3 p = mix(mix(position, aP1, t), mix(aP1, aP2, t), t);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vA = sin(t * 3.14159); vC = aColor;
    gl_PointSize = uDpr * 5.0 * (9.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }`;
const streamFragment = `
  uniform vec3 uHot; varying float vA; varying vec3 vC;
  void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(mix(vC, uHot, 0.35), pow(max(0.0, 1.0 - d), 1.6) * vA); }`;
const shellVertex = `
  varying vec3 vN; varying vec3 vV;
  void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`;
const shellFragment = `
  uniform vec3 uA; uniform vec3 uB; varying vec3 vN; varying vec3 vV;
  void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 3.2); gl_FragColor = vec4(mix(uA, uB, vN.y * 0.5 + 0.5), f * 0.42); }`;

const additive = () => ({ transparent: true, depthWrite: false, blending: look.blending });

function useClockUniforms(extra: Record<string, { value: unknown }> = {}) {
  // Uniform objects must keep their identity for the lifetime of the material.
  const [uniforms] = useState(() => ({ uTime: { value: 0 }, uDpr: { value: 1 }, uA: { value: BLUE }, uB: { value: CYAN }, uHot: { value: HOT }, ...extra }));
  useFrame((s) => {
    uniforms.uTime.value = s.clock.elapsedTime;
    uniforms.uDpr.value = s.viewport.dpr;
  });
  return uniforms;
}

function Network({ count }: { count: number }) {
  const uniforms = useClockUniforms();
  const { nodes, links } = useMemo(() => {
    const r = seeded(4);
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const a = i * 2.399963;
      const q = Math.sqrt(1 - y * y);
      pts.push(new THREE.Vector3(Math.cos(a) * q, y, Math.sin(a) * q).multiplyScalar(RADIUS * (0.95 + r() * 0.1)));
    }
    const nodes = new THREE.BufferGeometry().setFromPoints(pts);
    nodes.setAttribute("aSeed", new THREE.Float32BufferAttribute(pts.map(() => r()), 1));

    const pos: number[] = [], t: number[] = [], seed: number[] = [];
    const seen = new Set<string>();
    pts.forEach((p, i) => {
      pts
        .map((q, j) => ({ j, d: p.distanceTo(q) }))
        .sort((a, b) => a.d - b.d)
        .slice(1, 5)
        .forEach(({ j }) => {
          const key = i < j ? `${i}-${j}` : `${j}-${i}`;
          if (seen.has(key)) return;
          seen.add(key);
          const s = r();
          pos.push(...p.toArray(), ...pts[j].toArray());
          t.push(0, 1);
          seed.push(s, s);
        });
    });
    const links = new THREE.BufferGeometry();
    links.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    links.setAttribute("aT", new THREE.Float32BufferAttribute(t, 1));
    links.setAttribute("aSeed", new THREE.Float32BufferAttribute(seed, 1));
    return { nodes, links };
  }, [count]);

  return (
    <>
      <points geometry={nodes}>
        <shaderMaterial args={[{ uniforms, vertexShader: pointVertex, fragmentShader: pointFragment }]} {...additive()} />
      </points>
      <lineSegments geometry={links}>
        <shaderMaterial args={[{ uniforms, vertexShader: linkVertex, fragmentShader: linkFragment }]} {...additive()} />
      </lineSegments>
      <mesh scale={RADIUS * 1.03}>
        <sphereGeometry args={[1, 48, 32]} />
        <shaderMaterial args={[{ uniforms, vertexShader: shellVertex, fragmentShader: shellFragment }]} {...additive()} />
      </mesh>
    </>
  );
}

/** Particles travelling along curves between the core and each agent, in both directions. */
function Streams({ perAgent }: { perAgent: number }) {
  const uniforms = useClockUniforms();
  const { points, curves } = useMemo(() => {
    const r = seeded(9);
    const p0: number[] = [], p1: number[] = [], p2: number[] = [], col: number[] = [], flow: number[] = [], line: number[] = [];
    AGENT_POS.forEach((agent, i) => {
      const next = AGENT_POS[(i + 2) % AGENT_POS.length];
      const paths = [
        { a: new THREE.Vector3(), b: agent, bend: 0.55 },
        { a: agent, b: next, bend: 1.35 },
      ];
      paths.forEach(({ a, b, bend }, k) => {
        const mid = a.clone().add(b).multiplyScalar(0.5);
        const ctrl = k === 0
          ? mid.add(new THREE.Vector3(-agent.y, agent.x, agent.z).multiplyScalar(bend * 0.5))
          : mid.setLength(Math.max(mid.length(), 1.6) * bend * 1.3);
        for (let n = 0; n < (k === 0 ? perAgent : Math.ceil(perAgent / 2)); n++) {
          const back = k === 0 && n % 3 === 0;
          p0.push(...(back ? b : a).toArray());
          p1.push(...ctrl.toArray());
          p2.push(...(back ? a : b).toArray());
          col.push(...AGENT_COLORS[i].toArray());
          flow.push(r(), 0.09 + r() * 0.13);
        }
        const c = new THREE.QuadraticBezierCurve3(a.clone(), ctrl, b.clone()).getPoints(28);
        for (let n = 0; n < 28; n++) line.push(...c[n].toArray(), ...c[n + 1].toArray());
      });
    });
    const points = new THREE.BufferGeometry();
    points.setAttribute("position", new THREE.Float32BufferAttribute(p0, 3));
    points.setAttribute("aP1", new THREE.Float32BufferAttribute(p1, 3));
    points.setAttribute("aP2", new THREE.Float32BufferAttribute(p2, 3));
    points.setAttribute("aColor", new THREE.Float32BufferAttribute(col, 3));
    points.setAttribute("aFlow", new THREE.Float32BufferAttribute(flow, 2));
    const curves = new THREE.BufferGeometry();
    curves.setAttribute("position", new THREE.Float32BufferAttribute(line, 3));
    return { points, curves };
  }, [perAgent]);

  return (
    <>
      <points geometry={points} frustumCulled={false}>
        <shaderMaterial args={[{ uniforms, vertexShader: streamVertex, fragmentShader: streamFragment }]} {...additive()} />
      </points>
      <lineSegments geometry={curves}>
        <lineBasicMaterial color={BLUE} opacity={look.light ? 0.3 : 0.24} {...additive()} />
      </lineSegments>
    </>
  );
}

/** Pale marks turn dark on a light page, the rest deepen a little. */
function markColor(color: string) {
  if (!look.light) return color;
  if (color === "#f5f7fa") return "#12141b";
  return `#${new THREE.Color(color).multiplyScalar(0.5).getHexString()}`;
}

/** A glass bubble with one technology mark inside. */
function drawBubble(logo: Logo) {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const r = size / 2;
  g.beginPath(); g.arc(r, r, r - 5, 0, Math.PI * 2);
  const glass = g.createRadialGradient(r * 0.7, r * 0.55, 8, r, r, r);
  const stops = look.light ? ["#ffffff", "#f7f8fd", "#dfe5f7"] : ["#2a2f3f", "#13151b", "#262c40"];
  stops.forEach((s, i) => glass.addColorStop([0, 0.7, 1][i], s));
  const ink = markColor(logo.color);
  g.fillStyle = glass; g.fill();
  g.strokeStyle = ink; g.lineWidth = 4; g.stroke();
  g.beginPath(); g.arc(r, r, r - 20, Math.PI * 1.12, Math.PI * 1.58);
  g.strokeStyle = "rgba(255,255,255,0.4)"; g.lineWidth = 6; g.lineCap = "round"; g.stroke();
  const mark = size * 0.46;
  g.translate(r - mark / 2, r - mark / 2);
  g.scale(mark / 24, mark / 24);
  g.fillStyle = ink;
  g.fill(new Path2D(logo.d), "evenodd");
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function LogoBubble({ logo, position }: { logo: Logo; position: THREE.Vector3 }) {
  const map = useMemo(() => drawBubble(logo), [logo]);
  const color = useMemo(() => new THREE.Color(markColor(logo.color)), [logo]);
  return (
    <group position={position}>
      <Glow size={1.9} inner={color} outer={color} strength={look.light ? 0.2 : 0.34} />
      <Billboard>
        <mesh renderOrder={3}>
          <planeGeometry args={[0.92, 0.92]} />
          <meshBasicMaterial map={map} transparent alphaTest={0.02} toneMapped={false} />
        </mesh>
      </Billboard>
    </group>
  );
}

const HERO_LOGOS = LOGOS.filter((l) => l.ai).slice(0, AGENT_POS.length);

/** Small linked solids drifting around the system. */
function Structures({ count }: { count: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const { items, lines } = useMemo(() => {
    const r = seeded(21);
    const items = Array.from({ length: count }, () => {
      const a = r() * Math.PI * 2, y = (r() - 0.5) * 5.4, d = 3.7 + r() * 1.2;
      return { p: new THREE.Vector3(Math.cos(a) * d, y, Math.sin(a) * d - 0.8), s: 0.05 + r() * 0.1, v: 0.2 + r() * 0.5 };
    });
    const pos: number[] = [];
    items.forEach((a, i) => {
      const near = items.slice(i + 1).sort((m, n) => a.p.distanceTo(m.p) - a.p.distanceTo(n.p))[0];
      if (near && a.p.distanceTo(near.p) < 2.6) pos.push(...a.p.toArray(), ...near.p.toArray());
    });
    const lines = new THREE.BufferGeometry();
    lines.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    return { items, lines };
  }, [count]);

  const o = useMemo(() => new THREE.Object3D(), []);
  const place = (t: number) => {
    if (!mesh.current) return;
    items.forEach((it, i) => {
      o.position.copy(it.p);
      o.rotation.set(t * it.v, t * it.v * 0.7, i);
      o.scale.setScalar(it.s);
      o.updateMatrix();
      mesh.current!.setMatrixAt(i, o.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  };
  useLayoutEffect(() => place(0));
  useFrame((s) => place(s.clock.elapsedTime));

  return (
    <>
      <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color={look.light ? "#d9b271" : "#e6cfa6"} metalness={0.85} roughness={0.28} emissive={look.light ? "#5b3d10" : "#6b4d22"} emissiveIntensity={0.45} flatShading />
      </instancedMesh>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color={VIOLET} opacity={look.light ? 0.5 : 0.28} {...additive()} />
      </lineSegments>
    </>
  );
}

type PanelKind = "graph" | "chart" | "code";

/** Interface sketches with no text, so nothing on them can be read as a real metric. */
function drawPanel(kind: PanelKind) {
  const w = 512, h = 320;
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const g = c.getContext("2d")!;
  const accent = look.light ? "#2a49d6" : "#93abff", gold = look.light ? "#c08a35" : "#e3c08d", faint = look.light ? "rgba(18,20,27,0.28)" : "rgba(243,242,238,0.42)";
  g.beginPath(); g.roundRect(6, 6, w - 12, h - 12, 30);
  const bg = g.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, look.light ? "rgba(255,255,255,0.95)" : "rgba(86,117,245,0.28)"); bg.addColorStop(1, look.light ? "rgba(226,232,250,0.9)" : "rgba(227,192,141,0.10)");
  g.fillStyle = bg; g.fill();
  g.strokeStyle = look.light ? "rgba(42,73,214,0.35)" : "rgba(180,195,255,0.6)"; g.lineWidth = 2.5; g.stroke();
  g.fillStyle = accent; g.beginPath(); g.arc(42, 44, 7, 0, 7); g.fill();
  g.fillStyle = faint; g.fillRect(62, 39, 120, 9);
  if (kind === "chart") {
    const v = [0.35, 0.5, 0.42, 0.66, 0.58, 0.8, 0.74, 0.95];
    v.forEach((y, i) => { g.fillStyle = `rgba(${look.light ? "61,98,240" : "110,138,250"},${0.35 + y * 0.5})`; g.fillRect(44 + i * 54, 280 - y * 180, 32, y * 180); });
    g.strokeStyle = gold; g.lineWidth = 4; g.beginPath();
    v.forEach((y, i) => g.lineTo(60 + i * 54, 262 - y * 180)); g.stroke();
  } else if (kind === "code") {
    [[0, 150], [1, 230], [1, 180], [2, 250], [2, 130], [1, 90], [0, 60]].forEach(([ind, len], i) => {
      g.fillStyle = [accent, faint, gold][i % 3];
      g.fillRect(44 + ind * 34, 84 + i * 30, len, 10);
    });
  } else {
    const n = [[80, 180], [210, 110], [210, 250], [340, 180], [450, 110], [450, 250]];
    g.strokeStyle = faint; g.lineWidth = 3;
    [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5]].forEach(([a, b]) => { g.beginPath(); g.moveTo(n[a][0], n[a][1]); g.lineTo(n[b][0], n[b][1]); g.stroke(); });
    n.forEach(([x, y], i) => { g.fillStyle = i === 3 ? accent : gold; g.beginPath(); g.arc(x, y, i === 3 ? 22 : 14, 0, 7); g.fill(); });
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function Panel({ kind, position, rotation, scale = 1 }: { kind: PanelKind; position: [number, number, number]; rotation: [number, number, number]; scale?: number }) {
  const map = useMemo(() => drawPanel(kind), [kind]);
  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.5}>
      <mesh position={position} rotation={rotation} scale={scale} renderOrder={2}>
        <planeGeometry args={[1.6, 1]} />
        <meshBasicMaterial map={map} transparent opacity={0.9} depthWrite={false} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
    </Float>
  );
}

function System({ compact, still }: { compact: boolean; still: boolean }) {
  const rig = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const light = useRef<THREE.PointLight>(null);
  const viewport = useThree((s) => s.viewport);
  const x = compact ? 0 : viewport.width * 0.235;
  const base = compact ? Math.min(0.82, viewport.width / 7.2) : Math.min(1, viewport.width / 14.6);

  useFrame((s, dt) => {
    if (!rig.current || !spin.current || still) return;
    const t = s.clock.elapsedTime;
    const scroll = Math.min(1, window.scrollY / window.innerHeight);
    const k = 1 - Math.exp(-dt * 3.2);
    rig.current.rotation.y += (pointer.x * 0.38 - rig.current.rotation.y) * k;
    rig.current.rotation.x += (-pointer.y * 0.24 + scroll * 0.5 - rig.current.rotation.x) * k;
    rig.current.position.y = compact ? 0 : scroll * 1.1;
    rig.current.scale.setScalar(base * (1 + scroll * 0.18));
    spin.current.rotation.y = t * 0.07 + scroll * 0.9;
    if (core.current) { core.current.rotation.set(t * 0.2, t * 0.27, 0); }
    light.current?.position.set(pointer.x * 4, pointer.y * 3, 3.4);
  });

  return (
    <group position={[x, 0, 0]}>
      <group ref={rig} scale={base}>
        <pointLight ref={light} position={[2, 2, 3.4]} color="#b9c8ff" intensity={16} distance={9} />
        <Glow size={7.6} inner={BLUE} outer={VIOLET} strength={0.36} />
        <Glow size={2.7} inner={look.light ? BLUE : HOT} outer={CYAN} strength={look.light ? 0.5 : 0.7} />
        <mesh ref={core}>
          <icosahedronGeometry args={[0.72, 1]} />
          <meshPhysicalMaterial color="#9db2ff" metalness={0.95} roughness={0.12} emissive={look.light ? "#2a49d6" : "#1d2f7a"} emissiveIntensity={0.7} iridescence={1} iridescenceIOR={1.6} flatShading />
        </mesh>
        <group ref={spin}>
          <Network count={compact ? 70 : 120} />
          <Streams perAgent={compact ? 9 : 18} />
          {HERO_LOGOS.map((l, i) => <LogoBubble key={l.id} logo={l} position={AGENT_POS[i]} />)}
          <Structures count={compact ? 8 : 18} />
        </group>
        <Panel kind="graph" position={[-2.15, 2.3, 0.9]} rotation={[0.05, 0.45, 0.03]} scale={0.95} />
        <Panel kind="chart" position={[2.05, 2.35, 0.6]} rotation={[0.05, -0.45, -0.03]} scale={0.95} />
        {!compact && <Panel kind="code" position={[1.75, -2.15, 1.5]} rotation={[-0.08, -0.4, 0.04]} scale={1} />}
      </group>
    </group>
  );
}

export default function HeroCore({ active, still, compact, onReady }: SceneProps) {
  const [dpr, setDpr] = useState(compact ? 1.5 : 1.75);
  const { light } = useTheme();
  applyLook(light);
  return (
    <Canvas
      key={light ? "light" : "dark"}
      dpr={[1, dpr]}
      camera={{ position: [0, 0, 11], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={still ? "demand" : active ? "always" : "never"}
      onCreated={onReady}
      style={{ pointerEvents: "none" }}
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} />
      <Studio />
      <Dust count={compact ? 120 : 320} spread={[20, 12, 9]} />
      <System compact={compact} still={still} />
    </Canvas>
  );
}
