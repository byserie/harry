import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Ballesta, Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Negro, Telefono } from "../twd3/sets4";
import { Hilltop } from "../twd6/sets7";
import { Oceanside } from "../twd7/sets8";
import { Puente } from "./sets10";
import data from "../data/w9c3.audio.json";

const T = tools(data, "w9c3");
const { w, D } = T;

const Pared = ({ t, t0 }: { t: number; t0: number }) =>
  t > t0 ? (
    <W>
      <g transform="translate(760 1200)">
        <rect x={-240} y={-200} width={480} height={300} fill="#8a7a6a" stroke="#141418" strokeWidth={6} />
        <text x={0} y={-30} textAnchor="middle" fontSize={64} fontWeight={700} fill="#c83a2a" fontFamily="sans-serif">¿QUIÉN</text>
        <text x={0} y={50} textAnchor="middle" fontSize={64} fontWeight={700} fill="#c83a2a" fontFamily="sans-serif">MANDA?</text>
      </g>
    </W>
  ) : null;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Puente t={t} />,
    chars: [C("salv1", "Justin", 540, [{ t: 0, expr: "neutral" }, { t: w("a", "desaparece"), alpha: 0.2, dur: 1 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="❓ *JUSTIN DESAPARECE*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    under: ({ t }) => <Pared t={t} t0={w("b", "encuentran")} />,
    chars: [
      C("rick5", "Rick", 220, [{ t: 0, expr: "focus" }, { t: w("b", "encuentran"), expr: "surprise" }], { holding: () => <Pistola /> }),
      C("daryl7", "Daryl", 420, [{ t: 0, expr: "focus" }], { holding: () => <Ballesta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "encuentran") - 0.2} text="🔎 *LO BUSCAN*" />
        <Card t={t} t0={w("b", "encuentran") - 0.2} t1={D("b") + 0.2} text="✍️ *UN MENSAJE EN LA PARED*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Puente t={t} />,
    chars: [
      C("salv1", "", 340, [{ t: 0, expr: "surprise" }, { t: w("c", "tienen"), pose: "cower", dur: 99 }]),
      C("salv2", "", 700, [{ t: 0, expr: "surprise" }, { t: w("c", "quieren"), pose: "point", dur: 1.4 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "tienen") - 0.2} text="😨 «*NOS ESTÁN CAZANDO*»" color={RED} />
        <Card t={t} t0={w("c", "tienen") - 0.2} t1={D("c") + 0.2} text="🏃 *QUIEREN IRSE*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Puente t={t} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, expr: "focus" }, { t: 0.3, pose: "think", dur: 99 }]),
      C("maggie6", "Maggie", 600, [{ t: 0, expr: "neutral" }], { facing: -1 }),
      C("daryl7", "Daryl", 860, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "nadie") - 0.2} text="🤔 *RICK SOSPECHA DE TODOS*" />
        <Card t={t} t0={w("d", "nadie") - 0.2} t1={D("d") + 0.2} text="🚫 *NADIE CONFÍA EN NADIE*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("rick5", "Rick", 400, [{ t: 0, expr: "focus" }, { t: w("e", "muerto"), expr: "surprise" }])],
    sfx: [{ t: w("e", "muerto"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "pantalla") - 0.1} text="😱 *RICK ENCUENTRA A JUSTIN*" color={RED} />
        <Negro t={t} t0={w("e", "pantalla")} t1={D("e") + 0.3} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("daryl7", "Daryl", 340, [{ t: 0, expr: "anger" }, { t: 0.2, talk: D("f") - 0.6 }, { t: 0.2, pose: "point", dur: 1.6 }]),
      C("rick5", "Rick", 720, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => <Card t={t} t0={0.2} t1={D("f") + 0.2} text="💢 «*POR DEJAR VIVO A NEGAN*»" color={RED} />,
  },
  g: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("jadis", "Anne", 540, [{ t: 0, expr: "neutral" }, { t: 0.2, pose: "hold", dur: 99 }, { t: w("g", "habla"), talk: 1.6 }], { holding: () => <Telefono /> })],
    sfx: [{ t: w("g", "helicóptero"), s: "wind", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "tiene") - 0.2} text="📛 *JADIS AHORA ES ANNE*" />
        <Card t={t} t0={w("g", "tiene") - 0.2} t1={D("g") + 0.2} text="🚁 *UNA RADIO SECRETA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("jadis", "Anne", 540, [{ t: 0, expr: "focus" }, { t: 0.2, pose: "hold", dur: 99 }, { t: 0.3, talk: D("h") - 0.6 }], { holding: () => <Telefono /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "les") - 0.2} text="🚁 «*VENGAN A BUSCARME*»" />
        <Card t={t} t0={w("h", "les") - 0.2} t1={D("h") + 0.2} text="🤝 *PROMETE ALGO A CAMBIO*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Oceanside t={t} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, expr: "surprise" }]),
      C("cyndie", "Cyndie", 600, [{ t: 0, expr: "anger" }], { facing: -1, holding: () => <Rifle /> }),
      C("natania", "", 840, [{ t: 0, expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "las") - 0.2} text="🌊 *FUE OCEANSIDE*" color={RED} />
        <Card t={t} t0={w("i", "las") - 0.2} t1={D("i") + 0.2} text="😤 *SE VENGABAN*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Oceanside t={t} />,
    chars: [
      C("cyndie", "Cyndie", 600, [{ t: 0, expr: "sadness" }, { t: w("j", "dice"), talk: 2 }], { facing: -1 }),
      C("rick5", "Rick", 300, [{ t: 0, expr: "sadness" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "dice") - 0.2} text="😔 *CYNDIE ADMITE TODO*" />
        <Card t={t} t0={w("j", "dice") - 0.2} t1={D("j") + 0.2} text="💔 «*MATARON A NUESTROS PAPÁS*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Oceanside t={t} />,
    chars: [C("rick5", "Rick", 540, [{ t: 0, expr: "sadness" }, { t: 0.3, pose: "think", dur: 99 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "si") - 0.2} text="🤔 *RICK NO SABE QUÉ HACER*" />
        <Card t={t} t0={w("k", "si") - 0.2} t1={D("k") + 0.2} text="⚖️ *SI LO CUENTA, SE ROMPE LA PAZ*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("maggie6", "Maggie", 300, [{ t: 0, expr: "anger" }, { t: w("l", "sale"), walk: 1000, dur: 3 }], { holding: () => <Pistola /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "sale") - 0.2} text="😤 *MAGGIE DECIDE*" />
        <Card t={t} t0={w("l", "sale") - 0.2} t1={D("l") + 0.2} text="🚶‍♀️ *RUMBO A ALEXANDRIA*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("maggie6", "Maggie", 540, [{ t: 0, expr: "anger" }, { t: w("m", "va"), pose: "hold", dur: 99 }], { holding: () => <Pistola /> })],
    sfx: [{ t: w("m", "va"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "va") - 0.2} text="🔫 *UNA SOLA IDEA*" />
        <Card t={t} t0={w("m", "va") - 0.2} t1={D("m") + 0.2} text="😈 *MATAR A NEGAN*" color={RED} />
      </>
    ),
  },
};

export const w9c3: HorrorDef = {
  id: "w9c3",
  audio: T.audio,
  scenes,
  hook: "Un Salvador desapareció… y todos sospechan de todos.",
  hookScene: "b",
  hookAt: w("b", "encuentran"),
  hookSfx: "heartbeat",
  question: "¿Quién crees que fue? 👇",
  cta: "Sígueme para el Capítulo 4 👆",
  part: "T9 · CAP 3",
  dyn: true,
};

void hide;
void showAt;
