import React from "react";
import { AbsoluteFill } from "remotion";
import { Figure } from "../characters/Figure";
import { POSES, PoseName } from "../lib/pose";
import { FONT } from "../lib/font";
import type { Expression } from "../characters/Stickman";
import type { CharId } from "../characters/cast";
import { Bodega, Colonia, Fiscalia, Garage, MapaCocheras } from "./world3";

const stroke = (w: number) => ({ WebkitTextStroke: `${w}px #121220`, paintOrder: "stroke fill" as const });
const Vig = () => <AbsoluteFill style={{ background: "radial-gradient(ellipse at 55% 55%, rgba(0,0,0,0) 35%, rgba(0,0,15,0.75) 100%)" }} />;

// ---------------------------------------------------------------- miniatura del largo (1280x720)
export const MiniaturaGuero2: React.FC = () => (
  <AbsoluteFill style={{ background: "#0a0c16", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -60, top: -560, width: 1080, height: 1920, scale: "1.2", transformOrigin: "0 0", filter: "saturate(1.2)" }}>
      <Garage t={1} car tarp={1} door={0.3} />
    </div>
    <div style={{ position: "absolute", left: 560, top: 250, width: 1920, height: 1080, scale: "0.36", transformOrigin: "0 0", rotate: "3deg" }}>
      <MapaCocheras t={1} k={1} dots={700} zoom={1} label="🔴 MILES DE COCHERAS" />
    </div>
    <Vig />
    <div style={{ position: "absolute", left: 440, top: -330, width: 1080, height: 1920, scale: "0.72", transformOrigin: "0 0" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <Figure who="guero" x={900} y={1500} scale={2.5} facing={-1} pose={POSES.pointUp(4)} expression="joy" showName={false} />
      </svg>
    </div>
    <div style={{ position: "absolute", left: 30, top: 30, background: "#e23b3b", color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 40, padding: "6px 24px", borderRadius: 20, border: "6px solid #121220", rotate: "-4deg" }}>TEMPORADA 2</div>
    <div style={{ position: "absolute", left: 30, top: 130, width: 620, fontFamily: FONT, fontWeight: 700, lineHeight: 0.95 }}>
      <div style={{ fontSize: 76, color: "#fff", ...stroke(14), rotate: "-3deg" }}>$200 POR UNA</div>
      <div style={{ fontSize: 120, color: "#ffe14d", ...stroke(18), rotate: "-3deg" }}>COCHERA</div>
      <div style={{ marginTop: 24, display: "inline-block", fontSize: 50, color: "#fff", background: "#e23b3b", border: "6px solid #121220", borderRadius: 22, padding: "6px 24px", rotate: "3deg", boxShadow: "0 8px 0 rgba(0,0,0,0.45)" }}>…era una MAFIA 🔴</div>
    </div>
  </AbsoluteFill>
);

// ---------------------------------------------------------------- portadas de los Shorts (1080x1920)
type Who = { who: CharId; pose: PoseName; expr: Expression };
type BgK = "fiscalia" | "garage" | "versa" | "bodega" | "mapa";
export type GueroCover = { part: string; l1: string; l2: string; c1?: string; emoji?: string; bg: BgK; a: Who; b: Who };

const BG: Record<BgK, React.FC> = {
  fiscalia: () => <Garage t={1} door={0.3} torch={1} />,
  garage: () => <Garage t={1} car tarp={1} door={1} />,
  versa: () => <Garage t={1} car tarp={0} wet={1} door={0.3} tarpFloor />,
  bodega: () => <Bodega t={1} />,
  mapa: () => <Colonia t={1} night note />,
};
void Fiscalia;

export const PortadaGuero: React.FC<{ d: GueroCover }> = ({ d }) => {
  const Bg = BG[d.bg];
  return (
    <AbsoluteFill style={{ background: "#0a0c16", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, filter: "saturate(1.2)" }}>
        <Bg />
      </div>
      {d.bg === "mapa" ? (
        <div style={{ position: "absolute", left: 40, top: 560, width: 1920, height: 1080, scale: "0.52", transformOrigin: "0 0" }}>
          <MapaCocheras t={1} k={1} dots={900} zoom={1} label="🔴 MILES" />
        </div>
      ) : null}
      <Vig />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <Figure who={d.a.who} x={330} y={1700} scale={2.7} facing={1} pose={POSES[d.a.pose](8)} expression={d.a.expr} showName={false} />
        <Figure who={d.b.who} x={770} y={1700} scale={2.7} facing={-1} pose={POSES[d.b.pose](14)} expression={d.b.expr} showName={false} />
      </svg>
      <div style={{ position: "absolute", left: 40, top: 60, background: "#e23b3b", color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 60, padding: "10px 34px", borderRadius: 28, border: "7px solid #1b1b2f", rotate: "-4deg", boxShadow: "0 10px 0 rgba(0,0,0,0.4)" }}>{d.part}</div>
      <div style={{ position: "absolute", right: 40, top: 70, color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 40, ...stroke(10), rotate: "4deg" }}>TEMP. 2</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 230, textAlign: "center", fontFamily: FONT, fontWeight: 700, lineHeight: 0.98, padding: "0 50px" }}>
        <div style={{ fontSize: 112, color: d.c1 ?? "#ffe14d", ...stroke(16), rotate: "-3deg" }}>{d.l1}</div>
        <div style={{ marginTop: 26, display: "inline-block", fontSize: 60, color: "#1b1b2f", background: "#ffffff", border: "7px solid #121220", borderRadius: 26, padding: "8px 30px", rotate: "2deg", boxShadow: "0 10px 0 rgba(0,0,0,0.45)" }}>{d.l2}</div>
      </div>
      {d.emoji ? <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontSize: 150 }}>{d.emoji}</div> : null}
    </AbsoluteFill>
  );
};

