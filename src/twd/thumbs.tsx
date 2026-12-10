import React from "react";
import { AbsoluteFill } from "remotion";
import { Figure } from "../characters/Figure";
import { POSES, PoseName } from "../lib/pose";
import { FONT } from "../lib/font";
import type { CharId } from "../characters/cast";
import type { Expression } from "../characters/Stickman";
import { Atlanta, Campamento, HospitalPasillo, Tanque } from "./sets";
import { Asilo, Azotea, Bosque, CDCFuera, Explosion, Horda, Laboratorio } from "./sets2";
import { Arena, Calderas, CalleTrampas, CuartoTortura, DeptoGob, Foso, MuroWoodbury, Pasillo, Prision, Woodbury } from "../twd3/sets4";
import { Celdas } from "../twd3/sets4";
import { Cabana, CasaCampo, Depto, Funeraria, Super, Terminus, Tunel, Vias } from "../twd4/sets5";
import { Barrio } from "./sets3";
import { Cueva, Isla, Playa, Torre } from "../twd10/sets11";
import { CampoPresos, Commonwealth, Meridian, Oficina, Puesto, Tribunal } from "../twd11/sets12";
import { Tunel as Tunel11 } from "../twd4/sets5";
import { CampSusu, Cementerio as Cementerio9, Frontera, LagoHelado, Museo, Nieve, Puente as Puente9 } from "../twd9/sets10";
import { Alcantarilla as Alcantarilla8, CampoBatalla, Enfermeria, Llamas, Pantano as Pantano8 } from "../twd8/sets9";
import { Basural, CasitaCarol, CeldaOscura, Feria, Oceanside, Reino, Santuario, SantuarioHall, Tigre, Trono } from "../twd7/sets8";
import { BaseAntenas, Callejon, Cantera, CabanaEastman, CasaRodante, ClaroNegan, Hilltop, Lago, Matadero, Farmacia, PasilloBase } from "../twd6/sets7";
import { Alexandria, CampoAutos, CasaAlex, Galpon, Granero, Hospital, IglesiaAdentro, RutaSeca, Ruinas } from "../twd5/sets6";
import { Atasco, Bar, Barranco, CalleBar, CampoNoche, EstacionBus, Granja, GraneroFrente, Iglesia, PozoDia, Ruta } from "./sets3";

const stroke = (w: number) => ({ WebkitTextStroke: `${w}px #0a0a10`, paintOrder: "stroke fill" as const });
type Who = { who: CharId; pose: PoseName; expr: Expression };
const BG: Record<string, React.FC> = {
  prisionT4: () => <Prision t={1} walkers={2} />,
  prisionFuego4: () => <Prision t={1} walkers={4} smoke={1} fire={1} night />,
  celdasT4: () => <Celdas t={1} />,
  super: () => <Super t={1} crack={1} />,
  depto4: () => <Depto t={1} />,
  barrio: () => <Barrio t={1} />,
  vias: () => <Vias t={1} sign />,
  cabana: () => <Cabana t={1} night fire={1} />,
  funeraria: () => <Funeraria t={1} />,
  casaCampo: () => <CasaCampo t={1} />,
  tunel: () => <Tunel t={1} light={1} />,
  terminus: () => <Terminus t={1} candles />,
  galpon: () => <Galpon t={1} />,
  iglesia5: () => <IglesiaAdentro t={1} />,
  iglesiaRota: () => <IglesiaAdentro t={1} dark broken />,
  hospital5: () => <Hospital t={1} />,
  granero5: () => <Granero t={1} />,
  rutaSeca: () => <RutaSeca t={1} bottles />,
  ruinas: () => <Ruinas t={1} dusk />,
  alexandria: () => <Alexandria t={1} />,
  alexNoche: () => <Alexandria t={1} night />,
  casaAlex: () => <CasaAlex t={1} />,
  campoAutos: () => <CampoAutos t={1} />,
  cantera: () => <Cantera t={1} />,
  callejon: () => <Callejon t={1} />,
  rv: () => <CasaRodante t={1} crowd={1} />,
  cabana6: () => <CabanaEastman t={1} />,
  hilltop: () => <Hilltop t={1} />,
  antenas: () => <BaseAntenas t={1} />,
  pasilloFotos: () => <PasilloBase t={1} fotos />,
  matadero: () => <Matadero t={1} fire={1} />,
  farmacia: () => <Farmacia t={1} />,
  lagoFuego: () => <Lago t={1} fire={1} />,
  claro: () => <ClaroNegan t={1} />,
  alexRota: () => <Alexandria t={1} dusk wall={false} />,
  reino: () => <Reino t={1} />,
  trono: () => <Trono t={1} />,
  santuario: () => <Santuario t={1} />,
  hall: () => <SantuarioHall t={1} kneel />,
  celda7: () => <CeldaOscura t={1} />,
  ocean: () => <Oceanside t={1} />,
  oceanNoche: () => <Oceanside t={1} night fireworks={1} />,
  basural: () => <Basural t={1} pit />,
  feria: () => <Feria t={1} />,
  museo: () => <Museo t={1} crack={1} />,
  puente9: () => <Puente9 t={1} />,
  puenteBoom: () => <Puente9 t={1} boom={1} />,
  susu: () => <CampSusu t={1} />,
  nieve: () => <Nieve t={1} storm={0.6} />,
  lago: () => <LagoHelado t={1} crack={1} />,
  frontera: () => <Frontera t={1} />,
  cementerio9: () => <Cementerio9 t={1} />,
  cw: () => <Commonwealth t={1} />,
  cwNoche: () => <Commonwealth t={1} night />,
  cwFiesta: () => <Commonwealth t={1} night party />,
  meridian: () => <Meridian t={1} />,
  meridianFuego: () => <Meridian t={1} fire={1} />,
  tribunal: () => <Tribunal t={1} />,
  campoPresos: () => <CampoPresos t={1} night />,
  puesto: () => <Puesto t={1} />,
  oficina: () => <Oficina t={1} />,
  tunel11: () => <Tunel11 t={1} light={0.5} />,
  cwHorda: () => <><Commonwealth t={1} night /><svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><Horda t={1} k={1} /></svg></>,
  playa10: () => <Playa t={1.2} fall={0.6} dusk />,
  cueva: () => <Cueva t={1} hole={0.6} />,
  torre: () => <><Torre t={1} night /><svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><Horda t={1} k={1} /></svg></>,
  isla: () => <Isla t={1} />,
  hilltopFuego: () => <><Hilltop t={1} night /><svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><g transform="translate(0 200)"><Llamas t={1} /></g></svg></>,
  cloaca8: () => <Alcantarilla8 t={1} />,
  pantano8: () => <Pantano8 t={1} />,
  enfermeria: () => <Enfermeria t={1} dark />,
  campo8: () => <CampoBatalla t={1} smoke={0.5} />,
  alexFuego: () => <><Alexandria t={1} dusk /><svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><Llamas t={1} /></svg></>,
  casitaCarol: () => <CasitaCarol t={1} />,
  rutaNoche: () => <Ruta t={1} night />,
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
  atasco: () => <Atasco t={1} />,
  iglesia: () => <Iglesia t={1} />,
  granja: () => <Granja t={1} />,
  granjaNoche: () => <Granja t={1} night />,
  pozo: () => <PozoDia t={1} />,
  barranco: () => <Barranco t={1} />,
  granero: () => <GraneroFrente t={1} />,
  bar: () => <Bar t={1} />,
  callebar: () => <CalleBar t={1} walkers={1} truck={2000} />,
  estacion: () => <EstacionBus t={1} glass={1} walkers={1} />,
  campo: () => <CampoNoche t={1} />,
  campoVacio: () => <CampoNoche t={1} cow={false} />,
  fuego: () => <Granja t={1} night walkers={1} fire={1} />,
  ruta: () => <Ruta t={1} />,
  prision: () => <Prision t={1} walkers={1} />,
  prisionNoche: () => <Prision t={1} walkers={1} night />,
  prisionFuego: () => <Prision t={1} walkers={1} smoke={1} fire={1} gateOpen />,
  pasillo: () => <Pasillo t={1} dark={0.4} alarm />,
  calderas: () => <Calderas t={1} ring />,
  woodbury: () => <Woodbury t={1} crowd={1} />,
  woodburyNoche: () => <Woodbury t={1} night />,
  muro: () => <MuroWoodbury t={1} smoke={1} />,
  depto: () => <DeptoGob t={1} broken={1} />,
  arena: () => <Arena t={1} smoke={0.5} />,
  trampas: () => <CalleTrampas t={1} />,
  foso: () => <Foso t={1} fire={1} />,
  tortura: () => <CuartoTortura t={1} />,
};
void Horda;

export type TwdCover = { s?: string; cap: string; l1: string; l2: string; c1?: string; emoji?: string; bg: keyof typeof BG; a: Who; b: Who };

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
      <div style={{ position: "absolute", left: 40, top: 60, background: "#c8102e", color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 56, padding: "10px 30px", borderRadius: 24, border: "6px solid #0a0a10", rotate: "-4deg" }}>{d.s ?? "T1"} · {d.cap}</div>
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

