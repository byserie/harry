import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import * as THREE from "three";
import type { PlanetKey } from "./art";

/**
 * Planetas en 3D (three.js) con sombreado "cel" de dibujo animado y contorno negro,
 * para que combinen con el estilo plano. Cámara ortográfica: las posiciones se dan en
 * píxeles del cuadro, igual que el resto de los dibujos.
 */
export type P3 = { k: PlanetKey; x: number; y: number; r: number; spin?: number; tilt?: number; glow?: number; ringTilt?: number };

const TEX = 512;

const rnd = (seed: number) => {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
};

const makeTexture = (k: PlanetKey) => {
  const c = document.createElement("canvas");
  c.width = TEX;
  c.height = TEX / 2;
  const g = c.getContext("2d")!;
  const W = c.width;
  const H = c.height;
  const r = rnd(k.length * 977 + k.charCodeAt(0));
  const bands = (cols: string[], n: number, wobble = 0) => {
    g.fillStyle = cols[0];
    g.fillRect(0, 0, W, H);
    for (let i = 0; i < n; i++) {
      g.fillStyle = cols[i % cols.length];
      const y = (i / n) * H;
      g.beginPath();
      g.moveTo(0, y);
      for (let x = 0; x <= W; x += 16) g.lineTo(x, y + Math.sin(x / 40 + i) * wobble);
      g.lineTo(W, y + H / n + wobble + 3);
      g.lineTo(0, y + H / n + wobble + 3);
      g.fill();
    }
  };
  const blobs = (col: string, n: number, min: number, max: number, a = 1) => {
    g.globalAlpha = a;
    g.fillStyle = col;
    for (let i = 0; i < n; i++) {
      g.beginPath();
      g.ellipse(r() * W, H * 0.15 + r() * H * 0.7, min + r() * (max - min), (min + r() * (max - min)) * 0.6, r() * 3, 0, Math.PI * 2);
      g.fill();
    }
    g.globalAlpha = 1;
  };
  switch (k) {
    case "marte":
      g.fillStyle = "#d0602f";
      g.fillRect(0, 0, W, H);
      blobs("#9a3b1c", 14, 14, 50, 0.7);
      blobs("#e88a55", 10, 10, 34, 0.6);
      g.fillStyle = "#ffffff";
      g.fillRect(0, 0, W, 14);
      g.fillRect(0, H - 10, W, 10);
      break;
    case "mercurio":
      g.fillStyle = "#a3a19d";
      g.fillRect(0, 0, W, H);
      for (let i = 0; i < 60; i++) {
        const x = r() * W;
        const y = r() * H;
        const rr = 4 + r() * 16;
        g.fillStyle = "#77746f";
        g.beginPath();
        g.arc(x, y, rr, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = "#c2c0bb";
        g.beginPath();
        g.arc(x - rr * 0.25, y - rr * 0.25, rr * 0.55, 0, Math.PI * 2);
        g.fill();
      }
      break;
    case "venus":
      bands(["#f3c552", "#f8dd8a", "#e9b23f", "#fbe7a6", "#efbe4c"], 12, 10);
      break;
    case "tierra":
      g.fillStyle = "#2f7de1";
      g.fillRect(0, 0, W, H);
      blobs("#4fb85c", 9, 30, 70);
      blobs("#ffffff", 14, 12, 40, 0.75);
      g.fillStyle = "#ffffff";
      g.fillRect(0, 0, W, 10);
      g.fillRect(0, H - 10, W, 10);
      break;
    case "jupiter":
      bands(["#f2dfc2", "#c98b5a", "#ecd0a8", "#a8582f", "#f0d8b4", "#b8703f", "#e8c9a0"], 14, 5);
      g.fillStyle = "#c4462b";
      g.beginPath();
      g.ellipse(W * 0.62, H * 0.66, 34, 18, 0, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = "#e8735a";
      g.lineWidth = 4;
      g.stroke();
      break;
    case "saturno":
      bands(["#f5e3b5", "#e2c588", "#efd8a0", "#d4b06a", "#f2deb0"], 12, 3);
      break;
    case "urano":
      bands(["#9fe2ea", "#8fd9e3", "#b3ebf0", "#86d2dc"], 6, 2);
      break;
    case "neptuno":
      bands(["#4a74f2", "#3f66e0", "#5a82f7", "#3459d1"], 8, 4);
      g.fillStyle = "#1f2e8c";
      g.beginPath();
      g.ellipse(W * 0.3, H * 0.62, 26, 14, 0, 0, Math.PI * 2);
      g.fill();
      blobs("#dfe8ff", 6, 6, 20, 0.6);
      break;
    case "sol":
      g.fillStyle = "#ffb300";
      g.fillRect(0, 0, W, H);
      blobs("#ffd54a", 30, 8, 30, 0.7);
      blobs("#ff8a00", 18, 6, 22, 0.6);
      break;
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  return t;
};

const ringTexture = (k: PlanetKey, inner: number, outer: number) => {
  // textura cuadrada con anillos concéntricos (la geometría del anillo usa UV planas)
  const N = 512;
  const c = document.createElement("canvas");
  c.width = N;
  c.height = N;
  const g = c.getContext("2d")!;
  const cols = k === "saturno" ? ["#e9d39a", "#cfb071", "#f3e2b4", "#d9bd80", "rgba(0,0,0,0)", "#bfa060", "#e6cf95"] : ["#d7f4f7", "rgba(0,0,0,0)", "#bfe9ee", "rgba(0,0,0,0)"];
  const steps = 28;
  for (let i = steps; i >= 0; i--) {
    const rr = (inner + ((outer - inner) * i) / steps) / outer;
    g.fillStyle = cols[i % cols.length];
    g.beginPath();
    g.arc(N / 2, N / 2, (rr * N) / 2, 0, Math.PI * 2);
    g.fill();
  }
  g.globalCompositeOperation = "destination-out";
  g.beginPath();
  g.arc(N / 2, N / 2, ((inner / outer) * N) / 2, 0, Math.PI * 2);
  g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

let toonMap: THREE.DataTexture | null = null;
const getToon = () => {
  if (toonMap) return toonMap;
  const d = new Uint8Array([70, 70, 70, 255, 160, 160, 160, 255, 255, 255, 255, 255]);
  toonMap = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat);
  toonMap.minFilter = THREE.NearestFilter;
  toonMap.magFilter = THREE.NearestFilter;
  toonMap.needsUpdate = true;
  return toonMap;
};

const GLOW: Record<PlanetKey, string> = { tierra: "#3f8cff", marte: "#ff6a3d", mercurio: "#cfcfcf", urano: "#7fd6e0", neptuno: "#4a74f2", saturno: "#e3c27a", jupiter: "#d9925b", venus: "#f2c14e", sol: "#ffb300" };

const RING_OUT: Partial<Record<PlanetKey, number>> = { saturno: 2.2, urano: 1.8 };

const Planet: React.FC<{ p: P3; t: number; W: number; H: number }> = ({ p, t, W, H }) => {
  const tex = useMemo(() => makeTexture(p.k), [p.k]);
  const rtex = useMemo(() => (RING_OUT[p.k] ? ringTexture(p.k, 1.3, RING_OUT[p.k]!) : null), [p.k]);
  const sun = p.k === "sol";
  const x = p.x - W / 2;
  const y = H / 2 - p.y;
  const tilt = ((p.tilt ?? (p.k === "urano" ? 82 : p.k === "saturno" ? 22 : 12)) * Math.PI) / 180;
  const ringTilt = ((p.ringTilt ?? 72) * Math.PI) / 180;
  const ro = RING_OUT[p.k];
  return (
    <group position={[x, y, 0]}>
      {(p.glow ?? 0) > 0 && (
        <mesh position={[0, 0, -p.r * 2]}>
          <circleGeometry args={[p.r * 1.35, 64]} />
          <meshBasicMaterial color={sun ? "#ffcf40" : GLOW[p.k]} transparent opacity={0.22 * Math.min(1.5, p.glow ?? 0)} />
        </mesh>
      )}
      {sun && (
        <mesh position={[0, 0, -p.r * 2]}>
          <circleGeometry args={[p.r * 1.3, 64]} />
          <meshBasicMaterial color="#ffcf40" transparent opacity={0.35} />
        </mesh>
      )}
      <group rotation={[0, 0, tilt]}>
        {/* contorno (casco invertido) */}
        <mesh scale={1.045}>
          <sphereGeometry args={[p.r, 48, 32]} />
          <meshBasicMaterial color="#1b1b2f" side={THREE.BackSide} />
        </mesh>
        <mesh rotation={[0, t * (p.spin ?? 0.35), 0]}>
          <sphereGeometry args={[p.r, 64, 40]} />
          {sun ? <meshBasicMaterial map={tex} /> : <meshToonMaterial map={tex} gradientMap={getToon()} />}
        </mesh>
        {ro && rtex && (
          <mesh rotation={[ringTilt, 0, 0]}>
            <ringGeometry args={[p.r * 1.3, p.r * ro, 96, 1]} />
            <meshToonMaterial map={rtex} gradientMap={getToon()} side={THREE.DoubleSide} transparent />
          </mesh>
        )}
      </group>
    </group>
  );
};

/** Capa de planetas 3D del tamaño del cuadro. `z`/`fx`/`fy`: el mismo zoom de cámara que las capas SVG. */
export const Planets3D: React.FC<{ W: number; H: number; t: number; planets: P3[]; z?: number; fx?: number; fy?: number }> = ({ W, H, t, planets, z = 1, fx, fy }) => {
  const ox = fx ?? W / 2;
  const oy = fy ?? H / 2;
  return (
    <div style={{ position: "absolute", inset: 0, transformOrigin: `${ox}px ${oy}px`, transform: `scale(${z})` }}>
      <ThreeCanvas width={W} height={H} orthographic camera={{ position: [0, 0, 2000], near: 1, far: 6000, zoom: 1 }} gl={{ antialias: true, alpha: true }} style={{ background: "transparent" }}>
        <ambientLight intensity={1.1} />
        <directionalLight position={[-900, 700, 1200]} intensity={2.4} />
        {planets.map((p, i) => (
          <Planet key={`${p.k}${i}`} p={p} t={t} W={W} H={H} />
        ))}
      </ThreeCanvas>
    </div>
  );
};