export const GUERO_COVERS: GueroCover[] = [
  { part: "PARTE 1/5", l1: "ALGUIEN TIENE LLAVE", l2: "de mi cochera 😨", c1: "#ff5a5a", emoji: "🔑", bg: "fiscalia", a: { who: "flaco", pose: "cower", expr: "surprise" }, b: { who: "prota", pose: "surprised", expr: "surprise" } },
  { part: "PARTE 2/5", l1: "EL CARRO VOLVIÓ", l2: "con las llantas mojadas 💧", bg: "versa", a: { who: "prota", pose: "armsUp", expr: "surprise" }, b: { who: "flaco", pose: "cower", expr: "surprise" } },
  { part: "PARTE 3/5", l1: "¿ESTE ES EL JEFE?", l2: "le tenía miedo a alguien más 😰", c1: "#ffb03a", bg: "bodega", a: { who: "jefe", pose: "cower", expr: "sadness" }, b: { who: "prota", pose: "surprised", expr: "surprise" } },
  { part: "PARTE 4/5", l1: "YA NO HAY JEFE", l2: "llegó el güero 😶", c1: "#ff5a5a", bg: "garage", a: { who: "guero", pose: "hold", expr: "joy" }, b: { who: "flaco", pose: "cower", expr: "surprise" } },
  { part: "PARTE 5/5 · FINAL", l1: "ERA UNA MAFIA", l2: "de MILES de cocheras 🔴", c1: "#ff5a5a", bg: "mapa", a: { who: "guero", pose: "pointUp", expr: "joy" }, b: { who: "prota", pose: "surprised", expr: "surprise" } },
];

// ---------------------------------------------------------------- temporada 3 y compilado
import { CuartoFotos } from "./world3";

