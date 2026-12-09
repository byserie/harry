import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Pistola } from "../twd/weapons";
import { C, Card, RED, W } from "../twd3/kit";
import { Katana } from "../twd3/sets4";
import { Alexandria, CasaAlex, Galletas } from "./sets6";
import data from "../data/w5c13.audio.json";

const T = tools(data, "w5c13");
const { w, D } = T;

const Moto = () => (
  <W>
    <g transform="translate(760 1600)" stroke="#141418" strokeWidth={6}>
      <circle cx={-90} cy={0} r={46} fill="#222" />
      <circle cx={90} cy={0} r={46} fill="#222" />
      <path d="M -90 0 L -20 -70 L 60 -70 L 90 0" fill="none" strokeWidth={10} />
      <rect x={-40} y={-100} width={110} height={36} rx={12} fill="#3a3a3a" />
    </g>
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, expr: "focus" }]),
      C("carol5", "Carol", 540, [{ t: 0, expr: "focus" }]),
      C("daryl3", "Daryl", 780, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🤫 *REUNIÓN SECRETA*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("carol5", "Carol", 360, [{ t: 0.2, talk: 2 }, { t: 0, expr: "focus" }]),
      C("rick5", "Rick", 560, [{ t: w("b", "rick") - 0.1, talk: 0.8 }]),
      C("daryl3", "Daryl", 800, [{ t: w("b", "daryl"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "daryl") - 0.2} text="🔫 *ROBAR LAS ARMAS*" color={RED} />
        <Card t={t} t0={w("b", "daryl") - 0.2} t1={D("b") + 0.2} text="😕 DARYL *NO QUIERE VIVIR ASÍ*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("carol5", "Carol", 360, [{ t: 0.2, walk: 600, dur: 3 }, { t: 0, expr: "joy" }], { holding: () => <Galletas /> }),
      C("jessie", "", 820, [{ t: w("c", "quieren"), pose: "wave", dur: 1 }, { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "galletas") - 0.2} text="🧶 *LA VECINA PERFECTA*" />
        <Card t={t} t0={w("c", "galletas") - 0.2} t1={D("c") + 0.2} text="🍪 *GALLETAS PARA TODOS*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("carol5", "Carol", 380, [{ t: 0.2, pose: "hold", dur: 2 }, { t: w("d", "sam"), expr: "surprise" }, { t: w("d", "dice") - 0.1, talk: 1 }, { t: w("d", "dice"), expr: "anger" }], { holding: () => <Pistola /> }),
      C("sam", "Sam", 740, [hideA(0), showA(w("d", "nene")), { t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "sam") - 0.2} text="🌙 *CAROL ROBA ARMAS*" color={RED} />
        <Card t={t} t0={w("d", "sam") - 0.2} t1={D("d") + 0.2} text="👦 *SAM LA VE*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("carol5", "Carol", 440, [{ t: 0.2, talk: 6 }, { t: 0, expr: "anger" }]),
      C("sam", "Sam", 680, [{ t: 0, expr: "surprise" }, { t: 0, pose: "cower", dur: 99 }], { facing: -1 }),
    ],
    sfx: [{ t: w("e", "árbol"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "árbol") - 0.2} text="😨 «*SI LE CONTÁS A ALGUIEN…*»" color={RED} />
        <Card t={t} t0={w("e", "árbol") - 0.2} t1={D("e") + 0.2} text="🌳 «*…TE ATO A UN ÁRBOL AFUERA*»" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("carol5", "Carol", 440, [{ t: w("f", "galleta"), pose: "hold", dur: 1 }, { t: w("f", "va"), walk: -200, dur: 2 }, { t: 0, expr: "joy" }], { holding: () => <Galletas /> }),
      C("sam", "Sam", 680, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "galleta") - 0.2} text="😰 *SAM TIEMBLA*" />
        <Card t={t} t0={w("f", "galleta") - 0.2} t1={D("f") + 0.2} text="🍪 *Y CAROL LE DA UNA GALLETA*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("daryl3", "Daryl", 300, [{ t: 0, pose: "sit", dur: 99 }, { t: w("g", "ríe"), expr: "joy" }], { y: 1640 }),
      C("aaron", "Aaron", 600, [{ t: w("g", "aaron") - 0.1, talk: 2 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("eric", "Eric", 800, [{ t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "aaron") - 0.2} text="😕 *DARYL NO ENCAJA*" />
        <Card t={t} t0={w("g", "aaron") - 0.2} t1={D("g") + 0.2} text="🍝 *CENA CON AARON Y ERIC*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Alexandria t={t} />,
    fx: () => <Moto />,
    chars: [
      C("aaron", "Aaron", 300, [{ t: 0.2, pose: "point", dur: 1.4 }, { t: w("h", "dice") - 0.1, talk: 3 }, { t: 0, expr: "joy" }]),
      C("daryl3", "Daryl", 540, [{ t: w("h", "acepta"), expr: "joy" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "dice") - 0.2} text="🏍️ *UNA MOTO VIEJA*" />
        <Card t={t} t0={w("h", "dice") - 0.2} t1={D("h") + 0.2} text="🤝 DARYL, *RECLUTADOR*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("rick5", "Rick", 380, [{ t: w("i", "mira"), look: 1 }, { t: 0, expr: "joy" }]),
      C("jessie", "Jessie", 680, [{ t: w("i", "sonríe"), expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.2, s: "cheer", v: 0.3 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "fiesta") - 0.2} text="💞 *RICK Y JESSIE*" />
        <Card t={t} t0={w("i", "fiesta") - 0.2} t1={D("i") + 0.2} text="🎉 *LA FIESTA DE BIENVENIDA*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("rick5", "Rick", 380, [{ t: 0.2, talk: 2 }, { t: w("j", "va"), walk: -200, dur: 1.6 }]),
      C("jessie", "Jessie", 660, [{ t: w("j", "dice") - 0.1, talk: 1.4 }, { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "dice") - 0.2} text="🗣️ *SU VIDA AFUERA*" />
        <Card t={t} t0={w("j", "dice") - 0.2} t1={D("j") + 0.2} text="🙂 «*SOS UN BUEN HOMBRE*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("sasha", "Sasha", 540, [{ t: w("k", "grita") - 0.1, talk: 2.4 }, { t: w("k", "grita"), pose: "armsUp", dur: 1.4 }, { t: 0, expr: "anger" }]),
      C("woodbury1", "", 820, [{ t: 0, expr: "joy" }, { t: w("k", "grita"), expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "grita") - 0.2} text="😤 *SASHA NO PUEDE VIVIR TRANQUILA*" />
        <Card t={t} t0={w("k", "grita") - 0.2} t1={D("k") + 0.2} text="💢 «*¿DE VERDAD LES IMPORTA ESO?*»" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <CasaAlex t={t} />,
    fx: () => <W><g transform="translate(540 760) rotate(-10)"><Katana /></g></W>,
    chars: [
      C("michonne", "Michonne", 380, [{ t: w("l", "dice") - 0.1, talk: 2 }, { t: 0, expr: "joy" }]),
      C("rick5", "Rick", 700, [{ t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "dice") - 0.2} text="⚔️ *LA ESPADA, DE ADORNO*" />
        <Card t={t} t0={w("l", "dice") - 0.2} t1={D("l") + 0.2} text="🤍 «*QUIERO QUE ESTO FUNCIONE*»" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [C("rick5", "Rick", 540, [{ t: w("m", "esconde"), pose: "hold", dur: 1.4 }, { t: 0, expr: "focus" }], { holding: (t) => (t > w("m", "esconde") && t < w("m", "esconde") + 1.4 ? <Pistola /> : null) })],
    sfx: [{ t: w("m", "confía"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "rick", 1) - 0.2} text="🔫 *ESCONDE UNA PISTOLA*" color={RED} />
        <Card t={t} t0={w("m", "rick", 1) - 0.2} t1={D("m") + 0.2} text="😶 *RICK NO CONFÍA EN NADIE*" />
      </>
    ),
  },
};

function hideA(t: number) {
  return { t, show: false } as const;
}
function showA(t: number) {
  return { t: t - 0.05, show: true } as const;
}

export const w5c13: HorrorDef = {
  id: "w5c13",
  audio: T.audio,
  scenes,
  hook: "Carol hacía galletas… y amenazaba a los chicos.",
  hookScene: "e",
  hookAt: w("e", "árbol"),
  hookSfx: "boom",
  question: "¿Carol es la más peligrosa de Alexandria? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 14 👆",
  part: "T5 · CAP 13",
  dyn: true,
};
