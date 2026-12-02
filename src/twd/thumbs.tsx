import React from "react";
import { AbsoluteFill } from "remotion";
import { Figure } from "../characters/Figure";
import { POSES, PoseName } from "../lib/pose";
import { FONT } from "../lib/font";
import type { CharId } from "../characters/cast";
import type { Expression } from "../characters/Stickman";
import { Atlanta, Campamento, HospitalPasillo, Tanque } from "./sets";
import { Asilo, Azotea, Bosque, CDCFuera, Explosion, Horda, Laboratorio } from "./sets2";

const stroke = (w: number) => ({ WebkitTextStroke: `${w}px #0a0a10`, paintOrder: "stroke fill" as const });
type Who = { who: CharId; pose: PoseName; expr: Expression };
const BG: Record<string, React.FC> = {
  hospital: () => <HospitalPasillo t={1} hands={1} />,
  tanque: () => <Atlanta t={1} horde={1} tank />,
  azotea: () => <Azotea t={1} cuffs={1} saw />,
  campamento: () => <Campamento t={1} night />,
  asilo: () => <Asilo t={1} />,
  bosque: () => <Bosque t={1} />,
  cdc: () => <CDCFuera t={1} light={0.6} door={0.6} />,
  lab: () => <Laboratorio t={1} brain={1} spark={1} />,
  boom: () => <Explosion t={1} k={1} />,
  tanqueIn: () => <Tanque t={1} radio={1} />,
};
void Horda;

export type TwdCover = { cap: string; l1: string; l2: string; c1?: string; emoji?: string; bg: keyof typeof BG; a: Who; b: Who };

export const PortadaTWD: React.FC<{ d: TwdCover }> = ({ d }) => {
  const Bg = BG[d.bg];
  return (
    <AbsoluteFill style={{ background: "#0a0a10", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, filter: "saturate(1.1) contrast(1.1)" }}>
        <Bg />
      </div>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 30%, rgba(0,0,10,0.8) 100%)" }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <Figure who={d.a.who} x={330} y={1720} scale={2.8} facing={1} pose={POSES[d.a.pose](8)} expression={d.a.expr} showName={false} />
        <Figure who={d.b.who} x={770} y={1720} scale={2.8} facing={-1} pose={POSES[d.b.pose](14)} expression={d.b.expr} showName={false} />
      </svg>
      <div style={{ position: "absolute", left: 40, top: 60, background: "#c8102e", color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 56, padding: "10px 30px", borderRadius: 24, border: "6px solid #0a0a10", rotate: "-4deg" }}>T1 · {d.cap}</div>
      <div style={{ position: "absolute", right: 40, top: 76, color: "#e8e8e8", fontFamily: FONT, fontWeight: 700, fontSize: 40, ...stroke(10), letterSpacing: 2 }}>THE WALKING DEAD</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 240, textAlign: "center", fontFamily: FONT, fontWeight: 700, lineHeight: 0.98, padding: "0 50px" }}>
        <div style={{ fontSize: 112, color: d.c1 ?? "#ffe14d", ...stroke(16), rotate: "-3deg" }}>{d.l1}</div>
        <div style={{ marginTop: 26, display: "inline-block", fontSize: 58, color: "#0a0a10", background: "#fff", border: "7px solid #0a0a10", borderRadius: 26, padding: "8px 30px", rotate: "2deg" }}>{d.l2}</div>
      </div>
      {d.emoji ? <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", fontSize: 150 }}>{d.emoji}</div> : null}
    </AbsoluteFill>
  );
};