export const MiniaturaGuero3: React.FC = () => (
  <AbsoluteFill style={{ background: "#0a0c16", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -60, top: -560, width: 1080, height: 1920, scale: "1.2", transformOrigin: "0 0", filter: "saturate(1.2)" }}>
      <Bodega t={1} />
    </div>
    <Vig />
    <div style={{ position: "absolute", left: 470, top: -330, width: 1080, height: 1920, scale: "0.72", transformOrigin: "0 0" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <Figure who="vecina" x={420} y={1500} scale={2.5} facing={1} pose={POSES.hold(4)} expression="focus" showName={false} />
        <Figure who="prota" x={860} y={1500} scale={2.5} facing={-1} pose={POSES.surprised(10)} expression="surprise" showName={false} />
      </svg>
    </div>
    <div style={{ position: "absolute", left: 770, top: 300, fontSize: 110, rotate: "-12deg", filter: "drop-shadow(0 0 20px #9ad8ff)" }}>🛡️</div>
    <div style={{ position: "absolute", left: 30, top: 30, background: "#e23b3b", color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 40, padding: "6px 24px", borderRadius: 20, border: "6px solid #121220", rotate: "-4deg" }}>TEMPORADA 3</div>
    <div style={{ position: "absolute", left: 30, top: 130, width: 640, fontFamily: FONT, fontWeight: 700, lineHeight: 0.95 }}>
      <div style={{ fontSize: 80, color: "#fff", ...stroke(14), rotate: "-3deg" }}>MI VECINA ERA</div>
      <div style={{ fontSize: 112, color: "#9ad8ff", ...stroke(18), rotate: "-3deg" }}>AGENTE</div>
      <div style={{ fontSize: 112, color: "#9ad8ff", ...stroke(18), rotate: "-3deg" }}>FEDERAL</div>
      <div style={{ marginTop: 20, display: "inline-block", fontSize: 44, color: "#fff", background: "#e23b3b", border: "6px solid #121220", borderRadius: 22, padding: "6px 24px", rotate: "3deg", boxShadow: "0 8px 0 rgba(0,0,0,0.45)" }}>…y la libreta tenía MI letra 📓</div>
    </div>
  </AbsoluteFill>
);

export const MiniaturaGueroTodas: React.FC = () => (
  <AbsoluteFill style={{ background: "#0a0c16", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -60, top: -560, width: 1080, height: 1920, scale: "1.2", transformOrigin: "0 0", filter: "saturate(1.2)" }}>
      <Garage t={1} car tarp={0} trunk={1} glow={1} door={0.3} tarpFloor />
    </div>
    <Vig />
    <div style={{ position: "absolute", left: 430, top: -330, width: 1080, height: 1920, scale: "0.72", transformOrigin: "0 0" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <Figure who="guero" x={380} y={1500} scale={2.4} facing={1} pose={POSES.hold(4)} expression="joy" showName={false} />
        <Figure who="prota" x={720} y={1500} scale={2.4} facing={-1} pose={POSES.surprised(10)} expression="surprise" showName={false} />
        <Figure who="vecina" x={1040} y={1500} scale={2.4} facing={-1} pose={POSES.crossed(6)} expression="focus" showName={false} />
      </svg>
    </div>
    <div style={{ position: "absolute", left: 30, top: 30, background: "#ffe14d", color: "#121220", fontFamily: FONT, fontWeight: 700, fontSize: 40, padding: "6px 24px", borderRadius: 20, border: "6px solid #121220", rotate: "-4deg" }}>TEMPORADAS 1 · 2 · 3 · 4</div>
    <div style={{ position: "absolute", left: 30, top: 130, width: 640, fontFamily: FONT, fontWeight: 700, lineHeight: 0.95 }}>
      <div style={{ fontSize: 78, color: "#fff", ...stroke(14), rotate: "-3deg" }}>$200 POR UN</div>
      <div style={{ fontSize: 130, color: "#ffe14d", ...stroke(18), rotate: "-3deg" }}>CARRO</div>
      <div style={{ marginTop: 20, display: "inline-block", fontSize: 48, color: "#fff", background: "#e23b3b", border: "6px solid #121220", borderRadius: 22, padding: "6px 24px", rotate: "3deg", boxShadow: "0 8px 0 rgba(0,0,0,0.45)" }}>HISTORIA COMPLETA 🚗</div>
    </div>
  </AbsoluteFill>
);

const BG3: Record<string, React.FC> = {
  colonia: () => <Colonia t={1} night note />,
  rendija: () => <Garage t={1} car tarp={0} trunk={1} glow={1} door={0.25} tarpFloor />,
  fotos: () => <CuartoFotos t={1} photos={1} cross={1} />,
  garage: () => <Garage t={1} car tarp={1} door={1} />,
  bodega: () => <Bodega t={1} />,
};
type Cover3 = { part: string; l1: string; l2: string; c1?: string; emoji?: string; bg: keyof typeof BG3; a: Who; b: Who };
export const PortadaGuero3: React.FC<{ d: Cover3 }> = ({ d }) => {
  const Bg = BG3[d.bg];
  return (
    <AbsoluteFill style={{ background: "#0a0c16", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, filter: "saturate(1.2)" }}>
        <Bg />
      </div>
      <Vig />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <Figure who={d.a.who} x={330} y={1700} scale={2.7} facing={1} pose={POSES[d.a.pose](8)} expression={d.a.expr} showName={false} />
        <Figure who={d.b.who} x={770} y={1700} scale={2.7} facing={-1} pose={POSES[d.b.pose](14)} expression={d.b.expr} showName={false} />
      </svg>
      <div style={{ position: "absolute", left: 40, top: 60, background: "#e23b3b", color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 60, padding: "10px 34px", borderRadius: 28, border: "7px solid #1b1b2f", rotate: "-4deg", boxShadow: "0 10px 0 rgba(0,0,0,0.4)" }}>{d.part}</div>
      <div style={{ position: "absolute", right: 40, top: 70, color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 40, ...stroke(10), rotate: "4deg" }}>TEMP. 3</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 230, textAlign: "center", fontFamily: FONT, fontWeight: 700, lineHeight: 0.98, padding: "0 50px" }}>
        <div style={{ fontSize: 108, color: d.c1 ?? "#ffe14d", ...stroke(16), rotate: "-3deg" }}>{d.l1}</div>
        <div style={{ marginTop: 26, display: "inline-block", fontSize: 58, color: "#1b1b2f", background: "#ffffff", border: "7px solid #121220", borderRadius: 26, padding: "8px 30px", rotate: "2deg", boxShadow: "0 10px 0 rgba(0,0,0,0.45)" }}>{d.l2}</div>
      </div>
      {d.emoji ? <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontSize: 150 }}>{d.emoji}</div> : null}
    </AbsoluteFill>
  );
};
export const GUERO3_COVERS: Cover3[] = [
  { part: "PARTE 1/5", l1: "ME PIDIÓ MI CREDENCIAL", l2: "y no preguntó nada más 🤐", emoji: "🪪", bg: "colonia", a: { who: "vecina", pose: "hold", expr: "joy" }, b: { who: "prota", pose: "surprised", expr: "surprise" } },
  { part: "PARTE 2/5", l1: "ME TOMÓ UNA FOTO", l2: "por la rendija 📸", c1: "#ff5a5a", bg: "rendija", a: { who: "vecina", pose: "hold", expr: "joy" }, b: { who: "prota", pose: "cower", expr: "surprise" } },
  { part: "PARTE 3/5", l1: "FOTOS MÍAS EN LA PARED", l2: "alguien me sigue 😨", c1: "#ff5a5a", bg: "fotos", a: { who: "prota", pose: "surprised", expr: "surprise" }, b: { who: "flaco", pose: "sad", expr: "sadness" } },
  { part: "PARTE 4/5", l1: "EL GÜERO TIENE MIEDO", l2: "la familia se está cayendo 🔴", c1: "#ffb03a", bg: "garage", a: { who: "prota", pose: "surprised", expr: "surprise" }, b: { who: "guero", pose: "cower", expr: "sadness" } },
  { part: "PARTE 5/5 · FINAL", l1: "ERA AGENTE FEDERAL", l2: "y la libreta tenía MI letra 📓", c1: "#9ad8ff", emoji: "🛡️", bg: "bodega", a: { who: "vecina", pose: "point", expr: "anger" }, b: { who: "prota", pose: "sad", expr: "sadness" } },
];

