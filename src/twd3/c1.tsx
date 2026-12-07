import React from "react";
import { INK } from "../characters/cast";
import { SceneSpec } from "../engine/types";
import { kf } from "../lib/pose";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { CasaVacia } from "../twd/sets";
import { Granja } from "../twd/sets3";
import { Ballesta, Hacha, Pistola } from "../twd/weapons";
import { C, Card, RED, W, hide, lie, showAt, zs } from "./kit";
import { Cafeteria, Celdas, Linterna, Negro, Pasillo, Prision, PrisionLejos } from "./sets4";
import data from "../data/w3c1.audio.json";

const T = tools(data, "w3c1");
const { w, D } = T;

export const Fogata: React.FC<{ t: number; x: number; y: number; s?: number }> = ({ t, x, y, s = 1 }) => (
  <W>
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4}>
      <circle cx={0} cy={-40} r={160} fill="#f0a020" opacity={0.18} stroke="none" />
      <path d="M -60 0 L 60 -20 M -60 -20 L 60 0" stroke="#6a4020" strokeWidth={14} />
      <path d={`M -36 -10 q ${10 + Math.sin(t * 9) * 8} -70 36 -110 q 26 50 36 110 Z`} fill="#e8601a" />
      <path d={`M -18 -10 q ${6 + Math.cos(t * 11) * 6} -40 18 -64 q 14 30 18 64 Z`} fill="#f8c040" stroke="none" />
    </g>
  </W>
);
const Lata: React.FC = () => <g stroke={INK} strokeWidth={3}><rect x={0} y={-36} width={30} height={38} rx={4} fill="#e8a040" /><rect x={0} y={-26} width={30} height={14} fill="#f4e8c8" /></g>;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => (t < w("a", "ahora") - 0.2 ? <Granja t={t} fire={1} night /> : <Prision t={t} inside={false} dusk walkers={0} />),
    chars: [
      C("rick", "Rick", 540, [{ t: 0, expr: "sadness" }, hide(w("a", "ahora") - 0.2)]),
      C("rick3", "Rick", 300, [hide(0), showAt(w("a", "ahora") - 0.2), { t: w("a", "ahora"), walk: 520, dur: 3 }, { t: 0, expr: "sadness" }]),
      C("lori3", "Lori", 120, [hide(0), showAt(w("a", "ahora") - 0.2), { t: w("a", "ahora"), walk: 330, dur: 3 }, { t: 0, expr: "sadness" }]),
      C("carl3", "Carl", -40, [hide(0), showAt(w("a", "ahora") - 0.2), { t: w("a", "ahora"), walk: 170, dur: 3 }]),
      C("daryl3", "Daryl", 700, [hide(0), showAt(w("a", "ahora") - 0.2), { t: w("a", "ahora"), walk: 760, dur: 3 }], { holding: () => <Ballesta /> }),
    ],
    sfx: [{ t: 0.1, s: "fire", v: 0.5 }, { t: w("a", "ahora"), s: "wind", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN LA TEMPORADA *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={w("a", "nadie") - 0.2} text="⏳ *8 MESES* DESPUÉS" />
        <Card t={t} t0={w("a", "nadie") - 0.2} t1={D("a") + 0.2} text="😶 NADIE *SONRÍE*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <CasaVacia t={t} />,
    chars: [
      C("rick3", "Rick", 380, [{ t: w("b", "cajones") - 0.3, pose: "hold", dur: 1.4 }, { t: w("b", "vacías"), expr: "sadness" }, { t: w("b", "barba") - 0.2, look: 1 }]),
      C("lori3", "Lori", 620, [{ t: 0, expr: "sadness" }, { t: w("b", "panza") - 0.2, pose: "hold", dur: 1.5 }], { facing: -1 }),
      C("carl3", "Carl", 820, [{ t: w("b", "carl") - 0.2, walk: 760, dur: 0.6 }, { t: 0, expr: "focus" }], { facing: -1 }),
    ],
    fx: ({ t }) => (t > w("b", "vacías") - 0.3 && t < w("b", "barba") ? <W><g transform="translate(470 1400)"><Lata /></g><g transform="translate(520 1420) rotate(80)"><Lata /></g></W> : null),
    sfx: [{ t: w("b", "cajones"), s: "creak", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "rick") - 0.2} text="🥫 SOLO *LATAS VACÍAS*" />
        <Card t={t} t0={w("b", "rick") - 0.2} t1={w("b", "lori") - 0.1} text="🧔 RICK, CON *BARBA*" />
        <Card t={t} t0={w("b", "lori") - 0.1} t1={w("b", "carl") - 0.1} text="🤰 LORI, *EMBARAZADA*" />
        <Card t={t} t0={w("b", "carl") - 0.1} t1={D("b") + 0.2} text="🤠 CARL *CRECIÓ*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <CasaVacia t={t} albums={false} />,
    chars: [
      C("daryl3", "Daryl", 160, [{ t: 0.2, pose: "sit", dur: 99 }, { t: 0, expr: "neutral" }], { y: 1640 }),
      C("lori3", "Lori", 440, [{ t: w("c", "mamá"), expr: "joy" }, { t: w("c", "rick"), expr: "sadness" }]),
      C("carl3", "Carl", 760, [{ t: w("c", "duraznos") - 0.4, walk: 560, dur: 0.8 }, { t: w("c", "da"), pose: "hold", dur: 1 }, { t: 0, expr: "joy" }], { facing: -1, holding: (t) => (t < w("c", "mamá") + 0.2 ? <Lata /> : null) }),
      C("rick3", "Rick", 1000, [{ t: 0, expr: "sadness" }], { facing: 1 }),
    ],
    sfx: [{ t: w("c", "duraznos"), s: "pop", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "carl") - 0.2} text="🐶 *COMIDA* DE PERRO" />
        <Card t={t} t0={w("c", "carl") - 0.2} t1={w("c", "rick") - 0.2} text="🍑 DURAZNOS PARA *MAMÁ*" />
        <Card t={t} t0={w("c", "rick") - 0.2} t1={D("c") + 0.2} text="💔 RICK Y LORI *NO SE HABLAN*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <PrisionLejos t={t} />,
    chars: [C("rick3", "Rick", 300, [{ t: 0.2, walk: 460, dur: 1.2 }, { t: 0, expr: "focus" }, { t: w("d", "sonríe"), expr: "joy" }, { t: w("d", "sonríe"), pose: "point", dur: 1.5 }], { y: 1700 })],
    sfx: [{ t: 0.4, s: "wind", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.3} t1={w("d", "muertos") - 0.2} text="🏢 UNA *PRISIÓN*" />
        <Card t={t} t0={w("d", "muertos") - 0.2} t1={w("d", "sonríe") - 0.2} text="🧟 GUARDIAS *MUERTOS*" color={RED} />
        <Card t={t} t0={w("d", "sonríe") - 0.2} t1={D("d") + 0.2} text="🏠 SU *NUEVO HOGAR*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Prision t={t} walkers={t < w("e", "caen") ? 0.6 : 0.1} />,
    chars: [
      C("rick3", "Rick", 440, [{ t: w("e", "círculo"), expr: "focus" }, { t: w("e", "caen"), pose: "point", dur: 2 }], { facing: -1, holding: () => <Pistola /> }),
      C("daryl3", "Daryl", 640, [{ t: w("e", "caen") + 0.3, pose: "point", dur: 2 }], { holding: () => <Ballesta /> }),
      C("maggie", "Maggie", 300, [], { facing: -1, holding: () => <Pistola /> }),
      C("carol3", "Carol", 780, [], { holding: () => <Pistola /> }),
      C("tdog", "T-Dog", 540, [{ t: 0, expr: "focus" }], { y: 1560 }),
      ...zs(3, -300, 120, w("e", "acercan") - 1, 1.6, { who: ["zguardia"], hideAt: w("e", "caen") + 0.6 }),
      ...zs(3, 1350, 960, w("e", "acercan") - 1, 1.6, { who: ["zguardia"], hideAt: w("e", "caen") + 1.1 }),
    ],
    sfx: [{ t: w("e", "portón"), s: "clank", v: 0.8 }, { t: w("e", "caen"), s: "shot", v: 0.6 }, { t: w("e", "caen") + 0.5, s: "arrow", v: 0.6 }, { t: w("e", "caen") + 1, s: "shot", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "rick") - 0.2} text="🔒 GLENN *CIERRA EL PORTÓN*" />
        <Card t={t} t0={w("e", "rick") - 0.2} t1={w("e", "acercan") - 0.2} text="⭕ *EN CÍRCULO*" />
        <Card t={t} t0={w("e", "acercan") - 0.2} t1={D("e") + 0.2} text="💥 CAEN *UNO TRAS OTRO*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("carl3", "Carl", 360, [{ t: 0.2, walk: 420, dur: 1 }, { t: w("f", "colchones"), expr: "joy" }]),
      C("glenn3", "Glenn", 600, [{ t: w("f", "dormir"), pose: "sit", dur: 99 }, { t: w("f", "dormir"), expr: "sleep" }], { facing: -1 }),
      C("beth", "Beth", 820, [{ t: 0, expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.3, s: "creak", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "dormir") - 0.4} text="🛏️ CELDAS, *COLCHONES*, ENFERMERÍA" />
        <Card t={t} t0={w("f", "dormir") - 0.4} t1={D("f") + 0.2} text="😴 DORMIR *SIN MIEDO*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Prision t={t} night />,
    under: ({ t }) => <Fogata t={t} x={540} y={1640} />,
    chars: [
      C("beth", "Beth", 380, [{ t: 0, pose: "sit", dur: 99 }, { t: w("g", "beth"), talk: w("g", "lori") - w("g", "beth") }, { t: 0, expr: "joy" }], { y: 1640 }),
      C("lori3", "Lori", 720, [{ t: 0, pose: "sit", dur: 99 }, { t: w("g", "lori"), expr: "sadness" }], { y: 1640, facing: -1 }),
      C("hershel3b", "Hershel", 180, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "joy" }], { y: 1640 }),
      C("carol3", "Carol", 900, [{ t: 0, pose: "sit", dur: 99 }], { y: 1640, facing: -1 }),
    ],
    fx: ({ t }) => (t > w("g", "beth") && t < w("g", "lori") ? <W>{[0, 1, 2].map((i) => <text key={i} x={440 + i * 40} y={1320 - ((t * 60 + i * 50) % 160)} fontSize={50} opacity={0.8}>🎵</text>)}</W> : null),
    sfx: [{ t: 0.2, s: "crickets", v: 0.5 }, { t: 0.2, s: "fire", v: 0.3 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "lori") - 0.2} text="🎵 BETH *CANTA*" />
        <Card t={t} t0={w("g", "lori") - 0.2} t1={D("g") + 0.2} text="😢 LORI *LLORA*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Prision t={t} night />,
    under: ({ t }) => <Fogata t={t} x={940} y={1640} s={0.8} />,
    chars: [
      C("lori3", "Lori", 400, [{ t: 0.1, talk: w("h", "hershel", 1) - 0.4 }, { t: 0, expr: "sadness" }, { t: w("h", "volver"), expr: "surprise" }]),
      C("hershel3b", "Hershel", 680, [{ t: 0, expr: "focus" }, { t: w("h", "agarra") - 0.1, move: { x: 560 }, dur: 0.4 }, { t: w("h", "agarra"), pose: "hold", dur: 2 }, { t: w("h", "promete"), talk: 1.6 }], { facing: -1 }),
    ],
    sfx: [{ t: w("h", "volver"), s: "heartbeat", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "volver") - 0.3} text="🤰 «EL BEBÉ *NO SE MUEVE*»" color={RED} />
        <Card t={t} t0={w("h", "volver") - 0.3} t1={w("h", "hershel", 1) - 0.2} text="🧟 «PUEDE *VOLVER*»" color={RED} />
        <Card t={t} t0={w("h", "hershel", 1) - 0.2} t1={D("h") + 0.2} text="🤝 HERSHEL *LE PROMETE*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Pasillo t={t} dark={0.55} />,
    chars: [
      C("rick3", "Rick", 120, [{ t: 0.2, walk: 760, dur: D("i") - 0.4 }, { t: 0, expr: "focus" }], { holding: () => <Linterna /> }),
      C("daryl3", "Daryl", -60, [{ t: 0.2, walk: 580, dur: D("i") - 0.4 }], { holding: () => <Ballesta /> }),
      C("hershel3b", "Hershel", -220, [{ t: 0.2, walk: 420, dur: D("i") - 0.4 }]),
      C("maggie", "Maggie", -380, [{ t: 0.2, walk: 270, dur: D("i") - 0.4 }], { holding: () => <Linterna /> }),
    ],
    sfx: [{ t: 0.3, s: "step", v: 0.5 }, { t: 1.5, s: "step", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "avanzan") - 0.2} text="🏚️ PASILLOS *OSCUROS*" />
        <Card t={t} t0={w("i", "avanzan") - 0.2} t1={D("i") + 0.2} text="🤫 *SIN HACER RUIDO*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Pasillo t={t} dark={0.45} />,
    chars: [
      C("rick3", "Rick", 460, [{ t: 0, expr: "focus" }, { t: w("j", "golpe"), expr: "surprise" }, { t: w("j", "separa"), walk: -300, dur: 1.4, run: true }], { holding: () => <Linterna /> }),
      C("daryl3", "Daryl", 300, [{ t: w("j", "golpe"), expr: "surprise" }, { t: w("j", "separa"), walk: -400, dur: 1.4, run: true }], { holding: () => <Ballesta /> }),
      C("maggie", "Maggie", 160, [{ t: w("j", "golpe"), expr: "surprise" }, { t: w("j", "separa") + 0.1, walk: -460, dur: 1.4, run: true }]),
      ...zs(5, 1400, 760, w("j", "manada") - 0.2, 2.5, { who: ["zguardia"] }),
    ],
    sfx: [{ t: w("j", "golpe"), s: "roar", v: 0.8 }, { t: w("j", "peor"), s: "heartbeat", v: 0.6 }],
    shake: [[w("j", "golpe"), 0.3, 0.6]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("j", "manada") - 0.3} t1={w("j", "peor") - 0.6} text="🪖 MUERTOS *CON CASCOS*" color={RED} />
        <Card t={t} t0={w("j", "peor") - 0.6} t1={D("j") + 0.2} text="⚠️ Y ACÁ VIENE *LO PEOR*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Pasillo t={t} dark={0.65} />,
    chars: [
      C("hershel3b", "Hershel", 360, [{ t: 0.1, walk: 520, dur: 1 }, { t: w("k", "muerde"), expr: "anger" }, { t: w("k", "muerde") + 0.2, rot: 90, dur: 0.45 }]),
      C("zguardia", "", 680, [hide(0), showAt(w("k", "mano") - 0.1), lie(90), { t: w("k", "mano"), move: { x: 620 }, dur: 0.6 }], { facing: -1 }),
      C("maggie", "Maggie", -200, [{ t: w("k", "maggie") - 0.4, walk: 260, dur: 0.6, run: true }, { t: w("k", "maggie") + 0.3, pose: "cower", dur: 99 }, { t: w("k", "maggie"), expr: "surprise" }]),
    ],
    sfx: [{ t: w("k", "mano"), s: "roar", v: 0.7 }, { t: w("k", "muerde"), s: "hit", v: 0.8 }],
    shake: [[w("k", "muerde"), 0.4, 0.9]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("k", "mano") - 0.2} t1={D("k") + 0.2} text="🦷 LE MUERDE *LA PIERNA*" color={RED} />
        <Negro t={t} t0={w("k", "muerde") + 0.05} t1={w("k", "muerde") + 0.35} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Pasillo t={t} dark={0.55} />,
    chars: [
      C("hershel3b", "Hershel", 640, [lie(90), { t: 0, expr: "surprise" }], { y: 1640 }),
      C("rick3", "Rick", 380, [{ t: 0, expr: "focus" }, { t: w("l", "agarra"), pose: "hold", dur: 1 }, { t: w("l", "mira"), expr: "anger" }, { t: w("l", "corta") - 0.2, pose: "armsUp", dur: 0.5 }], { holding: () => <Hacha /> }),
      C("maggie", "Maggie", 860, [{ t: 0, pose: "cower", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    sfx: [{ t: w("l", "corta") + 0.1, s: "hit", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "agarra") - 0.2} text="⏱️ *UN SEGUNDO* PARA DECIDIR" />
        <Card t={t} t0={w("l", "agarra") - 0.2} t1={w("l", "corta")} text="🪓 AGARRA *EL HACHA*" color={RED} />
        <Negro t={t} t0={w("l", "corta")} t1={D("l") + 0.3} />
        <Card t={t} t0={w("l", "corta") + 0.2} t1={D("l") + 0.2} text="😱 LE CORTA *LA PIERNA*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Pasillo t={t} dark={0.6} />,
    chars: [
      C("hershel3", "Hershel", 400, [lie(90), { t: 0, expr: "sleep" }, { t: w("m", "arrastran"), move: { x: 300 }, dur: 1.2 }], { y: 1640 }),
      C("maggie", "Maggie", 160, [{ t: 0, pose: "cower", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("m", "arrastran"), move: { x: 80 }, dur: 1.2 }]),
      C("rick3", "Rick", 620, [{ t: w("m", "cierran") - 0.3, walk: 760, dur: 0.4 }, { t: w("m", "cierran"), pose: "hold", dur: 1.5 }, { t: 0, expr: "anger" }]),
      ...zs(3, 1400, 1000, w("m", "muertos") - 1.4, 1.4, { who: ["zguardia"] }),
    ],
    fx: ({ t }) => <W><rect x={840} y={kf(t, [w("m", "cierran") - 0.1, w("m", "cierran") + 0.3], [500, 820])} width={50} height={kf(t, [w("m", "cierran") - 0.1, w("m", "cierran") + 0.3], [0, 820])} fill="#5a5e5a" stroke={INK} strokeWidth={6} /></W>,
    sfx: [{ t: w("m", "cierran") + 0.2, s: "clank", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "cierran") - 0.2} text="😵 HERSHEL *SE DESMAYA*" />
        <Card t={t} t0={w("m", "cierran") - 0.2} t1={D("m") + 0.2} text="🚪 CIERRAN *JUSTO A TIEMPO*" />
      </>
    ),
  },
  n: {
    bg: ({ t }) => <Cafeteria t={t} bars={false} />,
    chars: [
      C("rick3", "Rick", 160, [{ t: 0, expr: "neutral" }, { t: w("n", "helado") - 0.2, look: 1 }, { t: w("n", "helado"), expr: "surprise" }], { facing: 1 }),
      C("tomas", "Tomás", 560, [{ t: 0, expr: "focus" }, { t: w("n", "pregunta"), talk: 2 }], { facing: -1 }),
      C("axel", "Axel", 720, [{ t: 0, expr: "surprise" }], { facing: -1 }),
      C("bigtiny", "Big Tiny", 860, [], { facing: -1 }),
      C("oscar", "Oscar", 1000, [], { facing: -1 }),
      C("andrew", "Andrew", 420, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    fx: () => <W><g stroke="#2a2a32" strokeWidth={14}>{Array.from({ length: 14 }).map((_, i) => <line key={i} x1={330 + i * 60} y1={700} x2={330 + i * 60} y2={1700} />)}<line x1={330} y1={1100} x2={1110} y2={1100} strokeWidth={18} /></g></W>,
    sfx: [{ t: w("n", "helado"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("n", "cinco") - 0.2} t1={w("n", "pregunta") - 0.2} text="😳 *PRESOS VIVOS*" color={RED} />
        <Card t={t} t0={w("n", "pregunta") - 0.2} t1={D("n") + 0.2} text="❓ «¿Y USTEDES *QUIÉNES SON*?»" />
      </>
    ),
  },
};

export const w3c1: HorrorDef = {
  id: "w3c1",
  audio: T.audio,
  scenes,
  hook: "Encontraron el refugio PERFECTO… lleno de muertos.",
  hookScene: "e",
  hookAt: w("e", "acercan"),
  hookSfx: "roar",
  question: "¿Hubieras cortado la pierna? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 2 👆",
  part: "T3 · CAP 1",
  dyn: true,
};
