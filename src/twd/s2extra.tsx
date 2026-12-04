/**
 * Escenas extra de la T2 (solo para la versión larga horizontal): más detalle de la historia,
 * cada una se inserta después de una escena de su capítulo (ver specs/twd2x/xN.json → "after").
 */
import React from "react";
import { INK } from "../characters/cast";
import { SceneSpec } from "../engine/types";
import { kf } from "../lib/pose";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Radio } from "./sets";
import { BosqueNoche } from "./sets3";
import { Atasco, Auto, Barrio, CuartoGranja, Granja, Pantano, Rosa, Ruta, SalaGranja } from "./sets3";
import { Pistola } from "./weapons";
import { C, Card, RED, W, fall, hide, jump, lie, showAt } from "./s2c1";
import d1 from "../data/w2x1.audio.json";
import d2 from "../data/w2x2.audio.json";
import d3 from "../data/w2x3.audio.json";
import d4 from "../data/w2x4.audio.json";
import d5 from "../data/w2x5.audio.json";
import d6 from "../data/w2x6.audio.json";
import d7 from "../data/w2x7.audio.json";
import d8 from "../data/w2x8.audio.json";
import d9 from "../data/w2x9.audio.json";
import d10 from "../data/w2x10.audio.json";
import d11 from "../data/w2x11.audio.json";
import d12 from "../data/w2x12.audio.json";
import d13 from "../data/w2x13.audio.json";

const Walkie: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={-10} y={-40} width={22} height={44} rx={5} fill="#2a2a30" />
    <line x1={6} y1={-40} x2={6} y2={-64} strokeWidth={4} />
  </g>
);
const Plato: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <ellipse cx={20} cy={0} rx={34} ry={9} fill="#f4f4f4" />
    <ellipse cx={20} cy={-6} rx={18} ry={7} fill="#c8803a" />
  </g>
);
const Botella: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={0} y={-36} width={18} height={36} rx={5} fill="#9ad0f0" />
    <rect x={4} y={-46} width={10} height={10} fill="#3a7ac8" />
  </g>
);
const Lazo: React.FC = () => (
  <g stroke={INK} strokeWidth={3}>
    <line x1={0} y1={0} x2={150} y2={-40} strokeWidth={7} stroke="#a07a40" />
    <circle cx={160} cy={-44} r={16} fill="none" stroke="#a88a50" strokeWidth={5} />
  </g>
);
const Rama: React.FC = () => <g stroke={INK} strokeWidth={3}><path d="M 0 0 L 70 -50 M 40 -28 l 10 -22" stroke="#6a4a2a" strokeWidth={8} fill="none" /></g>;
const Humo: React.FC<{ t: number }> = ({ t }) => (
  <W>
    {[0, 1, 2, 3].map((i) => (
      <circle key={i} cx={1300 + Math.sin(t + i) * 30 + i * 20} cy={900 - ((t * 40 + i * 120) % 500)} r={60 + i * 18} fill="#555" opacity={0.35} />
    ))}
  </W>
);
const AutoEncima: React.FC<{ x: number }> = ({ x }) => <W><Auto x={x} y={1850} c="#3a5a8a" s={2.4} /></W>;

type Mk = (w: (sc: string, word: string, nth?: number) => number, D: (id: string) => number) => SceneSpec;