// ---------------------------------------------------------------- temporada 2 (resubida)
export const MiniaturaGuero2b: React.FC = () => (
  <AbsoluteFill style={{ background: "#0a0c16", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -60, top: -560, width: 1080, height: 1920, scale: "1.2", transformOrigin: "0 0", filter: "saturate(1.2)" }}>
      <Garage t={1} car tarp={1} door={1} />
    </div>
    <Vig />
    <div style={{ position: "absolute", left: 470, top: -330, width: 1080, height: 1920, scale: "0.72", transformOrigin: "0 0" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <Figure who="flaco" x={420} y={1500} scale={2.5} facing={1} pose={POSES.cower(4)} expression="surprise" showName={false} />
        <Figure who="guero" x={860} y={1500} scale={2.5} facing={-1} pose={POSES.hold(10)} expression="joy" showName={false} />
      </svg>
    </div>
    <div style={{ position: "absolute", left: 1050, top: 330, fontSize: 90, rotate: "15deg" }}>🔑</div>
    <div style={{ position: "absolute", left: 30, top: 30, background: "#e23b3b", color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 40, padding: "6px 24px", borderRadius: 20, border: "6px solid #121220", rotate: "-4deg" }}>TEMPORADA 2</div>
    <div style={{ position: "absolute", left: 30, top: 130, width: 660, fontFamily: FONT, fontWeight: 700, lineHeight: 0.95 }}>
      <div style={{ fontSize: 84, color: "#fff", ...stroke(14), rotate: "-3deg" }}>EL VERDADERO</div>
      <div style={{ fontSize: 150, color: "#ff5a5a", ...stroke(18), rotate: "-3deg" }}>JEFE</div>
      <div style={{ marginTop: 20, display: "inline-block", fontSize: 48, color: "#1b1b2f", background: "#ffe14d", border: "6px solid #121220", borderRadius: 22, padding: "6px 24px", rotate: "3deg", boxShadow: "0 8px 0 rgba(0,0,0,0.45)" }}>…estaba en mi cochera 😶</div>
    </div>
  </AbsoluteFill>
);

export const GUERO2B_COVERS: GueroCover[] = [
  { part: "PARTE 2/5", l1: "APARECIÓ OTRA VEZ", l2: "el carro que se llevaron 😨", c1: "#ff5a5a", emoji: "💧", bg: "versa", a: { who: "prota", pose: "armsUp", expr: "surprise" }, b: { who: "flaco", pose: "cower", expr: "surprise" } },
  { part: "PARTE 3/5", l1: "EL JEFE ESTABA TEMBLANDO", l2: "solo en una bodega 😰", c1: "#ffb03a", bg: "bodega", a: { who: "jefe", pose: "cower", expr: "sadness" }, b: { who: "prota", pose: "surprised", expr: "surprise" } },
  { part: "PARTE 4/5", l1: "LLEGÓ EL GÜERO", l2: "y el micrófono no servía 🎙️", c1: "#ffe14d", bg: "garage", a: { who: "flaco", pose: "cower", expr: "surprise" }, b: { who: "guero", pose: "point", expr: "joy" } },
  { part: "PARTE 5/5 · FINAL", l1: "AHORA YO SOY UNA", l2: "de MILES de cocheras 🔴", c1: "#ff5a5a", bg: "mapa", a: { who: "prota", pose: "sad", expr: "sadness" }, b: { who: "guero", pose: "crossed", expr: "joy" } },
];

// ---------------------------------------------------------------- temporada 2 (formato TikTok, ganchos nuevos)
export const GUERO2C_COVERS: GueroCover[] = [
  { part: "PARTE 1/5", l1: "ALGUIEN TIENE LLAVE", l2: "de mi cochera 🔑", c1: "#ff5a5a", emoji: "🔑", bg: "fiscalia", a: { who: "flaco", pose: "cower", expr: "surprise" }, b: { who: "prota", pose: "surprised", expr: "surprise" } },
  { part: "PARTE 2/5", l1: "EL CARRO VOLVIÓ", l2: "a mi cochera 😨", c1: "#ff5a5a", emoji: "💧", bg: "versa", a: { who: "prota", pose: "armsUp", expr: "surprise" }, b: { who: "flaco", pose: "cower", expr: "surprise" } },
  { part: "PARTE 3/5", l1: "EL JEFE TEMBLABA", l2: "de miedo 😰", c1: "#ffb03a", bg: "bodega", a: { who: "jefe", pose: "cower", expr: "sadness" }, b: { who: "prota", pose: "surprised", expr: "surprise" } },
  { part: "PARTE 4/5", l1: "LLEGÓ EL GÜERO", l2: "y el micrófono no servía 🎙️", c1: "#ffe14d", bg: "garage", a: { who: "flaco", pose: "cower", expr: "surprise" }, b: { who: "guero", pose: "point", expr: "joy" } },
  { part: "PARTE 5/5 · FINAL", l1: "MILES DE COCHERAS", l2: "no era un solo carro 🔴", c1: "#ff5a5a", bg: "mapa", a: { who: "prota", pose: "surprised", expr: "surprise" }, b: { who: "guero", pose: "pointUp", expr: "joy" } },
];

export const GUERO3C_COVERS: Cover3[] = [
  { part: "PARTE 1/5", l1: "NUNCA HACE PREGUNTAS", l2: "mi vecina nueva 🤐", emoji: "🪪", bg: "colonia", a: { who: "vecina", pose: "hold", expr: "joy" }, b: { who: "prota", pose: "surprised", expr: "surprise" } },
  { part: "PARTE 2/5", l1: "ME TOMÓ UNA FOTO", l2: "por la rendija 📸", c1: "#ff5a5a", bg: "rendija", a: { who: "vecina", pose: "hold", expr: "joy" }, b: { who: "prota", pose: "cower", expr: "surprise" } },
  { part: "PARTE 3/5", l1: "FOTOS MÍAS", l2: "en una casa abandonada 😨", c1: "#ff5a5a", bg: "fotos", a: { who: "prota", pose: "surprised", expr: "surprise" }, b: { who: "flaco", pose: "sad", expr: "sadness" } },
  { part: "PARTE 4/5", l1: "EL GÜERO TENÍA MIEDO", l2: "…de ella 😰", c1: "#ffb03a", bg: "garage", a: { who: "prota", pose: "surprised", expr: "surprise" }, b: { who: "guero", pose: "cower", expr: "sadness" } },
  { part: "PARTE 5/5 · FINAL", l1: "ERA AGENTE FEDERAL", l2: "mi vecina 🛡️", c1: "#9ad8ff", emoji: "🛡️", bg: "bodega", a: { who: "vecina", pose: "point", expr: "anger" }, b: { who: "prota", pose: "sad", expr: "sadness" } },
];

// ---------------------------------------------------------------- temporada 4
import { CasaSegura, PlayaNoche } from "./world3";
import { LivingRoom } from "./world2";

export const MiniaturaGuero4: React.FC = () => (
  <AbsoluteFill style={{ background: "#0a0c16", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -60, top: -560, width: 1080, height: 1920, scale: "1.2", transformOrigin: "0 0", filter: "saturate(1.2) brightness(0.8)" }}>
      <LivingRoom t={1} doorOpen={1} />
    </div>
    <Vig />
    <div style={{ position: "absolute", left: 470, top: -330, width: 1080, height: 1920, scale: "0.72", transformOrigin: "0 0" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <Figure who="ramiro" x={420} y={1500} scale={2.5} facing={1} pose={POSES.hold(4)} expression="joy" showName={false} />
        <Figure who="prota" x={860} y={1500} scale={2.5} facing={-1} pose={POSES.surprised(10)} expression="surprise" showName={false} />
      </svg>
    </div>
    <div style={{ position: "absolute", left: 760, top: 300, fontSize: 100, rotate: "-10deg" }}>☕</div>
    <div style={{ position: "absolute", left: 30, top: 30, background: "#e23b3b", color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 40, padding: "6px 24px", borderRadius: 20, border: "6px solid #121220", rotate: "-4deg" }}>TEMPORADA 4</div>
    <div style={{ position: "absolute", left: 30, top: 130, width: 660, fontFamily: FONT, fontWeight: 700, lineHeight: 0.95 }}>
      <div style={{ fontSize: 80, color: "#fff", ...stroke(14), rotate: "-3deg" }}>EL DE ARRIBA ERA</div>
      <div style={{ fontSize: 140, color: "#ff5a5a", ...stroke(18), rotate: "-3deg" }}>MI CASERO</div>
      <div style={{ marginTop: 20, display: "inline-block", fontSize: 46, color: "#1b1b2f", background: "#ffe14d", border: "6px solid #121220", borderRadius: 22, padding: "6px 24px", rotate: "3deg", boxShadow: "0 8px 0 rgba(0,0,0,0.45)" }}>…y me cobraba la renta 📌</div>
    </div>
  </AbsoluteFill>
);

const BG4: Record<string, React.FC> = {
  segura: () => <CasaSegura t={1} red={1} />,
  ventana: () => <CasaSegura t={1} dark={1} />,
  bodega: () => <Bodega t={1} />,
  colonia: () => <Colonia t={1} note />,
  ramiro: () => <LivingRoom t={1} doorOpen={1} />,
};
void PlayaNoche;
type Cover4 = { part: string; l1: string; l2: string; c1?: string; emoji?: string; bg: keyof typeof BG4; a: Who; b: Who };
export const PortadaGuero4: React.FC<{ d: Cover4 }> = ({ d }) => {
  const Bg = BG4[d.bg];
  return (
    <AbsoluteFill style={{ background: "#0a0c16", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, filter: "saturate(1.2)" }}>
        <Bg />
      </div>
      <Vig />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <Figure who={d.a.who} x={330} y={1700} scale={2.7} facing={1} pose={POSES[d.a.pose](8)} expression={d.a.expr} showName={false} />
        <Figure who={d.b.who} x={770} y={1700} scale={2.7} facing={-1} pose={POSES[d.b.pose](14)} expression={d.b.expr} showName={false} />
      </svg>
      <div style={{ position: "absolute", left: 40, top: 60, background: "#e23b3b", color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 60, padding: "10px 34px", borderRadius: 28, border: "7px solid #1b1b2f", rotate: "-4deg", boxShadow: "0 10px 0 rgba(0,0,0,0.4)" }}>{d.part}</div>
      <div style={{ position: "absolute", right: 40, top: 70, color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 40, ...stroke(10), rotate: "4deg" }}>TEMP. 4</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 230, textAlign: "center", fontFamily: FONT, fontWeight: 700, lineHeight: 0.98, padding: "0 50px" }}>
        <div style={{ fontSize: 108, color: d.c1 ?? "#ffe14d", ...stroke(16), rotate: "-3deg" }}>{d.l1}</div>
        <div style={{ marginTop: 26, display: "inline-block", fontSize: 58, color: "#1b1b2f", background: "#ffffff", border: "7px solid #121220", borderRadius: 26, padding: "8px 30px", rotate: "2deg", boxShadow: "0 10px 0 rgba(0,0,0,0.45)" }}>{d.l2}</div>
      </div>
      {d.emoji ? <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontSize: 150 }}>{d.emoji}</div> : null}
    </AbsoluteFill>
  );
};
export const GUERO4_COVERS: Cover4[] = [
  { part: "PARTE 1/5", l1: "ME ENCONTRARON", l2: "en la casa SEGURA 🌊", c1: "#ff5a5a", bg: "segura", a: { who: "guardia", pose: "hold", expr: "neutral" }, b: { who: "prota", pose: "cower", expr: "surprise" } },
  { part: "PARTE 2/5", l1: "TOCÓ MI VENTANA", l2: "el güero, a las 8 PM 🪟", c1: "#ffe14d", bg: "ventana", a: { who: "guero", pose: "hold", expr: "sadness" }, b: { who: "prota", pose: "surprised", expr: "surprise" } },
  { part: "PARTE 3/5", l1: "LA MISMA NOTA", l2: "en todas las puertas 📌", c1: "#ffb03a", emoji: "📌", bg: "bodega", a: { who: "guero", pose: "surprised", expr: "surprise" }, b: { who: "prota", pose: "hold", expr: "surprise" } },
  { part: "PARTE 4/5", l1: "MI CASERO SABÍA DEMASIADO", l2: "don Ramiro 🏠", c1: "#ff5a5a", bg: "colonia", a: { who: "ramiro", pose: "point", expr: "joy" }, b: { who: "prota", pose: "surprised", expr: "surprise" } },
  { part: "PARTE 5/5 · FINAL", l1: "UNA GRABACIÓN CON MI VOZ", l2: "y un café ☕", c1: "#9ad8ff", emoji: "🎙️", bg: "ramiro", a: { who: "ramiro", pose: "hold", expr: "joy" }, b: { who: "prota", pose: "sad", expr: "sadness" } },
];

