import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Ballesta, Pistola, Rifle, Bolsa } from "../twd/weapons";
import { C, Card, RED, hide, lie, showAt } from "./kit";
import { Arena, Celdas, DeptoGob, Katana, Martillo, MuroWoodbury, Negro, Pasillo, Woodbury } from "./sets4";
import { INK } from "../characters/cast";
import data from "../data/w3c8.audio.json";

const T = tools(data, "w3c8");
const { w, D } = T;

const Vidrio = () => <path d="M 0 0 L 50 -16 L 30 14 Z" fill="#c8f0ff" stroke={INK} strokeWidth={3} />;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <MuroWoodbury t={t} />,
    chars: [
      C("rick3", "Rick", 200, [{ t: w("a", "entran"), walk: 700, dur: 2.5 }, { t: 0, expr: "focus" }], { holding: () => <Pistola /> }),
      C("daryl3", "Daryl", 40, [{ t: w("a", "entran") + 0.2, walk: 540, dur: 2.5 }], { holding: () => <Ballesta /> }),
      C("oscar", "Oscar", -120, [{ t: w("a", "entran") + 0.4, walk: 380, dur: 2.5 }], { holding: () => <Rifle /> }),
      C("michonne", "Michonne", -280, [{ t: w("a", "entran") + 0.6, walk: 220, dur: 2.5 }], { holding: () => <Katana /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🤫 *ENTRAN DE NOCHE*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Pasillo t={t} dark={0.5} />,
    chars: [
      C("glenn3", "Glenn", 520, [{ t: 0, expr: "sadness" }, { t: 0, pose: "sit", dur: w("b", "cortan") + 0.4 }, { t: w("b", "cortan"), expr: "joy" }, { t: w("b", "guardias"), expr: "surprise" }], { y: 1640 }),
      C("maggie", "Maggie", 700, [{ t: 0, expr: "sadness" }, { t: 0, pose: "sit", dur: w("b", "cortan") + 0.4 }, { t: w("b", "cortan"), expr: "joy" }], { y: 1640, facing: -1 }),
      C("rick3", "Rick", 200, [{ t: 0.2, walk: 380, dur: 1 }, { t: w("b", "cortan"), pose: "hold", dur: 1 }, { t: w("b", "guardias"), expr: "surprise" }]),
    ],
    sfx: [{ t: w("b", "guardias"), s: "siren", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "cortan") - 0.2} text="🙌 *¡GLENN Y MAGGIE!*" />
        <Card t={t} t0={w("b", "guardias") - 0.2} t1={D("b") + 0.2} text="🚨 *LOS DESCUBRIERON*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Woodbury t={t} night panic />,
    chars: [
      C("rick3", "Rick", 300, [{ t: 0, expr: "anger" }, { t: w("c", "disparos"), pose: "point", dur: 99 }], { holding: () => <Pistola /> }),
      C("glenn3", "Glenn", 140, [{ t: 0, expr: "surprise" }]),
      C("soldado3", "", 860, [{ t: w("c", "disparos"), pose: "point", dur: 99 }], { facing: -1, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("c", "humo"), s: "hiss", v: 0.6 }, { t: w("c", "disparos"), s: "shot", v: 0.6 }, { t: w("c", "disparos") + 0.4, s: "shot", v: 0.6 }, { t: w("c", "dispara"), s: "shot", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <div style={{ position: "absolute", inset: 0, background: "rgba(200,200,210,0.55)", opacity: Math.min(1, Math.max(0, (t - w("c", "humo")) / 1)) }} />
        <Card t={t} t0={0.2} t1={w("c", "nadie") - 0.2} text="💨 *BOMBAS DE HUMO*" />
        <Card t={t} t0={w("c", "nadie") - 0.2} t1={D("c") + 0.2} text="🔫 *NADIE VE NADA*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Woodbury t={t} night panic />,
    chars: [
      C("oscar", "Oscar", 520, [{ t: 0.2, walk: 380, dur: 1, run: true }, { t: w("d", "bala") + 0.2, rot: -90, dur: 0.5 }, { t: w("d", "bala") + 0.2, expr: "sleep" }], { facing: -1, holding: () => <Rifle /> }),
      C("rick3", "Rick", 200, [{ t: w("d", "vuelta"), face: 1 }, { t: w("d", "vuelta"), expr: "sadness" }, { t: w("d", "dejar") - 0.3, walk: -200, dur: 1.2, run: true }], { facing: -1, holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("d", "bala"), s: "shot", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <div style={{ position: "absolute", inset: 0, background: "rgba(200,200,210,0.4)" }} />
        <Card t={t} t0={w("d", "bala") - 0.2} t1={w("d", "rick") - 0.2} text="💥 *LE DAN A OSCAR*" color={RED} />
        <Card t={t} t0={w("d", "rick") - 0.2} t1={D("d") + 0.2} text="💔 *LO TIENEN QUE DEJAR*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Woodbury t={t} night />,
    chars: [C("michonne", "Michonne", 300, [{ t: w("e", "separa"), walk: 900, dur: 2.4 }, { t: 0, expr: "anger" }], { holding: () => <Katana /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "vino", 1) - 0.2} text="🚶‍♀️ *MICHONNE SE SEPARA*" />
        <Card t={t} t0={w("e", "vino", 1) - 0.2} t1={D("e") + 0.2} text="🎯 *VIENE POR EL GOBERNADOR*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <DeptoGob t={t} door={1} />,
    chars: [
      C("michonne", "Michonne", 100, [{ t: 0.2, walk: 380, dur: 1.4 }, { t: w("f", "peceras"), expr: "surprise" }, { t: w("f", "nena"), look: 1 }], { holding: () => <Katana /> }),
      C("pennyb", "", 860, [hide(0), showAt(w("f", "encadenado")), { t: 0, expr: "anger" }], { facing: -1 }),
    ],
    sfx: [{ t: w("f", "encadenado"), s: "clank", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "peceras") - 0.2} text="🚪 *EL CUARTO SECRETO*" />
        <Card t={t} t0={w("f", "peceras") - 0.2} t1={w("f", "encadenado") - 0.2} text="😱 *LAS PECERAS*" color={RED} />
        <Card t={t} t0={w("f", "encadenado") - 0.2} t1={D("f") + 0.2} text="⛓️ *ALGO ENCADENADO*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <DeptoGob t={t} />,
    chars: [
      C("penny", "Penny", 640, [{ t: 0, expr: "anger" }], { facing: -1 }),
      C("gob", "Gobernador", 360, [{ t: w("g", "peina"), pose: "hold", dur: 1.5 }, { t: w("g", "canta"), talk: 2 }, { t: 0, expr: "sadness" }], { opacity: 0.55 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "muerta") - 0.2} text="👧 *PENNY*, SU HIJA" />
        <Card t={t} t0={w("g", "muerta") - 0.2} t1={D("g") + 0.2} text="🎵 LA PEINA, *LE CANTA*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <DeptoGob t={t} />,
    chars: [
      C("gob", "Gobernador", -200, [{ t: 0.1, walk: 200, dur: 1, run: true }, { t: w("h", "no") - 0.1, talk: 2 }, { t: w("h", "ruega"), pose: "armsUp", dur: 99 }, { t: 0, expr: "surprise" }, { t: w("h", "golpe"), expr: "sadness" }]),
      C("michonne", "Michonne", 520, [{ t: 0, expr: "anger" }, { t: w("h", "levanta"), pose: "armsUp", dur: 99 }], { holding: () => <Katana /> }),
      C("penny", "", 780, [{ t: 0, expr: "anger" }, hide(w("h", "golpe") + 0.3)], { facing: -1 }),
    ],
    sfx: [{ t: w("h", "golpe"), s: "whoosh", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("h", "no") - 0.2} t1={w("h", "levanta") - 0.2} text="😭 «*¡NO LA TOQUES!*»" />
        <Negro t={t} t0={w("h", "golpe")} t1={w("h", "golpe") + 1.2} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <DeptoGob t={t} broken={t > w("i", "estallan") ? 1 : 0} />,
    chars: [
      C("gob", "Gobernador", 200, [{ t: 0.2, walk: 420, dur: 0.6, run: true }, { t: 0, expr: "anger" }, { t: w("i", "pelean"), pose: "armsUp", dur: 0.5 }, { t: w("i", "pelean") + 1, pose: "armsUp", dur: 0.5 }]),
      C("michonne", "Michonne", 600, [{ t: 0.8, move: { x: 680 }, dur: 0.3 }, { t: 0, expr: "anger" }, { t: w("i", "pelean") + 0.5, pose: "armsUp", dur: 0.5 }], { facing: -1 }),
    ],
    sfx: [{ t: 0.8, s: "hit", v: 0.7 }, { t: w("i", "estallan"), s: "crash", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "estallan") - 0.2} text="💢 *EL GOBERNADOR, FURIOSO*" color={RED} />
        <Card t={t} t0={w("i", "estallan") - 0.2} t1={D("i") + 0.2} text="💥 *ESTALLAN LOS VIDRIOS*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <DeptoGob t={t} broken={1} />,
    chars: [
      C("gob", "Gobernador", 500, [{ t: 0, expr: "anger" }, hide(w("j", "clava") + 0.3)], { facing: -1 }),
      C("gob2", "Gobernador", 500, [hide(0), showAt(w("j", "clava") + 0.3), { t: 0, pose: "cower", dur: 99 }, { t: 0, expr: "anger" }], { facing: -1 }),
      C("michonne", "Michonne", 300, [{ t: 0, expr: "anger" }, { t: w("j", "clava"), pose: "armsUp", dur: 0.5 }, { t: w("j", "va"), walk: -300, dur: 1.4 }], { holding: (t) => (t < w("j", "andrea") ? <Vidrio /> : <Katana />) }),
      C("andrea", "Andrea", 1300, [{ t: w("j", "andrea") - 0.6, walk: 860, dur: 0.8, run: true }, { t: w("j", "apuntándole"), pose: "point", dur: 99 }, { t: 0, expr: "anger" }], { facing: -1, holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("j", "clava") + 0.1, s: "hit", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "clava")} text="🔪 *UN PEDAZO DE VIDRIO*" color={RED} />
        <Negro t={t} t0={w("j", "clava") + 0.05} t1={w("j", "grita") + 0.3} />
        <Card t={t} t0={w("j", "andrea") - 0.2} t1={D("j") + 0.2} text="😮 *ANDREA LE APUNTA A MICHONNE*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Woodbury t={t} night panic />,
    chars: [
      C("rick3", "Rick", 400, [{ t: 0.2, walk: -300, dur: 1.6, run: true }], { facing: -1, holding: () => <Pistola /> }),
      C("glenn3", "Glenn", 560, [{ t: 0.3, walk: -200, dur: 1.6, run: true }], { facing: -1 }),
      C("daryl3", "Daryl", 720, [{ t: w("k", "cubrirlos"), pose: "point", dur: 1.4 }, { t: w("k", "atrapan"), pose: "armsUp", dur: 99 }, { t: w("k", "atrapan"), expr: "anger" }], { holding: (t) => (t < w("k", "atrapan") ? <Ballesta /> : null) }),
      C("soldado3", "", 1300, [{ t: w("k", "hombres") - 0.4, walk: 900, dur: 0.8, run: true }, { t: w("k", "atrapan"), pose: "point", dur: 99 }], { facing: -1, holding: () => <Rifle /> }),
      C("martinez", "Martínez", 1450, [{ t: w("k", "hombres") - 0.3, walk: 1040, dur: 0.8, run: true }], { facing: -1, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("k", "cubrirlos"), s: "arrow", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "atrapan") - 0.2} text="🏹 DARYL *LOS CUBRE*" />
        <Card t={t} t0={w("k", "atrapan") - 0.2} t1={D("k") + 0.2} text="😱 *ATRAPAN A DARYL*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Celdas t={t} dark={0.3} />,
    chars: [
      C("carl3", "Carl", 200, [{ t: 0, expr: "focus" }, { t: w("l", "encierra"), pose: "point", dur: 99 }], { holding: () => <Pistola /> }),
      C("tyreese", "Tyreese", 560, [{ t: 0.3, walk: 520, dur: 1 }, { t: w("l", "tyreese"), expr: "surprise" }], { facing: -1, holding: () => <Martillo /> }),
      C("sasha", "Sasha", 760, [{ t: 0.3, walk: 720, dur: 1 }, { t: w("l", "sasha"), expr: "focus" }], { facing: -1 }),
    ],
    sfx: [{ t: w("l", "encierra") + 0.2, s: "clank", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "tyreese") - 0.2} text="👀 *GENTE EN LOS TÚNELES*" />
        <Card t={t} t0={w("l", "tyreese") - 0.2} t1={w("l", "encierra") - 0.2} text="🔨 *TYREESE Y SASHA*" />
        <Card t={t} t0={w("l", "encierra") - 0.2} t1={D("l") + 0.2} text="🔒 *CARL LOS ENCIERRA*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Arena t={t} />,
    chars: [
      C("gob2", "Gobernador", 560, [{ t: 0.2, talk: 3 }, { t: 0, expr: "anger" }, { t: w("m", "señala"), pose: "point", dur: 99 }], { facing: -1 }),
      C("merle3", "Merle", 260, [{ t: w("m", "señala"), expr: "surprise" }, { t: w("m", "señala"), pose: "surprised", dur: 1.5 }]),
    ],
    sfx: [{ t: w("m", "pueblo"), s: "cheer", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "dice") - 0.2} text="🏴‍☠️ *UN PARCHE EN EL OJO*" />
        <Card t={t} t0={w("m", "dice") - 0.2} t1={w("m", "señala") - 0.2} text="«*TERRORISTAS*»" color={RED} />
        <Card t={t} t0={w("m", "señala") - 0.2} t1={D("m") + 0.2} text="👉 *ACUSA A MERLE*" color={RED} />
      </>
    ),
  },
  n: {
    bg: ({ t }) => <Arena t={t} />,
    chars: [
      C("daryl3", "Daryl", 700, [{ t: 0, expr: "anger" }, { t: w("n", "tiran"), rot: -80, dur: 0.4 }, { t: w("n", "merle") - 0.4, rot: 0, dur: 0.5 }], { facing: -1, holding: (t) => (t < w("n", "tiran") ? <Bolsa /> : null) }),
      C("merle3", "Merle", 320, [{ t: 0, expr: "surprise" }, { t: w("n", "frente"), expr: "anger" }, { t: w("n", "frente"), pose: "angry", dur: 99 }]),
      C("gob2", "Gobernador", 1000, [{ t: w("n", "dice") - 0.1, talk: 2.4 }, { t: w("n", "peleen") - 0.1, talk: 1.6 }, { t: w("n", "peleen"), pose: "point", dur: 99 }, { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: w("n", "tiran"), s: "crash", v: 0.6 }, { t: w("n", "peleen"), s: "cheer", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("n", "dice") - 0.2} text="🎪 *DARYL, A LA ARENA*" color={RED} />
        <Card t={t} t0={w("n", "dice") - 0.2} t1={w("n", "frente") - 0.2} text="«*PROBÁ TU LEALTAD*»" />
        <Card t={t} t0={w("n", "frente") - 0.2} t1={D("n") + 0.2} text="⚔️ *HERMANO CONTRA HERMANO*" color={RED} />
      </>
    ),
  },
};
void lie;

export const w3c8: HorrorDef = {
  id: "w3c8",
  audio: T.audio,
  scenes,
  hook: "Michonne le clavó un vidrio en el OJO al Gobernador.",
  hookScene: "j",
  hookAt: w("j", "clava") - 1.2,
  hookSfx: "crash",
  question: "¿Quién gana, Daryl o Merle? 👇",
  cta: "Sígueme para el Capítulo 9 👆",
  part: "T3 · CAP 8",
  dyn: true,
};