export const TWD2_COVERS: TwdCover[] = [
  { s: "T2", cap: "CAP 1", l1: "LE DISPARARON A CARL", l2: "por un ciervo 🦌", c1: "#ff4a4a", bg: "atasco", a: { who: "rick", pose: "surprised", expr: "surprise" }, b: { who: "carl", pose: "sad", expr: "sadness" } },
  { s: "T2", cap: "CAP 2", l1: "LE DIO SU SANGRE", l2: "para salvar a Carl 🩸", c1: "#ff4a4a", bg: "granja", a: { who: "rick", pose: "sad", expr: "sadness" }, b: { who: "hershel", pose: "hold", expr: "focus" } },
  { s: "T2", cap: "CAP 3", l1: "SHANE LO DEJÓ", l2: "para los zombis 🧟", c1: "#ff4a4a", bg: "estacion", a: { who: "shaneb", pose: "hold", expr: "anger" }, b: { who: "otis", pose: "cower", expr: "surprise" } },
  { s: "T2", cap: "CAP 4", l1: "LO PARTIERON", l2: "a la mitad en el pozo 😱", c1: "#7dff9a", bg: "pozo", a: { who: "glenn", pose: "cower", expr: "surprise" }, b: { who: "zombi4", pose: "point", expr: "anger" } },
  { s: "T2", cap: "CAP 5", l1: "SE CLAVÓ SU", l2: "PROPIA flecha 🏹", c1: "#ffb03a", bg: "barranco", a: { who: "daryl", pose: "sad", expr: "anger" }, b: { who: "merle", pose: "point", expr: "joy" } },
  { s: "T2", cap: "CAP 6", l1: "EL GRANERO", l2: "está LLENO de zombis 🧟", c1: "#ff4a4a", bg: "granero", a: { who: "glenn", pose: "surprised", expr: "surprise" }, b: { who: "zombi1", pose: "point", expr: "anger" } },
  { s: "T2", cap: "CAP 7", l1: "SOPHIA SALIÓ", l2: "del granero… CONVERTIDA 💔", c1: "#ff7ab0", bg: "granero", a: { who: "rick", pose: "hold", expr: "sadness" }, b: { who: "zsophia", pose: "point", expr: "anger" } },
  { s: "T2", cap: "CAP 8", l1: "RICK DISPARÓ", l2: "PRIMERO en el bar 🔫", c1: "#ffb03a", bg: "bar", a: { who: "rick", pose: "hold", expr: "anger" }, b: { who: "dave", pose: "point", expr: "surprise" } },
  { s: "T2", cap: "CAP 9", l1: "CLAVADO", l2: "en una reja de hierro 🩸", c1: "#ff4a4a", bg: "callebar", a: { who: "rick", pose: "armsUp", expr: "surprise" }, b: { who: "randall", pose: "sad", expr: "anger" } },
  { s: "T2", cap: "CAP 10", l1: "PELEA A MUERTE", l2: "entre mejores amigos 👊", c1: "#ff4a4a", bg: "estacion", a: { who: "rick", pose: "angry", expr: "anger" }, b: { who: "shaneb", pose: "angry", expr: "anger" } },
  { s: "T2", cap: "CAP 11", l1: "LE ABRIERON", l2: "la PANZA a Dale 💔", c1: "#ff4a4a", bg: "campo", a: { who: "dale", pose: "cower", expr: "surprise" }, b: { who: "zombi4", pose: "point", expr: "anger" } },
  { s: "T2", cap: "CAP 12", l1: "RICK MATÓ", l2: "a su MEJOR amigo 🔪", c1: "#ff4a4a", bg: "campoVacio", a: { who: "rick", pose: "point", expr: "anger" }, b: { who: "shaneb", pose: "surprised", expr: "surprise" } },
  { s: "T2", cap: "CAP 13", l1: "LA HORDA", l2: "invadió la granja 🔥", c1: "#ffb03a", bg: "fuego", a: { who: "andrea", pose: "hold", expr: "surprise" }, b: { who: "michonne", pose: "hold", expr: "focus" } },
];

