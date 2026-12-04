import React from "react";
import { INK } from "../characters/cast";
import { SceneSpec } from "../engine/types";
import { kf } from "../lib/pose";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Ballesta, Cuchillo, Herida, Pistola, Sangre, fire } from "./weapons";
import { BosqueNoche, CampoNoche, Granja, GraneroAdentro, Tumba } from "./sets3";
import { MiniZ } from "./sets2";
import { C, Card, RED, W, fall, hide, jump, lie, showAt } from "./s2c1";
import data from "../data/w2c12.audio.json";

const T = tools(data, "w2c12");
const { w, D } = T;

const Soga: React.FC = () => <g stroke="#a88a50" strokeWidth={7} fill="none"><path d="M -14 -10 q 14 10 28 0 M -14 4 q 14 10 28 0" /></g>;
const Arbol: React.FC<{ x: number }> = ({ x }) => (
  <W>
    <g stroke={INK} strokeWidth={6}>
      <rect x={x - 50} y={500} width={100} height={1130} fill="#4a3424" />
      <circle cx={x} cy={480} r={200} fill="#1e3a24" />
    </g>
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => (t < w("a", "ahora") - 0.2 ? <CampoNoche t={t} /> : <Granja t={t} barn={false} />),
    under: ({ t }) => (t > w("a", "ahora") - 0.2 ? <W><Tumba x={560} y={1640} stone={1} /></W> : null),
    chars: [
      C("dale", "Dale", 360, [lie(90), { t: 0, expr: "sleep" }, hide(w("a", "ahora") - 0.2)]),
      C("daryl", "Daryl", 120, [{ t: w("a", "rematarlo") - 0.3, pose: "hold", dur: 1 }, hide(w("a", "ahora") - 0.2)], { holding: (t) => <Pistola k={fire(t, [w("a", "rematarlo")])} /> }),
      C("rick", "Rick", 300, [hide(0), showAt(w("a", "ahora") - 0.2), { t: 0, pose: "sad", dur: w("a", "promete") }, { t: w("a", "promete"), talk: 3 }, { t: 0, expr: "sadness" }]),
      C("carol", "Carol", 860, [hide(0), showAt(w("a", "ahora") - 0.2), { t: 0, pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1 }),
      C("andrea", "Andrea", 1020, [hide(0), showAt(w("a", "ahora") - 0.2), { t: 0, pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    fx: ({ t }) => (t < w("a", "ahora") - 0.2 ? <><Sangre t={t} t0={0} x={440} y={1560} s={1} seed={10} /><Herida t={t} t0={0} x={440} y={1570} s={1.4} /></> : null),
    sfx: [{ t: w("a", "rematarlo"), s: "shot", v: 1 }, { t: w("a", "entierran"), s: "wind", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO ANTERIOR" />
        <Card t={t} t0={w("a", "entierran") - 0.2} t1={w("a", "promete") - 0.2} text="⚰️ ENTIERRAN A DALE" />
        <Card t={t} t0={w("a", "promete") - 0.2} t1={D("a") + 0.2} text="🤝 NO VAN A MATAR A RANDALL" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => (t < w("b", "noche") - 0.2 ? <Granja t={t} /> : t < w("b", "bosque") - 0.2 ? <GraneroAdentro t={t} /> : <BosqueNoche t={t} />),
    chars: [
      C("shaneb", "Shane", 300, [{ t: 0, expr: "anger" }, { t: 0.2, pose: "crossed", dur: 1.6 }, jump(w("b", "noche") - 0.2, -100), { t: w("b", "entra"), walk: 400, dur: 1 }, { t: w("b", "desata"), pose: "hold", dur: 0.6 }, jump(w("b", "bosque") - 0.2, 260), { t: w("b", "bosque"), walk: 560, dur: 3 }], { holding: (t) => (t > w("b", "bosque") ? <Pistola /> : null) }),
      C("randall", "Randall", 560, [hide(0), showAt(w("b", "noche") - 0.2), { t: 0, pose: "sit", dur: w("b", "desata") + 0.3 }, hide(w("b", "bosque") - 0.2)], { y: 1640, holding: (t) => (t < w("b", "desata") + 0.2 ? <Soga /> : null) }),
      C("randall", "Randall", 480, [hide(0), showAt(w("b", "bosque") - 0.2), { t: w("b", "bosque"), walk: 780, dur: 3 }, { t: 0, pose: "cower", dur: 0.01 }], { blind: true }),
    ],
    fx: ({ t }) => (t > w("b", "desata") && t < w("b", "desata") + 0.8 ? <W>{[0, 1].map((i) => <path key={i} d={`M ${560 + i * 30} ${1440 + (t - w("b", "desata")) * 300} q 10 10 20 0`} stroke="#a88a50" strokeWidth={7} fill="none" />)}</W> : null),
    sfx: [{ t: w("b", "noche"), s: "crickets", v: 0.5 }, { t: w("b", "entra"), s: "creak", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("b", "noche") - 0.2} text="😠 SHANE NO ESTÁ DE ACUERDO" color={RED} />
        <Card t={t} t0={w("b", "desata") - 0.2} t1={D("b") + 0.2} text="🌲 SE LO LLEVA AL BOSQUE" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    chars: [
      C("randall", "Randall", 620, [{ t: 0, expr: "joy" }, { t: 0.2, talk: 2 }, { t: w("c", "promete"), talk: 3 }, { t: w("c", "promete"), pose: "armsUp", dur: 1.5 }, { t: w("c", "rompe"), expr: "sleep" }, fall(w("c", "cuello") + 0.1, 90)], { blind: true }),
      C("shaneb", "Shane", 360, [{ t: 0, expr: "focus" }, { t: w("c", "escucha"), walk: 560, dur: 0.6 }, { t: w("c", "rompe") - 0.15, pose: "armsUp", dur: 0.4 }, { t: w("c", "rompe"), expr: "anger" }]),
    ],
    sfx: [{ t: w("c", "rompe") + 0.05, s: "hit", v: 1 }, { t: w("c", "cuello"), s: "crash", v: 0.4 }],
    shake: [[w("c", "rompe"), 0.6, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("c", "escucha") - 0.2} text={"🙏 “ME PUEDO UNIR A TU GRUPO”"} />
        <Card t={t} t0={w("c", "rompe") - 0.1} t1={D("c") + 0.2} text="💀 LE ROMPE EL CUELLO" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    under: () => <Arbol x={760} />,
    chars: [
      C("randall", "Randall", 300, [lie(90), { t: 0, expr: "sleep" }], { blind: true }),
      C("shaneb", "Shane", 560, [{ t: 0, expr: "anger" }, ...[0, 0.5, 1, 1.5].map((d) => ({ t: w("d", "golpea") + d, move: { x: 640 }, dur: 0.12 })), ...[0, 0.5, 1, 1.5].map((d) => ({ t: w("d", "golpea") + d + 0.15, move: { x: 590 }, dur: 0.25 }))], { bleed: true }),
    ],
    fx: ({ t }) => <>{[0, 0.5, 1].map((d, i) => <Sangre key={i} t={t} t0={w("d", "golpea") + d + 0.12} x={700} y={1280} s={0.6} seed={i + 3} />)}<Herida t={t} t0={w("d", "sangrar")} x={640} y={1270} s={0.5} /></>,
    sfx: [0, 0.5, 1, 1.5].map((d) => ({ t: w("d", "golpea") + d + 0.12, s: "hit" as const, v: 0.9 })),
    shake: [[w("d", "golpea"), 0.4, 1.8]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("d", "golpea") - 0.2} t1={w("d", "parezca") - 0.2} text="🌳 SE GOLPEA CONTRA UN ÁRBOL" color={RED} />
        <Card t={t} t0={w("d", "parezca") - 0.2} t1={D("d") + 0.2} text="🎭 FINGE UN ATAQUE" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Granja t={t} night />,
    chars: [
      C("shaneb", "Shane", -100, [{ t: 0.1, walk: 300, dur: 1, run: true }, { t: w("e", "gritando"), talk: 2.5 }, { t: w("e", "gritando"), pose: "point", dur: 2 }, { t: 0, expr: "anger" }], { bleed: true, holding: () => <Pistola /> }),
      C("rick", "Rick", 600, [{ t: w("e", "rick"), pose: "hold", dur: 99 }, { t: w("e", "salen"), walk: -300, dur: 2, run: true }], { facing: -1, holding: () => <Pistola /> }),
      C("daryl", "Daryl", 780, [{ t: w("e", "daryl"), pose: "hold", dur: 99 }, { t: w("e", "salen") + 0.2, walk: -300, dur: 2.2, run: true }], { facing: -1, holding: () => <Ballesta /> }),
      C("glenn", "Glenn", 940, [{ t: w("e", "glenn"), pose: "hold", dur: 99 }, { t: w("e", "salen") + 0.4, walk: -300, dur: 2.4, run: true }], { facing: -1, holding: () => <Pistola /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("e", "gritando") - 0.2} t1={w("e", "rick") - 0.2} text={"🤥 “¡RANDALL SE ESCAPÓ!”"} color={RED} />
        <Card t={t} t0={w("e", "salen") - 0.2} t1={D("e") + 0.2} text="🔦 SALEN A BUSCARLO" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    chars: [
      C("daryl", "Daryl", 160, [{ t: 0, pose: "hold", dur: 99 }, { t: w("f", "randall"), expr: "surprise" }, { t: w("f", "descubren"), walk: 380, dur: 0.6 }, { t: w("f", "descubren") + 0.7, pose: "think", dur: 99 }], { holding: (t) => (t < w("f", "descubren") ? <Ballesta /> : null) }),
      C("glenn", "Glenn", 320, [{ t: w("f", "golpe") - 0.3, pose: "armsUp", dur: 0.3 }, { t: w("f", "golpe"), pose: "point", dur: 0.4 }, { t: 0, expr: "surprise" }], { holding: () => <Pistola /> }),
      C("zrandall", "", 900, [{ t: w("f", "caminando"), walk: 560, dur: 2.5 }, fall(w("f", "golpe") + 0.05, 90), { t: w("f", "golpe") + 0.05, move: { x: 600 }, dur: 0.3 }], { facing: -1 }),
    ],
    fx: ({ t }) => (
      <>
        <Sangre t={t} t0={w("f", "golpe")} x={520} y={1300} s={1} seed={7} />
        {t > w("f", "mordida") - 0.3 ? <W><circle cx={640} cy={1560} r={kf(t, [w("f", "mordida") - 0.3, w("f", "mordida")], [0, 120])} fill="none" stroke="#ffe066" strokeWidth={10} /><text x={640} y={1440} fontSize={70} fontWeight={900} fill="#ffe066" stroke={INK} strokeWidth={3} textAnchor="middle">¿?</text></W> : null}
      </>
    ),
    sfx: [{ t: w("f", "caminando"), s: "roar", v: 0.8 }, { t: w("f", "golpe"), s: "hit", v: 1 }, { t: w("f", "raro"), s: "heartbeat", v: 0.9 }],
    shake: [[w("f", "golpe"), 0.5, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("f", "convertido") - 0.2} t1={w("f", "descubren") - 0.2} text="🧟 RANDALL, CONVERTIDO" color={RED} />
        <Card t={t} t0={w("f", "ninguna") - 0.3} t1={D("f") + 0.2} text="❓ ¡NO TIENE MORDIDAS!" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <CampoNoche t={t} cow={false} />,
    chars: [
      C("shaneb", "Shane", 0, [{ t: 0.2, walk: 680, dur: 3.2 }, { t: w("g", "vuelta"), face: -1 }, { t: w("g", "apunta") - 0.2, pose: "hold", dur: 99 }, { t: w("g", "vuelta"), expr: "anger" }], { bleed: true, holding: () => <Pistola /> }),
      C("rick", "Rick", -200, [{ t: 0.2, walk: 360, dur: 3.2 }, { t: w("g", "apunta"), expr: "surprise" }]),
    ],
    sfx: [{ t: 0.2, s: "crickets", v: 0.5 }, { t: w("g", "apunta"), s: "clank", v: 0.8 }, { t: w("g", "apunta") + 0.3, s: "heartbeat", v: 1 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "apunta") - 0.2} text="🌕 UN CAMPO ABIERTO" />
        <Card t={t} t0={w("g", "apunta") - 0.2} t1={D("g") + 0.2} text="🔫 SHANE LE APUNTA A RICK" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <CampoNoche t={t} cow={false} />,
    chars: [
      C("shaneb", "Shane", 680, [{ t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "anger" }], { facing: -1, bleed: true, holding: () => <Pistola /> }),
      C("rick", "Rick", 360, [{ t: 0, pose: "armsUp", dur: w("h", "espalda") }, { t: w("h", "espalda"), face: -1 }, { t: w("h", "deja") - 0.1, move: { y: 1660 }, dur: 0.3 }, { t: w("h", "deja") + 0.4, move: { y: 1600 }, dur: 0.3 }, { t: w("h", "dice"), talk: 3 }, { t: 0, expr: "focus" }], { holding: (t) => (t < w("h", "deja") + 0.2 ? <Pistola /> : null) }),
    ],
    fx: ({ t }) => (t > w("h", "deja") + 0.2 ? <W><g transform="translate(300 1610)"><Pistola /></g></W> : null),
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("h", "deja") - 0.2} t1={w("h", "dice") - 0.2} text="🫳 DEJA SU ARMA EN EL PISO" />
        <Card t={t} t0={w("h", "dice") - 0.2} t1={D("h") + 0.2} text={"🏠 “VAMOS A CASA”"} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CampoNoche t={t} cow={false} />,
    chars: [
      C("shaneb", "Shane", 680, [{ t: 0, pose: "hold", dur: w("i", "clava") }, { t: w("i", "duda"), expr: "sadness" }, { t: w("i", "acerca"), walk: 470, dur: 1.2 }, { t: w("i", "clava"), expr: "surprise" }, { t: w("i", "rodillas"), move: { y: 1680 }, dur: 0.4 }, { t: w("i", "muere"), rot: 70, dur: 0.6 }, { t: w("i", "muere"), expr: "sleep" }], { facing: -1, bleed: true, holding: (t) => (t < w("i", "clava") ? <Pistola /> : null) }),
      C("rick", "Rick", 360, [{ t: w("i", "acerca"), face: 1 }, { t: w("i", "clava") - 0.2, pose: "point", dur: 0.6 }, { t: w("i", "rodillas"), move: { y: 1660 }, dur: 0.4 }, { t: w("i", "brazos"), pose: "hold", dur: 99 }, { t: w("i", "clava"), expr: "sadness" }], { holding: (t) => (t > w("i", "clava") - 0.4 && t < w("i", "rodillas") ? <Cuchillo /> : null) }),
    ],
    fx: ({ t }) => <><Sangre t={t} t0={w("i", "clava")} x={470} y={1330} s={1.1} seed={9} /><Herida t={t} t0={w("i", "pecho")} x={480} y={1380} s={1.1} /></>,
    sfx: [{ t: w("i", "clava"), s: "hit", v: 1 }, { t: w("i", "muere"), s: "heartbeat", v: 0.7 }],
    shake: [[w("i", "clava"), 0.6, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("i", "clava") - 0.1} t1={w("i", "muere") - 0.2} text="🔪 ¡EN EL PECHO!" color={RED} size={100} />
        <Card t={t} t0={w("i", "muere") - 0.2} t1={D("i") + 0.2} text="💔 MUERE EN SUS BRAZOS" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CampoNoche t={t} cow={false} />,
    chars: [
      C("shaneb", "Shane", 560, [lie(90), { t: 0, expr: "sleep" }, hide(w("j", "abre") - 0.05)], { bleed: true }),
      C("zshane", "", 560, [hide(0), showAt(w("j", "abre")), lie(90), { t: w("j", "levanta"), rot: 0, dur: 0.6 }, { t: w("j", "levanta") + 0.6, pose: "armsUp", dur: 99 }], { facing: -1 }),
      C("rick", "Rick", 340, [{ t: 0, move: { y: 1660 }, dur: 0.01 }, { t: 0, pose: "armsUp", dur: 1.5 }, { t: 0, expr: "anger" }, { t: 0.1, talk: 1.4 }, { t: w("j", "levanta"), pose: "sad", dur: 99 }]),
    ],
    fx: ({ t }) => <><Herida t={t} t0={0} x={600} y={1560} s={1.1} />{t > w("j", "abre") && t < w("j", "levanta") ? <W><text x={680} y={1460} fontSize={60} fill="#e8f060" stroke={INK} strokeWidth={3} fontWeight={900}>👁️👁️</text></W> : null}</>,
    sfx: [{ t: 0.1, s: "roar", v: 0.4 }, { t: w("j", "abre"), s: "heartbeat", v: 1 }, { t: w("j", "levanta"), s: "roar", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("j", "abre") - 0.2} text="😡 RICK GRITA" />
        <Card t={t} t0={w("j", "abre") - 0.2} t1={D("j") + 0.2} text="🧟 ¡SHANE SE CONVIRTIÓ!" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <CampoNoche t={t} cow={false} />,
    chars: [
      C("rick", "Rick", 340, [{ t: 0, move: { y: 1660 }, dur: 0.01 }, { t: w("k", "dispara"), look: 1 }, { t: w("k", "dispara"), expr: "surprise" }, { t: 0, expr: "sadness" }]),
      C("zshane", "", 560, [{ t: 0, pose: "armsUp", dur: 99 }, { t: 0.2, walk: 440, dur: 2.5 }, fall(w("k", "dispara") + 0.05, 90)], { facing: -1 }),
      C("carl", "Carl", -200, [hide(0), showAt(w("k", "carl")), { t: w("k", "carl"), walk: 80, dur: 1 }, { t: w("k", "levanta") - 0.2, pose: "hold", dur: 99 }, { t: 0, expr: "focus" }], { holding: (t) => (t > w("k", "levanta") - 0.2 ? <Pistola k={fire(t, [w("k", "dispara")])} /> : null) }),
    ],
    fx: ({ t }) => <><Sangre t={t} t0={w("k", "dispara") + 0.05} x={420} y={1290} s={1.1} seed={12} />{t > w("k", "dispara") ? <W><rect x={-500} y={0} width={2100} height={1920} fill="#fff" opacity={Math.max(0, 0.7 - (t - w("k", "dispara")) * 3)} /></W> : null}</>,
    sfx: [{ t: 0.2, s: "roar", v: 0.8 }, { t: w("k", "dispara"), s: "shot", v: 1 }, { t: w("k", "pasto"), s: "hit", v: 0.7 }],
    shake: [[w("k", "dispara"), 0.8, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("k", "carl") - 0.1} t1={w("k", "dispara") - 0.1} text="👦 CARL APARECE" />
        <Card t={t} t0={w("k", "dispara") - 0.1} t1={D("k") + 0.2} text="🎯 ¡EN LA CABEZA!" color={RED} size={100} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <CampoNoche t={t} cow={false} />,
    fx: ({ t }) => <W>{Array.from({ length: Math.round(kf(t, [w("l", "cientos") - 0.3, D("l")], [0, 26])) }).map((_, i) => <MiniZ key={i} x={-400 + ((i * 97) % 1800) + t * 20} y={1280 + (i % 4) * 30} t={t} i={i} s={0.7} />)}</W>,
    chars: [
      C("zshane", "", 700, [lie(90)]),
      C("rick", "Rick", 300, [{ t: 0.1, walk: 360, dur: 0.6 }, { t: 0.6, pose: "hold", dur: 99 }, { t: w("l", "cientos"), look: -1 }, { t: w("l", "cientos"), expr: "surprise" }], { y: 1700 }),
      C("carl", "Carl", 460, [{ t: 0.6, pose: "hold", dur: 99 }, { t: w("l", "cientos"), expr: "surprise" }], { y: 1700, facing: -1 }),
    ],
    sfx: [{ t: w("l", "cientos"), s: "roar", v: 1 }, { t: w("l", "caminan"), s: "rumble", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("l", "cientos") - 0.2} text="🫂 RICK ABRAZA A CARL" />
        <Card t={t} t0={w("l", "cientos") - 0.2} t1={D("l") + 0.2} text="🧟🧟🧟 ¡UNA HORDA!" color={RED} size={100} />
      </>
    ),
  },
};

export const w2c12: HorrorDef = {
  id: "w2c12",
  audio: T.audio,
  scenes,
  hook: "Rick le clavó un cuchillo a su MEJOR amigo.",
  hookScene: "i",
  hookAt: w("i", "clava") + 0.6,
  hookSfx: "hit",
  question: "¿Rick hizo bien en matar a Shane? 👇",
  cta: "Sígueme para el Capítulo 13 👆",
  part: "T2 · CAP 12",
  dyn: true,
};