const MK: Record<number, Mk> = {
  1: (w, D) => ({
    bg: ({ t }) => (t < w("x", "nadie") - 0.2 ? <Atasco t={t} /> : <Radio t={t} on={0} />),
    chars: [
      C("rick", "Rick", 420, [{ t: 0.2, talk: w("x", "nadie") - 0.6 }, { t: 0, expr: "focus" }, { t: w("x", "atlanta"), expr: "sadness" }, hide(w("x", "nadie") - 0.2)], { holding: () => <Walkie /> }),
      C("lori", "Lori", 760, [{ t: 0, expr: "sadness" }, { t: w("x", "atlanta"), look: -1 }, hide(w("x", "nadie") - 0.2)], { facing: -1 }),
    ],
    sfx: [{ t: 0.2, s: "static", v: 0.5 }, { t: w("x", "nadie"), s: "static", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("x", "atlanta") - 0.2} text="📻 MENSAJE PARA MORGAN" />
        <Card t={t} t0={w("x", "atlanta") - 0.2} t1={w("x", "nadie") - 0.2} text="🚫 NO VAYAS A ATLANTA" color={RED} />
        <Card t={t} t0={w("x", "nadie") - 0.2} t1={D("x") + 0.2} text="🔇 NADIE CONTESTA" />
      </>
    ),
  }),
  2: (w, D) => ({
    bg: ({ t }) => <Atasco t={t} />,
    chars: [
      C("carol", "Carol", 360, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("x", "promete"), look: 1 }], { y: 1640 }),
      C("daryl", "Daryl", 1100, [{ t: w("x", "daryl") - 0.3, walk: 600, dur: 1 }, { t: w("x", "deja") + 0.4, pose: "hold", dur: 1.4 }, { t: w("x", "promete"), talk: 2 }], { facing: -1, holding: (t) => (t < w("x", "promete") ? <Botella /> : null) }),
    ],
    fx: ({ t }) => (t > w("x", "promete") ? <W><g transform="translate(470 1630)"><Botella /></g></W> : null),
    sfx: [{ t: w("x", "deja") + 0.5, s: "clank", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("x", "daryl") - 0.2} text="💔 CAROL NO SE MUEVE" color={RED} />
        <Card t={t} t0={w("x", "promete") - 0.2} t1={D("x") + 0.2} text="🤞 DARYL LE PROMETE" />
      </>
    ),
  }),
  3: (w, D) => ({
    bg: ({ t }) => <Granja t={t} />,
    chars: [
      C("rick", "Rick", 420, [{ t: 0, expr: "sadness" }, { t: w("x", "desmaya") - 0.1, rot: -90, dur: 0.45 }, { t: w("x", "levanta"), rot: 0, dur: 0.6 }, { t: w("x", "levanta") + 0.6, expr: "neutral" }]),
      C("hershel", "Hershel", 900, [{ t: w("x", "desmaya") + 0.2, walk: 600, dur: 0.8 }, { t: w("x", "levanta"), pose: "hold", dur: 0.8 }, { t: w("x", "dice"), talk: 3 }, { t: w("x", "dice"), pose: "point", dur: 1.2 }], { facing: -1 }),
    ],
    sfx: [{ t: w("x", "desmaya") + 0.35, s: "hit", v: 0.5 }],
    shake: [[w("x", "desmaya") + 0.35, 0.3, 0.6]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("x", "desmaya") - 0.1} text="🩸 DONÓ DEMASIADA SANGRE" color={RED} />
        <Card t={t} t0={w("x", "desmaya") - 0.1} t1={w("x", "dice") - 0.2} text="😵 RICK SE DESMAYA" />
        <Card t={t} t0={w("x", "dice") - 0.2} t1={D("x") + 0.2} text="🍲 “TENÉS QUE COMER”" />
      </>
    ),
  }),
  4: (w, D) => ({
    bg: ({ t }) => <CuartoGranja t={t} tray={false} />,
    chars: [
      C("carl", "Carl", 430, [lie(-90), { t: 0, expr: "sleep" }, { t: w("x", "despierta"), expr: "neutral" }, { t: w("x", "pregunta"), talk: 1.5 }, { t: w("x", "prometer"), expr: "focus" }], { y: 1300 }),
      C("rick", "Rick", 860, [{ t: 0, expr: "joy" }, { t: w("x", "siguen") - 0.3, talk: 1.8 }, { t: w("x", "prometer"), pose: "hold", dur: 1.5 }], { facing: -1 }),
      C("lori", "Lori", 260, [{ t: 0, expr: "joy" }, { t: w("x", "sophia"), expr: "sadness" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("x", "pregunta") - 0.2} text="🛏️ CARL DESPIERTA" />
        <Card t={t} t0={w("x", "pregunta") - 0.2} t1={w("x", "prometer") - 0.2} text="❓ “¿Y SOPHIA?”" color={RED} />
        <Card t={t} t0={w("x", "prometer") - 0.2} t1={D("x") + 0.2} text="🤝 “PROMETEME QUE NO VAN A PARAR”" />
      </>
    ),
  }),
  5: (w, D) => ({
    bg: ({ t }) => <CuartoGranja t={t} tray={false} />,
    chars: [
      C("daryl", "Daryl", 430, [lie(-90), { t: 0, expr: "sadness" }, { t: w("x", "beso"), expr: "surprise" }, { t: w("x", "hoy"), expr: "joy" }], { y: 1300 }),
      C("carol", "Carol", 1150, [{ t: 0.3, walk: 820, dur: 1.2 }, { t: 1.6, pose: "hold", dur: 1.2 }, { t: w("x", "beso") - 0.2, move: { x: 720 }, dur: 0.3 }, { t: w("x", "dice"), talk: 3 }, { t: 0, expr: "joy" }], { facing: -1, holding: (t) => (t < w("x", "beso") ? <Plato /> : null) }),
    ],
    fx: ({ t }) => (t > w("x", "beso") ? <W><g transform="translate(900 1330)"><Plato /></g></W> : null),
    sfx: [{ t: w("x", "beso"), s: "pop", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("x", "beso") - 0.2} text="🍽️ CAROL LE TRAE COMIDA" />
        <Card t={t} t0={w("x", "beso") - 0.2} t1={D("x") + 0.2} text="💛 “HICISTE MÁS QUE SU PADRE”" />
      </>
    ),
  }),
  6: (w, D) => ({
    bg: ({ t }) => (t < w("x", "frenan") + 0.4 ? <Barrio t={t} /> : <Ruta t={t} />),
    chars: [
      C("shaneb", "Shane", 300, [hide(0), showAt(w("x", "frenan") + 0.4), { t: w("x", "besan") - 0.3, move: { x: 340 }, dur: 0.3 }, { t: 0, expr: "joy" }], { y: 1880 }),
      C("andrea", "Andrea", 520, [hide(0), showAt(w("x", "frenan") + 0.4), { t: w("x", "besan") - 0.3, move: { x: 470 }, dur: 0.3 }, { t: 0, expr: "joy" }], { y: 1880, facing: -1 }),
      C("shaneb", "Shane", 340, [{ t: 0.2, walk: 600, dur: 1.4 }, hide(w("x", "frenan") + 0.4)], { holding: () => <Pistola /> }),
      C("andrea", "Andrea", 120, [{ t: 0.2, walk: 420, dur: 1.4 }, hide(w("x", "frenan") + 0.4)]),
    ],
    fx: ({ t }) => (
      <>
        {t > w("x", "frenan") + 0.4 ? <AutoEncima x={400} /> : null}
        {t > w("x", "besan") && t < w("x", "andrea", 1) ? <W><text x={420} y={1230} fontSize={110} textAnchor="middle">❤️</text></W> : null}
      </>
    ),
    sfx: [{ t: w("x", "frenan"), s: "engine", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("x", "besan") - 0.2} text="🚗 FRENAN EN LA RUTA" />
        <Card t={t} t0={w("x", "besan") - 0.2} t1={D("x") + 0.2} text="💋 SHANE Y ANDREA" color={RED} />
      </>
    ),
  }),
  7: (w, D) => ({
    bg: ({ t }) => <Pantano t={t} />,
    chars: [
      C("zombi1", "", 640, [{ t: 0.3, walk: 400, dur: 4 }, { t: w("x", "cura"), walk: 300, dur: 3 }]),
      C("zombi2", "", 920, [{ t: 0.3, walk: 680, dur: 4 }, { t: w("x", "cura"), walk: 580, dur: 3 }]),
      C("rick", "Rick", 820, [{ t: 0.3, walk: 580, dur: 4 }, { t: w("x", "cura"), walk: 480, dur: 3 }, { t: 0, expr: "focus" }], { facing: -1, holding: () => <g transform="scale(-1 1)"><Lazo /></g> }),
      C("hershel", "Hershel", 530, [{ t: 0.3, walk: 290, dur: 4 }, { t: w("x", "cura"), walk: 190, dur: 3 }, { t: w("x", "cree"), talk: 3 }], { facing: -1, holding: () => <g transform="scale(-1 1)"><Lazo /></g> }),
    ],
    sfx: [{ t: 0.5, s: "roar", v: 0.4 }, { t: w("x", "cura"), s: "splash", v: 0.3 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("x", "cree") - 0.2} text="🐕 COMO SI FUERAN PERROS" color={RED} />
        <Card t={t} t0={w("x", "cree") - 0.2} t1={D("x") + 0.2} text="💉 HERSHEL CREE EN UNA CURA" />
      </>
    ),
  }),
  8: (w, D) => ({
    bg: ({ t }) => <SalaGranja t={t} dusk />,
    under: () => <W><Rosa x={300} y={1420} s={1.4} /></W>,
    chars: [
      C("carol", "Carol", 460, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("x", "llorar") - 0.3, talk: 3 }], { y: 1640 }),
      C("daryl", "Daryl", 1100, [{ t: w("x", "daryl") - 0.3, walk: 760, dur: 1.1 }, { t: w("x", "consolarla"), pose: "hold", dur: 1.2 }, { t: w("x", "llorar"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("x", "daryl") - 0.2} text="🥀 LA ROSA CHEROQUÍ" />
        <Card t={t} t0={w("x", "llorar") - 0.3} t1={D("x") + 0.2} text="💔 “MI HIJA MURIÓ HACE MUCHO”" color={RED} />
      </>
    ),
  }),
  9: (w, D) => ({
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("lori", "Lori", 120, [{ t: 0.1, walk: 560, dur: 2.5 }, { t: 0, expr: "sadness" }, { t: w("x", "agarra") - 0.2, look: 1 }, { t: w("x", "clava") - 0.1, pose: "hold", dur: 0.6 }, { t: w("x", "clava"), expr: "anger" }, { t: w("x", "sigue") + 0.2, walk: 1300, dur: 3 }, { t: w("x", "sigue"), expr: "focus" }], { bleed: true, holding: (t) => (t > w("x", "agarra") - 0.1 && t < w("x", "clava") + 0.3 ? <Rama /> : null) }),
      C("zombi3", "", 1300, [{ t: w("x", "muerto") - 0.3, walk: 760, dur: 2.2 }, { t: w("x", "clava") + 0.1, rot: 90, dur: 0.45 }]),
    ],
    sfx: [{ t: w("x", "muerto"), s: "roar", v: 0.6 }, { t: w("x", "clava") + 0.05, s: "hit", v: 0.8 }],
    shake: [[w("x", "clava") + 0.05, 0.3, 0.8]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("x", "muerto") - 0.2} text="🩸 SOLA Y LASTIMADA" color={RED} />
        <Card t={t} t0={w("x", "muerto") - 0.2} t1={w("x", "clava") - 0.1} text="🧟 OTRO MUERTO LA SIGUE" />
        <Card t={t} t0={w("x", "clava") - 0.1} t1={D("x") + 0.2} text="🌿 SE LA CLAVA EN LA CABEZA" color={RED} />
      </>
    ),
  }),
  10: (w, D) => ({
    bg: ({ t }) => <Ruta t={t} speed={1} />,
    chars: [
      C("shaneb", "Shane", 300, [{ t: w("x", "shane"), talk: 1.5 }, { t: w("x", "rick"), look: 1 }, { t: w("x", "bebé"), expr: "surprise" }], { y: 1880 }),
      C("rick", "Rick", 470, [{ t: 0, expr: "focus" }, { t: w("x", "rick"), talk: 4 }, { t: w("x", "rick"), look: -1 }], { y: 1880 }),
    ],
    fx: () => <AutoEncima x={400} />,
    sfx: [{ t: 0.1, s: "engine", v: 0.5 }, { t: w("x", "bebé"), s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("x", "rick") - 0.2} text="🚗 SHANE HABLA DE LORI" />
        <Card t={t} t0={w("x", "rick") - 0.2} t1={w("x", "bebé") - 0.4} text="😐 “SÉ LO DE USTEDES”" color={RED} />
        <Card t={t} t0={w("x", "bebé") - 0.4} t1={D("x") + 0.2} text="👶 “PUEDE SER TUYO”" color={RED} />
      </>
    ),
  }),
  11: (w, D) => ({
    bg: ({ t }) => <Granja t={t} />,
    chars: [
      C("glenn", "Glenn", 380, [{ t: w("x", "glenn", 1) - 0.1, talk: 1.6 }, { t: w("x", "quiere"), expr: "joy" }]),
      C("maggie", "Maggie", 700, [{ t: 0, expr: "neutral" }, { t: w("x", "quiere"), expr: "surprise" }, { t: w("x", "maggie", 1), talk: 2 }, { t: w("x", "maggie", 1), expr: "joy" }, { t: w("x", "también") , move: { x: 560 }, dur: 0.4 }], { facing: -1 }),
    ],
    fx: ({ t }) => (t > w("x", "también") + 0.2 ? <W><text x={470} y={kf(t, [w("x", "también") + 0.2, D("x")], [1050, 900])} fontSize={110} textAnchor="middle">❤️</text></W> : null),
    sfx: [{ t: w("x", "también") + 0.2, s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("x", "quiere") - 0.2} text="🌅 SOLOS EN EL PORCHE" />
        <Card t={t} t0={w("x", "quiere") - 0.2} t1={D("x") + 0.2} text="❤️ “YO TAMBIÉN TE QUIERO”" color={RED} />
      </>
    ),
  }),
  12: (w, D) => ({
    bg: ({ t }) => <SalaGranja t={t} dusk />,
    chars: [
      C("lori", "Lori", 400, [{ t: w("x", "lori") - 0.1, talk: D("x") - 1.5 }, { t: 0, expr: "sadness" }, { t: w("x", "peligroso"), expr: "anger" }]),
      C("rick", "Rick", 700, [{ t: 0, expr: "focus" }, { t: w("x", "bebé"), expr: "surprise" }, { t: w("x", "parar"), expr: "anger" }], { facing: -1 }),
    ],
    sfx: [{ t: w("x", "peligroso"), s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("x", "peligroso") - 0.2} text="🤫 LORI LE ADVIERTE" />
        <Card t={t} t0={w("x", "peligroso") - 0.2} t1={D("x") + 0.2} text="⚠️ “SHANE ES PELIGROSO”" color={RED} />
      </>
    ),
  }),
  13: (w, D) => ({
    bg: ({ t }) => (t < w("x", "hershel") - 0.2 ? <Atasco t={t} /> : <Granja t={t} fire={1} />),
    chars: [
      C("rick", "Rick", 240, [hide(w("x", "hershel") - 0.2), { t: 0, expr: "sadness" }]),
      C("carl", "Carl", 380, [hide(w("x", "hershel") - 0.2)]),
      C("glenn", "Glenn", 560, [hide(w("x", "hershel") - 0.2)]),
      C("maggie", "Maggie", 700, [hide(w("x", "hershel") - 0.2), { t: 0, expr: "sadness" }], { facing: -1 }),
      C("daryl", "Daryl", -200, [{ t: 0.4, walk: 880, dur: 1.4 }, hide(w("x", "hershel") - 0.2)], { facing: -1 }),
      C("hershel", "Hershel", 400, [hide(0), showAt(w("x", "hershel") - 0.2), { t: 0, expr: "sadness" }, { t: w("x", "noche"), pose: "sad", dur: 99 }], { facing: -1 }),
      C("beth", "Beth", 220, [hide(0), showAt(w("x", "hershel") - 0.2), { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    fx: ({ t }) => (t > w("x", "hershel") - 0.2 ? <Humo t={t} /> : null),
    sfx: [{ t: w("x", "hershel"), s: "fire", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("x", "hershel") - 0.2} text="🛣️ SE REENCUENTRAN" />
        <Card t={t} t0={w("x", "hershel") - 0.2} t1={D("x") + 0.2} text="🔥 HERSHEL LO PERDIÓ TODO" color={RED} />
      </>
    ),
  }),
};

const DATA: Record<number, unknown> = { 1: d1, 2: d2, 3: d3, 4: d4, 5: d5, 6: d6, 7: d7, 8: d8, 9: d9, 10: d10, 11: d11, 12: d12, 13: d13 };

export const TWD2X: HorrorDef[] = Object.keys(MK).map((k) => {
  const n = Number(k);
  const T = tools(DATA[n], `w2x${n}`);
  return {
    id: `w2x${n}`,
    audio: T.audio,
    scenes: { x: MK[n](T.w, T.D) },
    hook: "",
    hookScene: "x",
    hookAt: 0,
    question: "",
  };
});

// evita advertencias de imports usados solo en algunas escenas
void [BosqueNoche, fall, jump];