/** Miniatura 1280x720 del video largo con toda la temporada 2. */
export const MiniaturaTWDT2: React.FC = () => (
  <AbsoluteFill style={{ background: "#0a0a10", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -200, top: -620, width: 1080, height: 1920, scale: "1.3", transformOrigin: "0 0", filter: "saturate(1.15) contrast(1.1)" }}>
      <Granja t={1} night walkers={1} fire={1} />
    </div>
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(10,10,16,0.95) 0%, rgba(10,10,16,0.6) 45%, rgba(10,10,16,0) 75%)" }} />
    <div style={{ position: "absolute", left: 520, top: -360, width: 1080, height: 1920, scale: "0.72", transformOrigin: "0 0" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <Figure who="shaneb" x={300} y={1500} scale={2.3} facing={1} pose={POSES.angry(4)} expression="anger" showName={false} bleed />
        <Figure who="rick" x={620} y={1500} scale={2.6} facing={-1} pose={POSES.point(8)} expression="anger" showName={false} />
        <Figure who="zsophia" x={930} y={1500} scale={2.3} facing={-1} pose={POSES.point(12)} expression="anger" showName={false} />
      </svg>
    </div>
    <div style={{ position: "absolute", left: 30, top: 34, fontFamily: FONT, fontWeight: 700, lineHeight: 0.92 }}>
      <div style={{ fontSize: 58, color: "#e8e8e8", ...stroke(12), letterSpacing: 3 }}>THE WALKING DEAD</div>
      <div style={{ fontSize: 150, color: "#ff3a3a", ...stroke(20), rotate: "-3deg", marginTop: 6 }}>TEMPORADA 2</div>
      <div style={{ fontSize: 96, color: "#ffe14d", ...stroke(16), rotate: "-3deg" }}>COMPLETA</div>
      <div style={{ marginTop: 22, display: "inline-block", fontSize: 44, color: "#0a0a10", background: "#fff", border: "6px solid #0a0a10", borderRadius: 22, padding: "6px 24px", rotate: "2deg" }}>de principio a fin 🧟</div>
    </div>
  </AbsoluteFill>
);

export const TWD3_COVERS: TwdCover[] = [
  { s: "T3", cap: "CAP 1", l1: "LE CORTARON", l2: "la pierna a Hershel 🪓", c1: "#ff4a4a", bg: "prision", a: { who: "rick3", pose: "hold", expr: "anger" }, b: { who: "hershel3", pose: "cower", expr: "surprise" } },
  { s: "T3", cap: "CAP 2", l1: "LOS PRESOS", l2: "querían la prisión 🔪", c1: "#ffb03a", bg: "pasillo", a: { who: "rick3", pose: "angry", expr: "anger" }, b: { who: "tomas", pose: "point", expr: "anger" } },
  { s: "T3", cap: "CAP 3", l1: "EL PUEBLO PERFECTO", l2: "tiene un secreto 🤫", c1: "#ffe14d", bg: "woodbury", a: { who: "andrea", pose: "surprised", expr: "surprise" }, b: { who: "gob", pose: "wave", expr: "joy" } },
  { s: "T3", cap: "CAP 4", l1: "EL PEOR DÍA", l2: "del grupo 💔", c1: "#ff4a4a", bg: "pasillo", a: { who: "carl3", pose: "sad", expr: "sadness" }, b: { who: "maggie", pose: "hold", expr: "sadness" } },
  { s: "T3", cap: "CAP 5", l1: "DARYL", l2: "se volvió papá 🍼", c1: "#7dff9a", bg: "prision", a: { who: "rick3", pose: "angry", expr: "anger" }, b: { who: "daryl3", pose: "hold", expr: "joy" } },
  { s: "T3", cap: "CAP 6", l1: "RICK HABLA", l2: "con los MUERTOS 📞", c1: "#ff4a4a", bg: "calderas", a: { who: "rick3", pose: "hold", expr: "surprise" }, b: { who: "lorib", pose: "stand", expr: "sadness" } },
  { s: "T3", cap: "CAP 7", l1: "UN MUERTO", l2: "y una SILLA 🪑", c1: "#ff4a4a", bg: "tortura", a: { who: "glenn3", pose: "armsUp", expr: "anger" }, b: { who: "zombi4", pose: "point", expr: "anger" } },
  { s: "T3", cap: "CAP 8", l1: "UN VIDRIO", l2: "en el OJO 👁️", c1: "#ff4a4a", bg: "depto", a: { who: "michonne", pose: "angry", expr: "anger" }, b: { who: "gob2", pose: "cower", expr: "anger" } },
  { s: "T3", cap: "CAP 9", l1: "DARYL ELIGIÓ", l2: "a su HERMANO 🏹", c1: "#ffb03a", bg: "arena", a: { who: "daryl3", pose: "hold", expr: "anger" }, b: { who: "merle3", pose: "point", expr: "joy" } },
  { s: "T3", cap: "CAP 10", l1: "UN CAMIÓN", l2: "lleno de MUERTOS 🚚", c1: "#ff4a4a", bg: "prisionFuego", a: { who: "rick3", pose: "surprised", expr: "surprise" }, b: { who: "gob2", pose: "point", expr: "anger" } },
  { s: "T3", cap: "CAP 11", l1: "LO TUVO", l2: "DORMIDO… 🔪", c1: "#ffe14d", bg: "woodburyNoche", a: { who: "andrea", pose: "hold", expr: "focus" }, b: { who: "gob2", pose: "stand", expr: "sleep" } },
  { s: "T3", cap: "CAP 12", l1: "ENCONTRARON", l2: "a MORGAN 😱", c1: "#7dff9a", bg: "trampas", a: { who: "rick3", pose: "surprised", expr: "surprise" }, b: { who: "morgan3", pose: "point", expr: "anger" } },
  { s: "T3", cap: "CAP 13", l1: "CARA A CARA", l2: "en un granero 🤝", c1: "#ffb03a", bg: "prisionNoche", a: { who: "rick3", pose: "crossed", expr: "focus" }, b: { who: "gob2", pose: "point", expr: "joy" } },
  { s: "T3", cap: "CAP 14", l1: "LA ESTÁ", l2: "CAZANDO 🔦", c1: "#ff4a4a", bg: "woodburyNoche", a: { who: "andrea", pose: "cower", expr: "surprise" }, b: { who: "gob2", pose: "point", expr: "anger" } },
  { s: "T3", cap: "CAP 15", l1: "MERLE", l2: "lo pagó con su VIDA 💔", c1: "#ff4a4a", bg: "muro", a: { who: "merle3", pose: "hold", expr: "anger" }, b: { who: "gob2", pose: "angry", expr: "anger" } },
  { s: "T3", cap: "CAP 16", l1: "EL FINAL", l2: "más BRUTAL 🔥", c1: "#ff4a4a", bg: "tortura", a: { who: "andrea", pose: "sad", expr: "sadness" }, b: { who: "michonne", pose: "sad", expr: "sadness" } },
];

export const MiniaturaTWDT3: React.FC = () => (
  <AbsoluteFill style={{ background: "#0a0a10", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -200, top: -620, width: 1080, height: 1920, scale: "1.3", transformOrigin: "0 0", filter: "saturate(1.15) contrast(1.1)" }}>
      <Prision t={1} walkers={1} smoke={1} fire={1} gateOpen night />
    </div>
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(10,10,16,0.95) 0%, rgba(10,10,16,0.6) 45%, rgba(10,10,16,0) 75%)" }} />
    <div style={{ position: "absolute", left: 520, top: -360, width: 1080, height: 1920, scale: "0.72", transformOrigin: "0 0" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <Figure who="michonne" x={180} y={1560} scale={2.1} facing={1} pose={POSES.hold(4)} expression="anger" showName={false} />
        <Figure who="rick3" x={560} y={1560} scale={2.3} facing={1} pose={POSES.hold(8)} expression="anger" showName={false} />
        <Figure who="gob2" x={980} y={1560} scale={2.2} facing={-1} pose={POSES.point(12)} expression="anger" showName={false} />
      </svg>
    </div>
    <div style={{ position: "absolute", left: 30, top: 34, fontFamily: FONT, fontWeight: 700, lineHeight: 0.92 }}>
      <div style={{ fontSize: 58, color: "#e8e8e8", ...stroke(12), letterSpacing: 3 }}>THE WALKING DEAD</div>
      <div style={{ fontSize: 150, color: "#ff3a3a", ...stroke(20), rotate: "-3deg", marginTop: 6 }}>TEMPORADA 3</div>
      <div style={{ fontSize: 96, color: "#ffe14d", ...stroke(16), rotate: "-3deg" }}>COMPLETA</div>
      <div style={{ marginTop: 22, display: "inline-block", fontSize: 44, color: "#0a0a10", background: "#fff", border: "6px solid #0a0a10", borderRadius: 22, padding: "6px 24px", rotate: "2deg" }}>prisión vs Woodbury ⚔️</div>
    </div>
  </AbsoluteFill>
);

export const TWD4_COVERS: TwdCover[] = [
  { s: "T4", cap: "CAP 1", l1: "LA GRIPE", l2: "llegó a la prisión 🤧", c1: "#7dff9a", bg: "super", a: { who: "daryl3", pose: "hold", expr: "focus" }, b: { who: "zpatrick", pose: "stand", expr: "anger" } },
  { s: "T4", cap: "CAP 2", l1: "ALGUIEN QUEMÓ", l2: "a dos enfermos 🔥", c1: "#ff4a4a", bg: "celdasT4", a: { who: "rick4", pose: "surprised", expr: "surprise" }, b: { who: "tyreese", pose: "angry", expr: "anger" } },
  { s: "T4", cap: "CAP 3", l1: "CAROL", l2: "confesó todo 😱", c1: "#ff4a4a", bg: "prisionT4", a: { who: "carol4", pose: "crossed", expr: "focus" }, b: { who: "rick4", pose: "surprised", expr: "surprise" } },
  { s: "T4", cap: "CAP 4", l1: "RICK ECHÓ", l2: "a Carol 💔", c1: "#ffb03a", bg: "barrio", a: { who: "rick4", pose: "sad", expr: "sadness" }, b: { who: "carol4", pose: "sad", expr: "sadness" } },
  { s: "T4", cap: "CAP 5", l1: "HERSHEL", l2: "se quedó SOLO 🩺", c1: "#7dff9a", bg: "celdasT4", a: { who: "hershel3b", pose: "hold", expr: "focus" }, b: { who: "lizzie", pose: "stand", expr: "joy" } },
  { s: "T4", cap: "CAP 6", l1: "EL GOBERNADOR", l2: "se cambió el nombre 🎭", c1: "#ffe14d", bg: "depto4", a: { who: "gob4", pose: "wave", expr: "joy" }, b: { who: "meghan", pose: "wave", expr: "joy" } },
  { s: "T4", cap: "CAP 7", l1: "ARMÓ", l2: "un EJÉRCITO 😈", c1: "#ff4a4a", bg: "rutaNoche", a: { who: "gob4", pose: "point", expr: "anger" }, b: { who: "martinez", pose: "surprised", expr: "surprise" } },
  { s: "T4", cap: "CAP 8", l1: "LA PRISIÓN", l2: "CAYÓ 🔥", c1: "#ff4a4a", bg: "prisionFuego4", a: { who: "rick4", pose: "angry", expr: "anger" }, b: { who: "gob4", pose: "point", expr: "anger" } },
  { s: "T4", cap: "CAP 9", l1: "CARL", l2: "se quedó SOLO 🍫", c1: "#ffe14d", bg: "barrio", a: { who: "carl3", pose: "hold", expr: "joy" }, b: { who: "michonne", pose: "sad", expr: "sadness" } },
  { s: "T4", cap: "CAP 10", l1: "JUDITH", l2: "ESTÁ VIVA 👶", c1: "#7dff9a", bg: "vias", a: { who: "tyreese", pose: "hold", expr: "joy" }, b: { who: "abraham", pose: "crossed", expr: "focus" } },
  { s: "T4", cap: "CAP 11", l1: "DEBAJO", l2: "de la cama 😰", c1: "#ff4a4a", bg: "barrio", a: { who: "rick4", pose: "cower", expr: "surprise" }, b: { who: "joe", pose: "point", expr: "joy" } },
  { s: "T4", cap: "CAP 12", l1: "DARYL", l2: "contó TODO 🥃", c1: "#ffb03a", bg: "cabana", a: { who: "daryl3", pose: "angry", expr: "anger" }, b: { who: "beth4", pose: "surprised", expr: "surprise" } },
  { s: "T4", cap: "CAP 13", l1: "SE LLEVARON", l2: "a Beth 🚗", c1: "#ff4a4a", bg: "funeraria", a: { who: "daryl3", pose: "sad", expr: "sadness" }, b: { who: "beth4", pose: "hold", expr: "joy" } },
  { s: "T4", cap: "CAP 14", l1: "MIRÁ", l2: "las flores 🌼", c1: "#ffe14d", bg: "casaCampo", a: { who: "carol4", pose: "sad", expr: "sadness" }, b: { who: "lizzie", pose: "stand", expr: "joy" } },
  { s: "T4", cap: "CAP 15", l1: "EL REENCUENTRO", l2: "más lindo 💑", c1: "#7dff9a", bg: "tunel", a: { who: "glenn4", pose: "cheer", expr: "joy" }, b: { who: "maggie", pose: "cheer", expr: "joy" } },
  { s: "T4", cap: "CAP 16", l1: "TERMINUS", l2: "era una TRAMPA 🚃", c1: "#ff4a4a", bg: "terminus", a: { who: "rick4", pose: "angry", expr: "anger" }, b: { who: "mary", pose: "wave", expr: "joy" } },
];

export const MiniaturaTWDT4: React.FC = () => (
  <AbsoluteFill style={{ background: "#0a0a10", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -200, top: -620, width: 1080, height: 1920, scale: "1.3", transformOrigin: "0 0" }}>
      <Prision t={1} walkers={4} smoke={1} fire={1} night />
    </div>
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(10,10,16,0.95) 0%, rgba(10,10,16,0.6) 45%, rgba(10,10,16,0) 75%)" }} />
    <div style={{ position: "absolute", left: 520, top: -360, width: 1080, height: 1920, scale: "0.72", transformOrigin: "0 0" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <Figure who="daryl3" x={180} y={1560} scale={2.1} facing={1} pose={POSES.hold(4)} expression="focus" showName={false} />
        <Figure who="rick4" x={560} y={1560} scale={2.3} facing={1} pose={POSES.hold(8)} expression="anger" showName={false} />
        <Figure who="gob4" x={980} y={1560} scale={2.2} facing={-1} pose={POSES.point(12)} expression="anger" showName={false} />
      </svg>
    </div>
    <div style={{ position: "absolute", left: 30, top: 34, fontFamily: FONT, fontWeight: 700, lineHeight: 0.92 }}>
      <div style={{ fontSize: 58, color: "#e8e8e8", ...stroke(12), letterSpacing: 3 }}>THE WALKING DEAD</div>
      <div style={{ fontSize: 150, color: "#ff3a3a", ...stroke(20), rotate: "-3deg", marginTop: 6 }}>TEMPORADA 4</div>
      <div style={{ fontSize: 96, color: "#ffe14d", ...stroke(16), rotate: "-3deg" }}>COMPLETA</div>
      <div style={{ marginTop: 22, display: "inline-block", fontSize: 44, color: "#0a0a10", background: "#fff", border: "6px solid #0a0a10", borderRadius: 22, padding: "6px 24px", rotate: "2deg" }}>de la prisión a Terminus 🚃</div>
    </div>
  </AbsoluteFill>
);

export const TWD5_COVERS: TwdCover[] = [
  { s: "T5", cap: "CAP 1", l1: "CAROL", l2: "los salvó a TODOS 💥", c1: "#7dff9a", bg: "terminus", a: { who: "carol4", pose: "hold", expr: "focus" }, b: { who: "rick4", pose: "cheer", expr: "joy" } },
  { s: "T5", cap: "CAP 2", l1: "EL CURA", l2: "escondía algo ⛪", c1: "#ffe14d", bg: "iglesia5", a: { who: "gabriel", pose: "cower", expr: "surprise" }, b: { who: "rick4", pose: "crossed", expr: "focus" } },
  { s: "T5", cap: "CAP 3", l1: "LA IGLESIA", l2: "fue la TRAMPA 😈", c1: "#ff4a4a", bg: "iglesiaRota", a: { who: "rick4", pose: "angry", expr: "anger" }, b: { who: "gareth", pose: "surprised", expr: "surprise" } },
  { s: "T5", cap: "CAP 4", l1: "BETH", l2: "en un hospital RARO 🏥", c1: "#ffb03a", bg: "hospital5", a: { who: "beth4", pose: "hold", expr: "focus" }, b: { who: "dawn", pose: "crossed", expr: "anger" } },
  { s: "T5", cap: "CAP 5", l1: "EUGENE", l2: "MINTIÓ 🤥", c1: "#ff4a4a", bg: "rutaSeca", a: { who: "eugene", pose: "shrug", expr: "surprise" }, b: { who: "abraham", pose: "angry", expr: "anger" } },
  { s: "T5", cap: "CAP 6", l1: "CAROL Y DARYL", l2: "en la ciudad 🚗", c1: "#ffe14d", bg: "hospital5", a: { who: "daryl3", pose: "hold", expr: "focus" }, b: { who: "carol4", pose: "hold", expr: "focus" } },
  { s: "T5", cap: "CAP 7", l1: "SIN UNA", l2: "sola bala 🤝", c1: "#7dff9a", bg: "galpon", a: { who: "rick4", pose: "point", expr: "focus" }, b: { who: "lamson", pose: "surprised", expr: "surprise" } },
  { s: "T5", cap: "CAP 8", l1: "EL ÚLTIMO", l2: "SEGUNDO 💔", c1: "#ff4a4a", bg: "hospital5", a: { who: "daryl3", pose: "sad", expr: "sadness" }, b: { who: "dawn", pose: "point", expr: "anger" } },
  { s: "T5", cap: "CAP 9", l1: "TYREESE", l2: "se despidió 🕊️", c1: "#ffb03a", bg: "ruinas", a: { who: "tyreese", pose: "sad", expr: "sadness" }, b: { who: "noah", pose: "sad", expr: "sadness" } },
  { s: "T5", cap: "CAP 10", l1: "SIN AGUA", l2: "y una TORMENTA ⛈️", c1: "#ffe14d", bg: "granero5", a: { who: "maggie", pose: "sad", expr: "sadness" }, b: { who: "aaron", pose: "wave", expr: "joy" } },
  { s: "T5", cap: "CAP 11", l1: "UN HOGAR", l2: "¿de verdad? 🏘️", c1: "#7dff9a", bg: "alexandria", a: { who: "rick4", pose: "crossed", expr: "focus" }, b: { who: "aaron", pose: "wave", expr: "joy" } },
  { s: "T5", cap: "CAP 12", l1: "RICK", l2: "planea ROBARLO 😏", c1: "#ffb03a", bg: "alexandria", a: { who: "rick5", pose: "hold", expr: "focus" }, b: { who: "deanna", pose: "wave", expr: "joy" } },
  { s: "T5", cap: "CAP 13", l1: "LAS GALLETAS", l2: "de Carol 🍪", c1: "#ffe14d", bg: "casaAlex", a: { who: "carol5", pose: "hold", expr: "anger" }, b: { who: "sam", pose: "cower", expr: "surprise" } },
  { s: "T5", cap: "CAP 14", l1: "LA TRAICIÓN", l2: "de Nicholas 🚪", c1: "#ff4a4a", bg: "alexNoche", a: { who: "glenn4", pose: "angry", expr: "anger" }, b: { who: "nicholas", pose: "cower", expr: "surprise" } },
  { s: "T5", cap: "CAP 15", l1: "RICK", l2: "perdió el control 😡", c1: "#ff4a4a", bg: "alexandria", a: { who: "rick5", pose: "point", expr: "anger" }, b: { who: "michonne", pose: "surprised", expr: "surprise" } },
  { s: "T5", cap: "CAP 16", l1: "¿RICK?", l2: "volvió Morgan 🦯", c1: "#7dff9a", bg: "alexNoche", a: { who: "rick5", pose: "hold", expr: "surprise" }, b: { who: "morgan5", pose: "stand", expr: "joy" } },
];

export const MiniaturaTWDT5: React.FC = () => (
  <AbsoluteFill style={{ background: "#0a0a10", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -200, top: -620, width: 1080, height: 1920, scale: "1.3", transformOrigin: "0 0" }}>
      <Alexandria t={1} dusk />
    </div>
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(10,10,16,0.95) 0%, rgba(10,10,16,0.6) 45%, rgba(10,10,16,0) 75%)" }} />
    <div style={{ position: "absolute", left: 520, top: -360, width: 1080, height: 1920, scale: "0.72", transformOrigin: "0 0" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <Figure who="carol5" x={180} y={1560} scale={2.1} facing={1} pose={POSES.hold(4)} expression="focus" showName={false} />
        <Figure who="rick5" x={560} y={1560} scale={2.3} facing={1} pose={POSES.point(8)} expression="anger" showName={false} />
        <Figure who="morgan5" x={980} y={1560} scale={2.2} facing={-1} pose={POSES.stand(12)} expression="focus" showName={false} />
      </svg>
    </div>
    <div style={{ position: "absolute", left: 30, top: 34, fontFamily: FONT, fontWeight: 700, lineHeight: 0.92 }}>
      <div style={{ fontSize: 58, color: "#e8e8e8", ...stroke(12), letterSpacing: 3 }}>THE WALKING DEAD</div>
      <div style={{ fontSize: 150, color: "#ff3a3a", ...stroke(20), rotate: "-3deg", marginTop: 6 }}>TEMPORADA 5</div>
      <div style={{ fontSize: 96, color: "#ffe14d", ...stroke(16), rotate: "-3deg" }}>COMPLETA</div>
      <div style={{ marginTop: 22, display: "inline-block", fontSize: 44, color: "#0a0a10", background: "#fff", border: "6px solid #0a0a10", borderRadius: 22, padding: "6px 24px", rotate: "2deg" }}>de Terminus a Alexandria 🏘️</div>
    </div>
  </AbsoluteFill>
);

export const TWD6_COVERS: TwdCover[] = [
  { s: "T6", cap: "CAP 1", l1: "MILES", l2: "de muertos 😱", c1: "#ff4a4a", bg: "cantera", a: { who: "rick5", pose: "point", expr: "focus" }, b: { who: "morgan5", pose: "surprised", expr: "surprise" } },
  { s: "T6", cap: "CAP 2", l1: "CAROL", l2: "se disfrazó 🐺", c1: "#ffe14d", bg: "alexandria", a: { who: "carol5", pose: "hold", expr: "focus" }, b: { who: "lobo", pose: "angry", expr: "anger" } },
  { s: "T6", cap: "CAP 3", l1: "¿GLENN", l2: "MURIÓ? 🗑️", c1: "#ff4a4a", bg: "callejon", a: { who: "glenn4", pose: "surprised", expr: "surprise" }, b: { who: "nicholas", pose: "sad", expr: "sadness" } },
  { s: "T6", cap: "CAP 4", l1: "TODA VIDA", l2: "es preciosa 🦯", c1: "#7dff9a", bg: "cabana6", a: { who: "eastman", pose: "hold", expr: "joy" }, b: { who: "morgan3", pose: "sad", expr: "sadness" } },
  { s: "T6", cap: "CAP 5", l1: "RODEADOS", l2: "por la horda 🧱", c1: "#ff4a4a", bg: "alexandria", a: { who: "rick5", pose: "point", expr: "focus" }, b: { who: "maggie6", pose: "sad", expr: "sadness" } },
  { s: "T6", cap: "CAP 6", l1: "DWIGHT", l2: "lo traicionó 🐍", c1: "#ffb03a", bg: "rutaSeca", a: { who: "daryl3", pose: "angry", expr: "anger" }, b: { who: "dwight", pose: "hold", expr: "joy" } },
  { s: "T6", cap: "CAP 7", l1: "GLENN", l2: "ESTÁ VIVO 🎈", c1: "#7dff9a", bg: "callejon", a: { who: "glenn4", pose: "cheer", expr: "joy" }, b: { who: "enid", pose: "stand", expr: "surprise" } },
  { s: "T6", cap: "CAP 8", l1: "EL MURO", l2: "se rompió 🧱", c1: "#ff4a4a", bg: "alexRota", a: { who: "deanna", pose: "sad", expr: "sadness" }, b: { who: "rick5", pose: "surprised", expr: "surprise" } },
  { s: "T6", cap: "CAP 9", l1: "TODOS", l2: "a pelear 🔥", c1: "#ffb03a", bg: "lagoFuego", a: { who: "rick5", pose: "armsUp", expr: "anger" }, b: { who: "carl6", pose: "stand", expr: "focus" } },
  { s: "T6", cap: "CAP 10", l1: "RICK Y", l2: "MICHONNE 💑", c1: "#ff7ab8", bg: "casaAlex", a: { who: "rick5", pose: "wave", expr: "joy" }, b: { who: "michonne", pose: "wave", expr: "joy" } },
  { s: "T6", cap: "CAP 11", l1: "HILLTOP", l2: "y un nombre: Negan ⛰️", c1: "#ffe14d", bg: "hilltop", a: { who: "jesus", pose: "point", expr: "joy" }, b: { who: "gregory", pose: "crossed", expr: "neutral" } },
  { s: "T6", cap: "CAP 12", l1: "EL ATAQUE", l2: "a los Salvadores 📡", c1: "#ff4a4a", bg: "pasilloFotos", a: { who: "glenn4", pose: "sad", expr: "sadness" }, b: { who: "rick5", pose: "point", expr: "anger" } },
  { s: "T6", cap: "CAP 13", l1: "CAROL Y", l2: "MAGGIE 💪", c1: "#ffb03a", bg: "matadero", a: { who: "carol5", pose: "point", expr: "anger" }, b: { who: "paula", pose: "surprised", expr: "surprise" } },
  { s: "T6", cap: "CAP 14", l1: "UNA", l2: "FLECHA 🏹", c1: "#ff4a4a", bg: "farmacia", a: { who: "denise", pose: "cheer", expr: "joy" }, b: { who: "dwight", pose: "point", expr: "joy" } },
  { s: "T6", cap: "CAP 15", l1: "CAROL", l2: "se fue 🚪", c1: "#ffe14d", bg: "rutaSeca", a: { who: "carol5", pose: "sad", expr: "sadness" }, b: { who: "morgan5", pose: "stand", expr: "focus" } },
  { s: "T6", cap: "CAP 16", l1: "NEGAN", l2: "llegó ⚾", c1: "#ff4a4a", bg: "claro", a: { who: "negan", pose: "hold", expr: "joy" }, b: { who: "rick5", pose: "cower", expr: "anger" } },
];

export const MiniaturaTWDT6: React.FC = () => (
  <AbsoluteFill style={{ background: "#0a0a10", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -200, top: -620, width: 1080, height: 1920, scale: "1.3", transformOrigin: "0 0" }}>
      <ClaroNegan t={1} />
    </div>
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(10,10,16,0.95) 0%, rgba(10,10,16,0.6) 45%, rgba(10,10,16,0) 75%)" }} />
    <div style={{ position: "absolute", left: 520, top: -360, width: 1080, height: 1920, scale: "0.72", transformOrigin: "0 0" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <Figure who="glenn4" x={180} y={1560} scale={2.1} facing={1} pose={POSES.sad(4)} expression="sadness" showName={false} />
        <Figure who="rick5" x={560} y={1560} scale={2.3} facing={1} pose={POSES.angry(8)} expression="anger" showName={false} />
        <Figure who="negan" x={980} y={1560} scale={2.3} facing={-1} pose={POSES.hold(12)} expression="joy" showName={false} />
      </svg>
    </div>
    <div style={{ position: "absolute", left: 30, top: 34, fontFamily: FONT, fontWeight: 700, lineHeight: 0.92 }}>
      <div style={{ fontSize: 58, color: "#e8e8e8", ...stroke(12), letterSpacing: 3 }}>THE WALKING DEAD</div>
      <div style={{ fontSize: 150, color: "#ff3a3a", ...stroke(20), rotate: "-3deg", marginTop: 6 }}>TEMPORADA 6</div>
      <div style={{ fontSize: 96, color: "#ffe14d", ...stroke(16), rotate: "-3deg" }}>COMPLETA</div>
      <div style={{ marginTop: 22, display: "inline-block", fontSize: 44, color: "#0a0a10", background: "#fff", border: "6px solid #0a0a10", borderRadius: 22, padding: "6px 24px", rotate: "2deg" }}>de la horda a Negan ⚾</div>
    </div>
  </AbsoluteFill>
);

export const TWD7_COVERS: TwdCover[] = [
  { s: "T7", cap: "CAP 1", l1: "NEGAN", l2: "eligió ⚾", c1: "#ff4a4a", bg: "claro", a: { who: "negan", pose: "point", expr: "joy" }, b: { who: "rick5", pose: "sad", expr: "sadness" } },
  { s: "T7", cap: "CAP 2", l1: "UN REY", l2: "y un tigre 🐯", c1: "#ffe14d", bg: "trono", a: { who: "ezequiel", pose: "pointUp", expr: "joy" }, b: { who: "carol5", pose: "surprised", expr: "surprise" } },
  { s: "T7", cap: "CAP 3", l1: "DARYL", l2: "encerrado 🎶", c1: "#ff4a4a", bg: "celda7", a: { who: "daryl7", pose: "sad", expr: "sadness" }, b: { who: "dwight", pose: "stand", expr: "neutral" } },
  { s: "T7", cap: "CAP 4", l1: "SE LLEVÓ", l2: "TODO 📦", c1: "#ffb03a", bg: "alexandria", a: { who: "negan", pose: "wave", expr: "joy" }, b: { who: "rick5", pose: "sad", expr: "sadness" } },
  { s: "T7", cap: "CAP 5", l1: "MAGGIE", l2: "en tractor 🚜", c1: "#7dff9a", bg: "hilltop", a: { who: "maggie6", pose: "point", expr: "focus" }, b: { who: "simon", pose: "crossed", expr: "joy" } },
  { s: "T7", cap: "CAP 6", l1: "UN PUEBLO", l2: "secreto 🌊", c1: "#6ad0ff", bg: "ocean", a: { who: "tara", pose: "surprised", expr: "surprise" }, b: { who: "cyndie", pose: "point", expr: "focus" } },
  { s: "T7", cap: "CAP 7", l1: "CARL", l2: "vs NEGAN 🎯", c1: "#ff4a4a", bg: "santuario", a: { who: "carl6", pose: "angry", expr: "anger" }, b: { who: "negan", pose: "hold", expr: "joy" } },
  { s: "T7", cap: "CAP 8", l1: "ROSITA", l2: "disparó 🔫", c1: "#ff4a4a", bg: "alexandria", a: { who: "rosita", pose: "point", expr: "anger" }, b: { who: "negan", pose: "surprised", expr: "surprise" } },
  { s: "T7", cap: "CAP 9", l1: "RODEADOS", l2: "otra vez 🗑️", c1: "#ffb03a", bg: "basural", a: { who: "rick5", pose: "armsUp", expr: "surprise" }, b: { who: "michonne", pose: "stand", expr: "focus" } },
  { s: "T7", cap: "CAP 10", l1: "EL POZO", l2: "de basura 🕳️", c1: "#ff4a4a", bg: "basural", a: { who: "rick5", pose: "angry", expr: "anger" }, b: { who: "jadis", pose: "crossed", expr: "neutral" } },
  { s: "T7", cap: "CAP 11", l1: "«SOY", l2: "NEGAN» 😱", c1: "#ff4a4a", bg: "hall", a: { who: "eugene7", pose: "pointUp", expr: "joy" }, b: { who: "negan", pose: "hold", expr: "joy" } },
  { s: "T7", cap: "CAP 12", l1: "RICK", l2: "se cayó 🎡", c1: "#ff7ab8", bg: "feria", a: { who: "rick5", pose: "armsUp", expr: "surprise" }, b: { who: "michonne", pose: "cheer", expr: "joy" } },
  { s: "T7", cap: "CAP 13", l1: "MORGAN", l2: "se rompió 💔", c1: "#ff4a4a", bg: "reino", a: { who: "morgan5", pose: "angry", expr: "anger" }, b: { who: "benjamin", pose: "stand", expr: "joy" } },
  { s: "T7", cap: "CAP 14", l1: "SASHA", l2: "entró sola 🚪", c1: "#ffb03a", bg: "santuario", a: { who: "sasha", pose: "point", expr: "focus" }, b: { who: "rosita", pose: "sad", expr: "sadness" } },
  { s: "T7", cap: "CAP 15", l1: "TARA", l2: "rompió la promesa 🎆", c1: "#6ad0ff", bg: "oceanNoche", a: { who: "tara", pose: "sad", expr: "sadness" }, b: { who: "natania", pose: "angry", expr: "anger" } },
  { s: "T7", cap: "CAP 16", l1: "EMPIEZA", l2: "LA GUERRA ⚔️", c1: "#ff4a4a", bg: "alexandria", a: { who: "rick5", pose: "pointUp", expr: "anger" }, b: { who: "ezequiel", pose: "point", expr: "focus" } },
];

export const MiniaturaTWDT7: React.FC = () => (
  <AbsoluteFill style={{ background: "#0a0a10", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -200, top: -620, width: 1080, height: 1920, scale: "1.3", transformOrigin: "0 0" }}>
      <Trono t={1} />
    </div>
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(10,10,16,0.95) 0%, rgba(10,10,16,0.6) 45%, rgba(10,10,16,0) 75%)" }} />
    <div style={{ position: "absolute", left: 520, top: -360, width: 1080, height: 1920, scale: "0.72", transformOrigin: "0 0" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <Tigre x={120} y={1600} t={1} />
        <Figure who="ezequiel" x={600} y={1560} scale={2.3} facing={1} pose={POSES.pointUp(8)} expression="joy" showName={false} />
        <Figure who="negan" x={980} y={1560} scale={2.3} facing={-1} pose={POSES.hold(12)} expression="joy" showName={false} />
      </svg>
    </div>
    <div style={{ position: "absolute", left: 30, top: 34, fontFamily: FONT, fontWeight: 700, lineHeight: 0.92 }}>
      <div style={{ fontSize: 58, color: "#e8e8e8", ...stroke(12), letterSpacing: 3 }}>THE WALKING DEAD</div>
      <div style={{ fontSize: 150, color: "#ff3a3a", ...stroke(20), rotate: "-3deg", marginTop: 6 }}>TEMPORADA 7</div>
      <div style={{ fontSize: 96, color: "#ffe14d", ...stroke(16), rotate: "-3deg" }}>COMPLETA</div>
      <div style={{ marginTop: 22, display: "inline-block", fontSize: 44, color: "#0a0a10", background: "#fff", border: "6px solid #0a0a10", borderRadius: 22, padding: "6px 24px", rotate: "2deg" }}>Negan, el Reino y la guerra 👑</div>
    </div>
  </AbsoluteFill>
);

export const TWD8_COVERS: TwdCover[] = [
  { s: "T8", cap: "CAP 1", l1: "ATAQUE AL", l2: "SANTUARIO 💥", c1: "#ff4a4a", bg: "santuario", a: { who: "rick5", pose: "point", expr: "anger" }, b: { who: "negan", pose: "surprised", expr: "surprise" } },
  { s: "T8", cap: "CAP 2", l1: "UN BEBÉ", l2: "en la guerra 👶", c1: "#ffe14d", bg: "campo8", a: { who: "aaron", pose: "sad", expr: "sadness" }, b: { who: "morales", pose: "point", expr: "focus" } },
  { s: "T8", cap: "CAP 3", l1: "LA", l2: "AMETRALLADORA 🔫", c1: "#ff4a4a", bg: "campo8", a: { who: "daryl7", pose: "point", expr: "anger" }, b: { who: "jesus", pose: "stand", expr: "focus" } },
  { s: "T8", cap: "CAP 4", l1: "ADIÓS", l2: "SHIVA 🐯", c1: "#ff4a4a", bg: "reino", a: { who: "ezequiel", pose: "sad", expr: "sadness" }, b: { who: "carol5", pose: "surprised", expr: "surprise" } },
  { s: "T8", cap: "CAP 5", l1: "RICK vs", l2: "DARYL 👊", c1: "#ffb03a", bg: "santuario", a: { who: "rick5", pose: "angry", expr: "anger" }, b: { who: "daryl7", pose: "angry", expr: "anger" } },
  { s: "T8", cap: "CAP 6", l1: "RICK", l2: "encerrado 📦", c1: "#ff4a4a", bg: "basural", a: { who: "rick5", pose: "sad", expr: "sadness" }, b: { who: "jadis", pose: "crossed", expr: "neutral" } },
  { s: "T8", cap: "CAP 7", l1: "EUGENE", l2: "eligió ✈️", c1: "#ffe14d", bg: "hall", a: { who: "eugene7", pose: "think", expr: "focus" }, b: { who: "negan", pose: "hold", expr: "joy" } },
  { s: "T8", cap: "CAP 8", l1: "EL SECRETO", l2: "de Carl 💔", c1: "#ff4a4a", bg: "alexFuego", a: { who: "carl6", pose: "sad", expr: "sadness" }, b: { who: "negan", pose: "point", expr: "anger" } },
  { s: "T8", cap: "CAP 9", l1: "ADIÓS", l2: "CARL 🕊️", c1: "#6ad0ff", bg: "cloaca8", a: { who: "carl6", pose: "stand", expr: "joy" }, b: { who: "rick5", pose: "sad", expr: "sadness" } },
  { s: "T8", cap: "CAP 10", l1: "«CARL", l2: "MURIÓ» 📻", c1: "#ff4a4a", bg: "basural", a: { who: "negan", pose: "sad", expr: "sadness" }, b: { who: "jadis", pose: "sad", expr: "sadness" } },
  { s: "T8", cap: "CAP 11", l1: "EL", l2: "PANTANO 🌿", c1: "#7dff9a", bg: "pantano8", a: { who: "daryl7", pose: "point", expr: "focus" }, b: { who: "dwight", pose: "stand", expr: "neutral" } },
  { s: "T8", cap: "CAP 12", l1: "LUCILLE", l2: "se quemó 🔥", c1: "#ff4a4a", bg: "galpon", a: { who: "negan", pose: "sad", expr: "sadness" }, b: { who: "rick5", pose: "angry", expr: "anger" } },
  { s: "T8", cap: "CAP 13", l1: "ARMAS", l2: "SUCIAS ☣️", c1: "#ff4a4a", bg: "enfermeria", a: { who: "siddiq", pose: "surprised", expr: "surprise" }, b: { who: "maggie6", pose: "angry", expr: "anger" } },
  { s: "T8", cap: "CAP 14", l1: "LA CARTA", l2: "de Carl ✉️", c1: "#6ad0ff", bg: "iglesia", a: { who: "rick5", pose: "hold", expr: "sadness" }, b: { who: "carl6", pose: "wave", expr: "joy" } },
  { s: "T8", cap: "CAP 15", l1: "DWIGHT,", l2: "descubierto 🕵️", c1: "#ffb03a", bg: "hall", a: { who: "negan", pose: "point", expr: "joy" }, b: { who: "dwight", pose: "cower", expr: "surprise" } },
  { s: "T8", cap: "CAP 16", l1: "FIN DE", l2: "LA GUERRA 🕊️", c1: "#ff4a4a", bg: "campo8", a: { who: "rick5", pose: "point", expr: "anger" }, b: { who: "negan", pose: "surprised", expr: "surprise" } },
];

export const MiniaturaTWDT8: React.FC = () => (
  <AbsoluteFill style={{ background: "#0a0a10", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -200, top: -620, width: 1080, height: 1920, scale: "1.3", transformOrigin: "0 0" }}>
      <CampoBatalla t={1} smoke={0.5} />
    </div>
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(10,10,16,0.95) 0%, rgba(10,10,16,0.6) 45%, rgba(10,10,16,0) 75%)" }} />
    <div style={{ position: "absolute", left: 520, top: -360, width: 1080, height: 1920, scale: "0.72", transformOrigin: "0 0" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <Figure who="rick5" x={420} y={1560} scale={2.3} facing={1} pose={POSES.point(8)} expression="anger" showName={false} />
        <Figure who="negan" x={900} y={1560} scale={2.3} facing={-1} pose={POSES.hold(12)} expression="joy" showName={false} />
      </svg>
    </div>
    <div style={{ position: "absolute", left: 30, top: 34, fontFamily: FONT, fontWeight: 700, lineHeight: 0.92 }}>
      <div style={{ fontSize: 58, color: "#e8e8e8", ...stroke(12), letterSpacing: 3 }}>THE WALKING DEAD</div>
      <div style={{ fontSize: 150, color: "#ff3a3a", ...stroke(20), rotate: "-3deg", marginTop: 6 }}>TEMPORADA 8</div>
      <div style={{ fontSize: 96, color: "#ffe14d", ...stroke(16), rotate: "-3deg" }}>COMPLETA</div>
      <div style={{ marginTop: 22, display: "inline-block", fontSize: 44, color: "#0a0a10", background: "#fff", border: "6px solid #0a0a10", borderRadius: 22, padding: "6px 24px", rotate: "2deg" }}>La guerra total contra Negan ⚔️</div>
    </div>
  </AbsoluteFill>
);

export const TWD9_COVERS: TwdCover[] = [
  { s: "T9", cap: "CAP 1", l1: "QUIEREN", l2: "a Maggie muerta 🪦", c1: "#ff4a4a", bg: "cementerio9", a: { who: "maggie6", pose: "angry", expr: "anger" }, b: { who: "gregory", pose: "cower", expr: "surprise" } },
  { s: "T9", cap: "CAP 2", l1: "EL", l2: "PUENTE 🌉", c1: "#ffb03a", bg: "puente9", a: { who: "aaron", pose: "cower", expr: "surprise" }, b: { who: "enid", pose: "point", expr: "focus" } },
  { s: "T9", cap: "CAP 3", l1: "¿QUIÉN", l2: "MANDA? ❓", c1: "#ff4a4a", bg: "puente9", a: { who: "rick5", pose: "think", expr: "focus" }, b: { who: "daryl7", pose: "crossed", expr: "anger" } },
  { s: "T9", cap: "CAP 4", l1: "RICK vs", l2: "DARYL 👊", c1: "#ffb03a", bg: "bosque", a: { who: "rick5", pose: "angry", expr: "anger" }, b: { who: "daryl7", pose: "angry", expr: "anger" } },
  { s: "T9", cap: "CAP 5", l1: "ADIÓS", l2: "RICK 🚁", c1: "#ff4a4a", bg: "puenteBoom", a: { who: "rick5", pose: "point", expr: "focus" }, b: { who: "judith", pose: "wave", expr: "joy" } },
  { s: "T9", cap: "CAP 6", l1: "SEIS AÑOS", l2: "DESPUÉS ⏩", c1: "#6ad0ff", bg: "alexandria", a: { who: "judith", pose: "point", expr: "joy" }, b: { who: "magna", pose: "stand", expr: "neutral" } },
  { s: "T9", cap: "CAP 7", l1: "DARYL", l2: "solo 🐕", c1: "#7dff9a", bg: "bosque", a: { who: "daryl9", pose: "sad", expr: "sadness" }, b: { who: "carol9", pose: "wave", expr: "joy" } },
  { s: "T9", cap: "CAP 8", l1: "LOS MUERTOS", l2: "HABLAN 😱", c1: "#ff4a4a", bg: "cementerio9", a: { who: "jesus", pose: "surprised", expr: "surprise" }, b: { who: "susu", pose: "stand", expr: "neutral" } },
  { s: "T9", cap: "CAP 9", l1: "NEGAN", l2: "se escapó 🔓", c1: "#ffb03a", bg: "alexandria", a: { who: "negan9", pose: "wave", expr: "joy" }, b: { who: "lydia", pose: "cower", expr: "surprise" } },
  { s: "T9", cap: "CAP 10", l1: "LLEGÓ", l2: "ALFA 💀", c1: "#ff4a4a", bg: "hilltop", a: { who: "alpha", pose: "point", expr: "anger" }, b: { who: "daryl9", pose: "stand", expr: "focus" } },
  { s: "T9", cap: "CAP 11", l1: "HENRY,", l2: "atrapado ⛓️", c1: "#ff4a4a", bg: "susu", a: { who: "henry9", pose: "armsUp", expr: "surprise" }, b: { who: "alpha", pose: "point", expr: "anger" } },
  { s: "T9", cap: "CAP 12", l1: "DARYL vs", l2: "BETA 💥", c1: "#ffb03a", bg: "bosque", a: { who: "daryl9", pose: "angry", expr: "anger" }, b: { who: "beta", pose: "angry", expr: "anger" } },
  { s: "T9", cap: "CAP 13", l1: "ALFA EN", l2: "LA FERIA 🎡", c1: "#ff7ab8", bg: "feria", a: { who: "alpha", pose: "crossed", expr: "neutral" }, b: { who: "henry9", pose: "cheer", expr: "joy" } },
  { s: "T9", cap: "CAP 14", l1: "EL SECRETO", l2: "de Michonne ❌", c1: "#ff4a4a", bg: "alexandria", a: { who: "michonne", pose: "sad", expr: "sadness" }, b: { who: "jocelyn", pose: "wave", expr: "joy" } },
  { s: "T9", cap: "CAP 15", l1: "LA", l2: "FRONTERA 🚫", c1: "#ff4a4a", bg: "frontera", a: { who: "alpha", pose: "point", expr: "anger" }, b: { who: "carol9", pose: "sad", expr: "sadness" } },
  { s: "T9", cap: "CAP 16", l1: "LA", l2: "TORMENTA ❄️", c1: "#6ad0ff", bg: "nieve", a: { who: "negan9", pose: "hold", expr: "focus" }, b: { who: "judith", pose: "cower", expr: "sleep" } },
];

export const MiniaturaTWDT9: React.FC = () => (
  <AbsoluteFill style={{ background: "#0a0a10", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -200, top: -620, width: 1080, height: 1920, scale: "1.3", transformOrigin: "0 0" }}>
      <CampSusu t={1} />
    </div>
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(10,10,16,0.95) 0%, rgba(10,10,16,0.6) 45%, rgba(10,10,16,0) 75%)" }} />
    <div style={{ position: "absolute", left: 520, top: -360, width: 1080, height: 1920, scale: "0.72", transformOrigin: "0 0" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <Figure who="daryl9" x={420} y={1560} scale={2.3} facing={1} pose={POSES.point(8)} expression="focus" showName={false} />
        <Figure who="alpha" x={900} y={1560} scale={2.3} facing={-1} pose={POSES.crossed(12)} expression="anger" showName={false} />
      </svg>
    </div>
    <div style={{ position: "absolute", left: 30, top: 34, fontFamily: FONT, fontWeight: 700, lineHeight: 0.92 }}>
      <div style={{ fontSize: 58, color: "#e8e8e8", ...stroke(12), letterSpacing: 3 }}>THE WALKING DEAD</div>
      <div style={{ fontSize: 150, color: "#ff3a3a", ...stroke(20), rotate: "-3deg", marginTop: 6 }}>TEMPORADA 9</div>
      <div style={{ fontSize: 96, color: "#ffe14d", ...stroke(16), rotate: "-3deg" }}>COMPLETA</div>
      <div style={{ marginTop: 22, display: "inline-block", fontSize: 44, color: "#0a0a10", background: "#fff", border: "6px solid #0a0a10", borderRadius: 22, padding: "6px 24px", rotate: "2deg" }}>Adiós Rick y llegan los Susurradores 🎭</div>
    </div>
  </AbsoluteFill>
);

export const TWD10_COVERS: TwdCover[] = [
  { s: "T10", cap: "CAP 1", l1: "CAYÓ UN", l2: "SATÉLITE ☄️", c1: "#ffb03a", bg: "playa10", a: { who: "michonne", pose: "pointUp", expr: "surprise" }, b: { who: "carol9", pose: "surprised", expr: "surprise" } },
  { s: "T10", cap: "CAP 2", l1: "EL PASADO", l2: "de Alfa 🎭", c1: "#ff4a4a", bg: "susu", a: { who: "dee", pose: "stand", expr: "sadness" }, b: { who: "beta", pose: "stand", expr: "neutral" } },
  { s: "T10", cap: "CAP 3", l1: "NEGAN", l2: "otra vez 😱", c1: "#ff4a4a", bg: "alexandria", a: { who: "negan9", pose: "angry", expr: "anger" }, b: { who: "lydia", pose: "cower", expr: "surprise" } },
  { s: "T10", cap: "CAP 4", l1: "CAYÓ", l2: "LA PARED 🌳", c1: "#ffb03a", bg: "hilltop", a: { who: "lydia", pose: "point", expr: "focus" }, b: { who: "daryl9", pose: "stand", expr: "focus" } },
  { s: "T10", cap: "CAP 5", l1: "NEGAN", l2: "ESCAPÓ 🔓", c1: "#ff4a4a", bg: "susu", a: { who: "negan9", pose: "wave", expr: "joy" }, b: { who: "alpha", pose: "crossed", expr: "neutral" } },
  { s: "T10", cap: "CAP 6", l1: "NEGAN,", l2: "SUSURRADOR 🎭", c1: "#ffb03a", bg: "susu", a: { who: "negan9", pose: "shrug", expr: "joy" }, b: { who: "beta", pose: "angry", expr: "anger" } },
  { s: "T10", cap: "CAP 7", l1: "HAY UN", l2: "ESPÍA 🕵️", c1: "#ff4a4a", bg: "enfermeria", a: { who: "siddiq", pose: "surprised", expr: "surprise" }, b: { who: "dante", pose: "crossed", expr: "anger" } },
  { s: "T10", cap: "CAP 8", l1: "LA", l2: "CUEVA 🕳️", c1: "#ff4a4a", bg: "cueva", a: { who: "carol9", pose: "point", expr: "focus" }, b: { who: "daryl9", pose: "surprised", expr: "surprise" } },
  { s: "T10", cap: "CAP 9", l1: "¿CONNIE", l2: "VIVE? ❓", c1: "#7dff9a", bg: "cueva", a: { who: "connie", pose: "hold", expr: "focus" }, b: { who: "kelly", pose: "sad", expr: "sadness" } },
  { s: "T10", cap: "CAP 10", l1: "BETA", l2: "ATACA 🌙", c1: "#ff4a4a", bg: "alexandria", a: { who: "daryl9", pose: "angry", expr: "anger" }, b: { who: "beta", pose: "angry", expr: "anger" } },
  { s: "T10", cap: "CAP 11", l1: "HILLTOP", l2: "EN LLAMAS 🔥", c1: "#ff7a3a", bg: "hilltopFuego", a: { who: "ezequiel", pose: "hold", expr: "focus" }, b: { who: "carol9", pose: "point", expr: "focus" } },
  { s: "T10", cap: "CAP 12", l1: "LA TRAICIÓN", l2: "de Negan 🔪", c1: "#ff4a4a", bg: "bosque", a: { who: "negan9", pose: "crossed", expr: "joy" }, b: { who: "alpha", pose: "surprised", expr: "surprise" } },
  { s: "T10", cap: "CAP 13", l1: "¡RICK", l2: "ESTÁ VIVO! 🤠", c1: "#7dff9a", bg: "isla", a: { who: "michonne", pose: "cheer", expr: "joy" }, b: { who: "virgil", pose: "sad", expr: "sadness" } },
  { s: "T10", cap: "CAP 14", l1: "LA", l2: "TORRE 🏥", c1: "#ffb03a", bg: "torre", a: { who: "negan9", pose: "point", expr: "focus" }, b: { who: "daryl9", pose: "angry", expr: "anger" } },
  { s: "T10", cap: "CAP 15", l1: "ENTRE", l2: "MUERTOS 🧟", c1: "#ff4a4a", bg: "torre", a: { who: "lydia", pose: "point", expr: "focus" }, b: { who: "eugene", pose: "armsUp", expr: "surprise" } },
  { s: "T10", cap: "CAP 16", l1: "VOLVIÓ", l2: "MAGGIE 😱", c1: "#ff4a4a", bg: "torre", a: { who: "maggie10", pose: "point", expr: "anger" }, b: { who: "negan9", pose: "surprised", expr: "surprise" } },
];

export const MiniaturaTWDT10: React.FC = () => (
  <AbsoluteFill style={{ background: "#0a0a10", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -200, top: -620, width: 1080, height: 1920, scale: "1.3", transformOrigin: "0 0" }}>
      <Cueva t={1} hole={0.7} />
    </div>
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(10,10,16,0.95) 0%, rgba(10,10,16,0.6) 45%, rgba(10,10,16,0) 75%)" }} />
    <div style={{ position: "absolute", left: 520, top: -360, width: 1080, height: 1920, scale: "0.72", transformOrigin: "0 0" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <Figure who="negan9" x={420} y={1560} scale={2.3} facing={1} pose={POSES.crossed(8)} expression="joy" showName={false} />
        <Figure who="beta" x={900} y={1560} scale={2.3} facing={-1} pose={POSES.point(12)} expression="anger" showName={false} />
      </svg>
    </div>
    <div style={{ position: "absolute", left: 30, top: 34, fontFamily: FONT, fontWeight: 700, lineHeight: 0.92 }}>
      <div style={{ fontSize: 58, color: "#e8e8e8", ...stroke(12), letterSpacing: 3 }}>THE WALKING DEAD</div>
      <div style={{ fontSize: 140, color: "#ff3a3a", ...stroke(20), rotate: "-3deg", marginTop: 6 }}>TEMPORADA 10</div>
      <div style={{ fontSize: 96, color: "#ffe14d", ...stroke(16), rotate: "-3deg" }}>COMPLETA</div>
      <div style={{ marginTop: 22, display: "inline-block", fontSize: 44, color: "#0a0a10", background: "#fff", border: "6px solid #0a0a10", borderRadius: 22, padding: "6px 24px", rotate: "2deg" }}>El fin de los Susurradores 🎭</div>
    </div>
  </AbsoluteFill>
);

export const TWD11_COVERS: TwdCover[] = [
  { s: "T11", cap: "CAP 1", l1: "EL TÚNEL", l2: "de la muerte 🚇", c1: "#ff4a4a", bg: "tunel11", a: { who: "maggie10", pose: "point", expr: "focus" }, b: { who: "negan9", pose: "surprised", expr: "surprise" } },
  { s: "T11", cap: "CAP 2", l1: "MAGGIE", l2: "lo dejó 💔", c1: "#ff4a4a", bg: "tunel11", a: { who: "maggie10", pose: "crossed", expr: "anger" }, b: { who: "negan9", pose: "cower", expr: "surprise" } },
  { s: "T11", cap: "CAP 3", l1: "LLEGAN LOS", l2: "SEGADORES 💀", c1: "#ff4a4a", bg: "bosque", a: { who: "maggie10", pose: "surprised", expr: "surprise" }, b: { who: "segador", pose: "point", expr: "neutral" } },
  { s: "T11", cap: "CAP 4", l1: "LA", l2: "COMMONWEALTH 🏙️", c1: "#6ad0ff", bg: "cw", a: { who: "eugene", pose: "surprised", expr: "surprise" }, b: { who: "princess", pose: "cheer", expr: "joy" } },
  { s: "T11", cap: "CAP 5", l1: "DARYL", l2: "y LEAH 💔", c1: "#ff7ab8", bg: "meridian", a: { who: "daryl9", pose: "stand", expr: "surprise" }, b: { who: "leah", pose: "stand", expr: "neutral" } },
  { s: "T11", cap: "CAP 6", l1: "¡CONNIE", l2: "VOLVIÓ! 💚", c1: "#7dff9a", bg: "bosque", a: { who: "connie", pose: "cheer", expr: "joy" }, b: { who: "kelly", pose: "cheer", expr: "joy" } },
  { s: "T11", cap: "CAP 7", l1: "POPE", l2: "está loco 🔥", c1: "#ff4a4a", bg: "meridianFuego", a: { who: "pope", pose: "armsUp", expr: "anger" }, b: { who: "daryl9", pose: "surprised", expr: "surprise" } },
  { s: "T11", cap: "CAP 8", l1: "CAE", l2: "POPE 👑", c1: "#ffb03a", bg: "meridianFuego", a: { who: "leah", pose: "point", expr: "focus" }, b: { who: "pope", pose: "surprised", expr: "surprise" } },
  { s: "T11", cap: "CAP 9", l1: "STEPHANIE", l2: "era MAX 🎭", c1: "#ff7ab8", bg: "cw", a: { who: "eugene", pose: "surprised", expr: "surprise" }, b: { who: "max", pose: "sad", expr: "sadness" } },
  { s: "T11", cap: "CAP 10", l1: "LLEGÓ", l2: "LANCE 😏", c1: "#ffb03a", bg: "cwFiesta", a: { who: "lance", pose: "wave", expr: "joy" }, b: { who: "carol9", pose: "crossed", expr: "focus" } },
  { s: "T11", cap: "CAP 11", l1: "GENTE QUE", l2: "DESAPARECE 👻", c1: "#ff4a4a", bg: "bosque", a: { who: "daryl9", pose: "think", expr: "anger" }, b: { who: "rosita", pose: "point", expr: "focus" } },
  { s: "T11", cap: "CAP 12", l1: "¡NEGAN", l2: "SERÁ PAPÁ! 👶", c1: "#7dff9a", bg: "hilltop", a: { who: "negan9", pose: "cheer", expr: "joy" }, b: { who: "annie", pose: "wave", expr: "joy" } },
  { s: "T11", cap: "CAP 13", l1: "ERA UNA", l2: "TRAMPA 🔒", c1: "#ff4a4a", bg: "lago", a: { who: "aaron", pose: "armsUp", expr: "surprise" }, b: { who: "toby", pose: "crossed", expr: "joy" } },
  { s: "T11", cap: "CAP 14", l1: "EL HIJO", l2: "de Pamela 😈", c1: "#ff4a4a", bg: "cwFiesta", a: { who: "sebastian", pose: "shrug", expr: "joy" }, b: { who: "princess", pose: "hold", expr: "focus" } },
  { s: "T11", cap: "CAP 15", l1: "LA CIUDAD", l2: "se rompe 💥", c1: "#ffb03a", bg: "oficina", a: { who: "pamela", pose: "point", expr: "anger" }, b: { who: "lance", pose: "think", expr: "focus" } },
  { s: "T11", cap: "CAP 16", l1: "CULPARON", l2: "a Eugene ⛓️", c1: "#ff4a4a", bg: "cwNoche", a: { who: "eugene", pose: "armsUp", expr: "surprise" }, b: { who: "lance", pose: "point", expr: "anger" } },
  { s: "T11", cap: "CAP 17", l1: "EL", l2: "JUICIO ⚖️", c1: "#ffb03a", bg: "tribunal", a: { who: "yumiko", pose: "point", expr: "focus" }, b: { who: "eugene", pose: "sad", expr: "sadness" } },
  { s: "T11", cap: "CAP 18", l1: "SE LLEVARON", l2: "a los chicos 😢", c1: "#ff4a4a", bg: "alexandria", a: { who: "judith", pose: "armsUp", expr: "surprise" }, b: { who: "lance", pose: "crossed", expr: "joy" } },
  { s: "T11", cap: "CAP 19", l1: "LOS MUERTOS", l2: "CAMBIAN 🧟", c1: "#7dff9a", bg: "campoPresos", a: { who: "negan9", pose: "point", expr: "surprise" }, b: { who: "maggie10", pose: "surprised", expr: "surprise" } },
  { s: "T11", cap: "CAP 20", l1: "DARYL", l2: "vs LEAH 💔", c1: "#ff4a4a", bg: "bosque", a: { who: "daryl9", pose: "angry", expr: "anger" }, b: { who: "leah", pose: "angry", expr: "anger" } },
  { s: "T11", cap: "CAP 21", l1: "LA", l2: "GRAN FUGA 🏃", c1: "#ffb03a", bg: "campoPresos", a: { who: "maggie10", pose: "point", expr: "focus" }, b: { who: "negan9", pose: "cheer", expr: "focus" } },
  { s: "T11", cap: "CAP 22", l1: "EL RESCATE", l2: "de los chicos 🦸", c1: "#7dff9a", bg: "puesto", a: { who: "maggie10", pose: "angry", expr: "anger" }, b: { who: "lance", pose: "surprised", expr: "surprise" } },
  { s: "T11", cap: "CAP 23", l1: "LA MANADA", l2: "ENTRA 🧟", c1: "#ff4a4a", bg: "cwHorda", a: { who: "daryl9", pose: "hold", expr: "focus" }, b: { who: "rosita", pose: "sad", expr: "sadness" } },
  { s: "T11", cap: "CAP 24", l1: "EL", l2: "FINAL 🏁", c1: "#ffe14d", bg: "cw", a: { who: "daryl9", pose: "wave", expr: "joy" }, b: { who: "carol9", pose: "wave", expr: "joy" } },
];

export const MiniaturaTWDT11: React.FC = () => (
  <AbsoluteFill style={{ background: "#0a0a10", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -200, top: -620, width: 1080, height: 1920, scale: "1.3", transformOrigin: "0 0" }}>
      <Commonwealth t={1} night />
    </div>
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(10,10,16,0.95) 0%, rgba(10,10,16,0.6) 45%, rgba(10,10,16,0) 75%)" }} />
    <div style={{ position: "absolute", left: 520, top: -360, width: 1080, height: 1920, scale: "0.72", transformOrigin: "0 0" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <Figure who="daryl9" x={420} y={1560} scale={2.3} facing={1} pose={POSES.crossed(8)} expression="focus" showName={false} />
        <Figure who="pamela" x={900} y={1560} scale={2.3} facing={-1} pose={POSES.point(12)} expression="anger" showName={false} />
      </svg>
    </div>
    <div style={{ position: "absolute", left: 30, top: 34, fontFamily: FONT, fontWeight: 700, lineHeight: 0.92 }}>
      <div style={{ fontSize: 58, color: "#e8e8e8", ...stroke(12), letterSpacing: 3 }}>THE WALKING DEAD</div>
      <div style={{ fontSize: 140, color: "#ff3a3a", ...stroke(20), rotate: "-3deg", marginTop: 6 }}>TEMPORADA 11</div>
      <div style={{ fontSize: 96, color: "#ffe14d", ...stroke(16), rotate: "-3deg" }}>COMPLETA</div>
      <div style={{ marginTop: 22, display: "inline-block", fontSize: 44, color: "#0a0a10", background: "#fff", border: "6px solid #0a0a10", borderRadius: 22, padding: "6px 24px", rotate: "2deg" }}>La Commonwealth y el gran final 🏁</div>
    </div>
  </AbsoluteFill>
);