export const TWD_COVERS: TwdCover[] = [
  { cap: "CAP 1", l1: "DESPERTÓ DEL COMA", l2: "y el mundo se ACABÓ 🧟", c1: "#ff4a4a", bg: "hospital", a: { who: "rickbata", pose: "surprised", expr: "surprise" }, b: { who: "zombi1", pose: "point", expr: "anger" } },
  { cap: "CAP 2", l1: "DISFRAZADO DE MUERTO", l2: "para escapar 🤢", c1: "#7dff9a", bg: "tanque", a: { who: "rick", pose: "hold", expr: "focus" }, b: { who: "glenn", pose: "cower", expr: "sadness" } },
  { cap: "CAP 3", l1: "CON SU MEJOR AMIGO", l2: "Lori y Shane 💔", c1: "#ff7ab0", bg: "campamento", a: { who: "lori", pose: "sad", expr: "sadness" }, b: { who: "shane", pose: "crossed", expr: "focus" } },
  { cap: "CAP 4", l1: "LOS VATOS", l2: "cuidaban abuelitos 👵", c1: "#ffb03a", bg: "asilo", a: { who: "rick", pose: "armsUp", expr: "surprise" }, b: { who: "vato", pose: "point", expr: "anger" } },
  { cap: "CAP 5", l1: "LE APUNTÓ POR LA ESPALDA", l2: "su mejor amigo 🎯", c1: "#ff4a4a", bg: "bosque", a: { who: "rick", pose: "stand", expr: "neutral" }, b: { who: "shane", pose: "point", expr: "anger" } },
  { cap: "CAP 6", l1: "CUENTA REGRESIVA", l2: "para EXPLOTAR 💥", c1: "#ffb03a", bg: "lab", a: { who: "jenner", pose: "point", expr: "sadness" }, b: { who: "rick", pose: "surprised", expr: "surprise" } },
];

/** Miniatura 1280x720 del video largo con toda la temporada. */
export const MiniaturaTWDT1: React.FC = () => (
  <AbsoluteFill style={{ background: "#0a0a10", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -60, top: -560, width: 1080, height: 1920, scale: "1.25", transformOrigin: "0 0", filter: "saturate(1.15) contrast(1.1)" }}>
      <Atlanta t={1} horde={1} tank />
    </div>
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(10,10,16,0.95) 0%, rgba(10,10,16,0.6) 45%, rgba(10,10,16,0) 75%)" }} />
    <div style={{ position: "absolute", left: 520, top: -360, width: 1080, height: 1920, scale: "0.72", transformOrigin: "0 0" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <Figure who="shane" x={300} y={1500} scale={2.3} facing={1} pose={POSES.crossed(4)} expression="focus" showName={false} />
        <Figure who="rick" x={620} y={1500} scale={2.6} facing={-1} pose={POSES.point(8)} expression="anger" showName={false} />
        <Figure who="zombi1" x={960} y={1500} scale={2.3} facing={-1} pose={POSES.point(12)} expression="anger" showName={false} />
      </svg>
    </div>
    <div style={{ position: "absolute", left: 30, top: 34, fontFamily: FONT, fontWeight: 700, lineHeight: 0.92 }}>
      <div style={{ fontSize: 58, color: "#e8e8e8", ...stroke(12), letterSpacing: 3 }}>THE WALKING DEAD</div>
      <div style={{ fontSize: 150, color: "#ff3a3a", ...stroke(20), rotate: "-3deg", marginTop: 6 }}>TEMPORADA 1</div>
      <div style={{ fontSize: 96, color: "#ffe14d", ...stroke(16), rotate: "-3deg" }}>COMPLETA</div>
      <div style={{ marginTop: 22, display: "inline-block", fontSize: 44, color: "#0a0a10", background: "#fff", border: "6px solid #0a0a10", borderRadius: 22, padding: "6px 24px", rotate: "2deg" }}>resumida y comentada 🧟</div>
    </div>
  </AbsoluteFill>
);

/** Tarjeta de capítulo 2560x1440 para el video largo de la temporada. */
const CAP_TITLES = ["Despertó en el fin del mundo", "Disfrazados de muertos", "La mano en la azotea", "Los vatos", "Fuego", "TS-19"];
export const TarjetaCapTWD: React.FC<{ i: number }> = ({ i }) => {
  const Bg = BG[TWD_COVERS[i].bg];
  return (
    <AbsoluteFill style={{ background: "#0a0a10", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: -1400, width: 1080, height: 1920, scale: "2.4", transformOrigin: "0 0", filter: "blur(6px) brightness(0.45) saturate(1.1)" }}>
        <Bg />
      </div>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 700, textAlign: "center" }}>
        <div style={{ fontSize: 90, color: "#e8e8e8", ...stroke(16), letterSpacing: 6 }}>THE WALKING DEAD · TEMPORADA 1</div>
        <div style={{ marginTop: 30, fontSize: 300, lineHeight: 1, color: "#ff3a3a", ...stroke(30), rotate: "-3deg" }}>CAPÍTULO {i + 1}</div>
        <div style={{ marginTop: 50, display: "inline-block", fontSize: 120, color: "#0a0a10", background: "#ffe14d", border: "12px solid #0a0a10", borderRadius: 50, padding: "14px 60px", rotate: "2deg" }}>{CAP_TITLES[i]}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