// ---------------------------------------------------------------- compilado: versión llamativa
export const MiniaturaGueroTodas2: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 72% 50%, #ff3b3b 0%, #8a0f1f 45%, #12060c 85%)", overflow: "hidden" }}>
    {/* rayos */}
    <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 18 }).map((_, i) => {
        const a = (i / 18) * Math.PI * 2;
        return <path key={i} d={`M 900 380 L ${900 + Math.cos(a) * 1400} ${380 + Math.sin(a) * 1400} L ${900 + Math.cos(a + 0.12) * 1400} ${380 + Math.sin(a + 0.12) * 1400} Z`} fill="#ffffff" opacity={0.06} />;
      })}
    </svg>
    {/* mapa con puntitos rojos atrás */}
    <div style={{ position: "absolute", left: 700, top: 20, width: 1920, height: 1080, scale: "0.3", transformOrigin: "0 0", rotate: "6deg", opacity: 0.95 }}>
      <MapaCocheras t={1} k={1} dots={900} zoom={1} label="🔴 MILES DE COCHERAS" />
    </div>
    {/* personajes grandes */}
    <div style={{ position: "absolute", left: 600, top: -560, width: 1080, height: 1920, scale: "0.92", transformOrigin: "0 0" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <Figure who="guero" x={640} y={1500} scale={2.5} facing={-1} pose={POSES.hold(4)} expression="joy" showName={false} />
        <Figure who="prota" x={300} y={1520} scale={2.9} facing={1} pose={POSES.surprised(10)} expression="surprise" showName={false} />
      </svg>
    </div>
    <div style={{ position: "absolute", left: 1120, top: 420, fontSize: 110, rotate: "18deg", filter: "drop-shadow(0 0 18px #ffe14d)" }}>🔑</div>
    {/* texto */}
    <div style={{ position: "absolute", left: 24, top: 22, fontFamily: FONT, fontWeight: 700, lineHeight: 0.9 }}>
      <div style={{ fontSize: 200, color: "#7dff4a", ...stroke(22), rotate: "-6deg", filter: "drop-shadow(0 0 24px rgba(125,255,74,0.7))" }}>$200</div>
      <div style={{ fontSize: 66, color: "#fff", ...stroke(14), rotate: "-4deg", marginTop: 6 }}>POR GUARDAR UN CARRO</div>
      <div style={{ fontSize: 150, color: "#ffe14d", ...stroke(20), rotate: "-4deg", marginTop: 6, filter: "drop-shadow(0 0 20px rgba(255,225,77,0.6))" }}>¡ERA LA</div>
      <div style={{ fontSize: 150, color: "#ffe14d", ...stroke(20), rotate: "-4deg", filter: "drop-shadow(0 0 20px rgba(255,225,77,0.6))" }}>MAFIA!</div>
    </div>
    <div style={{ position: "absolute", right: 24, bottom: 24, background: "#ffffff", color: "#121220", fontFamily: FONT, fontWeight: 700, fontSize: 40, padding: "8px 22px", borderRadius: 18, border: "6px solid #121220", rotate: "-3deg", boxShadow: "0 8px 0 rgba(0,0,0,0.5)" }}>HISTORIA COMPLETA · T1–T4</div>
  </AbsoluteFill>
);

/** Portada vertical 1080x1920 (TikTok) del video con todas las temporadas. */
export const PortadaGueroTodasTK: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 62%, #ff3b3b 0%, #8a0f1f 45%, #12060c 85%)", overflow: "hidden" }}>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 20 }).map((_, i) => {
        const a = (i / 20) * Math.PI * 2;
        return <path key={i} d={`M 540 1200 L ${540 + Math.cos(a) * 2200} ${1200 + Math.sin(a) * 2200} L ${540 + Math.cos(a + 0.12) * 2200} ${1200 + Math.sin(a + 0.12) * 2200} Z`} fill="#ffffff" opacity={0.06} />;
      })}
    </svg>
    <div style={{ position: "absolute", left: 60, top: 1000, width: 1920, height: 1080, scale: "0.5", transformOrigin: "0 0", rotate: "5deg", opacity: 0.95 }}>
      <MapaCocheras t={1} k={1} dots={900} zoom={1} label="🔴 MILES DE COCHERAS" />
    </div>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <Figure who="guero" x={790} y={2020} scale={2.9} facing={-1} pose={POSES.hold(4)} expression="joy" showName={false} />
      <Figure who="prota" x={320} y={2040} scale={3.2} facing={1} pose={POSES.surprised(10)} expression="surprise" showName={false} />
    </svg>
    <div style={{ position: "absolute", left: 880, top: 1300, fontSize: 150, rotate: "18deg", filter: "drop-shadow(0 0 18px #ffe14d)" }}>🔑</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 110, textAlign: "center", fontFamily: FONT, fontWeight: 700, lineHeight: 0.9 }}>
      <div style={{ fontSize: 290, color: "#7dff4a", ...stroke(26), rotate: "-5deg", filter: "drop-shadow(0 0 28px rgba(125,255,74,0.7))" }}>$200</div>
      <div style={{ fontSize: 84, color: "#fff", ...stroke(16), rotate: "-3deg", marginTop: 10 }}>POR GUARDAR UN CARRO</div>
      <div style={{ fontSize: 190, color: "#ffe14d", ...stroke(24), rotate: "-3deg", marginTop: 20, filter: "drop-shadow(0 0 22px rgba(255,225,77,0.6))" }}>¡ERA LA</div>
      <div style={{ fontSize: 210, color: "#ffe14d", ...stroke(24), rotate: "-3deg", filter: "drop-shadow(0 0 22px rgba(255,225,77,0.6))" }}>MAFIA!</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1010, textAlign: "center" }}>
      <span style={{ display: "inline-block", background: "#ffffff", color: "#121220", fontFamily: FONT, fontWeight: 700, fontSize: 58, padding: "10px 34px", borderRadius: 24, border: "7px solid #121220", rotate: "2deg", boxShadow: "0 10px 0 rgba(0,0,0,0.5)" }}>HISTORIA COMPLETA · T1–T4</span>
    </div>
  </AbsoluteFill>
);
