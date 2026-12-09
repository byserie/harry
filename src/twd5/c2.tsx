import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { BosqueNoche, Iglesia } from "../twd/sets3";
import { Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, W, lie, zs } from "../twd3/kit";
import { Botella, Katana, Negro } from "../twd3/sets4";
import { Fogata } from "../twd3/c1";
import { IglesiaAdentro, Sotano } from "./sets6";
import data from "../data/w5c2.audio.json";

const T = tools(data, "w5c2");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("rick4", "Rick", 300, [{ t: 0.2, walk: 500, dur: 3 }, { t: w("a", "dice") - 0.1, talk: 1.4 }, { t: w("a", "esconde"), pose: "hold", dur: 2 }], { holding: () => <Pistola /> }),
      C("carl3", "Carl", 140, [{ t: 0.2, walk: 340, dur: 3 }]),
      C("michonne", "Michonne", 620, [{ t: 0.2, walk: 820, dur: 3 }], { holding: () => <Katana /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={w("a", "esconde") - 0.2} text="🤝 «*NADIE SE SEPARA*»" />
        <Card t={t} t0={w("a", "esconde") - 0.2} t1={D("a") + 0.2} text="🎒 …Y RICK *ESCONDE ARMAS*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("gabriel", "Gabriel", 540, [{ t: 0, pose: "armsUp", dur: w("b", "salvan") }, { t: 0, expr: "surprise" }, { t: w("b", "salvan"), expr: "joy" }], { y: 1300 }),
      ...zs(3, 900, 640, 0, 1, { hideAt: w("b", "salvan") + 0.5 }),
      C("rick4", "Rick", 160, [{ t: w("b", "salvan"), pose: "point", dur: 1 }], { holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("b", "grito"), s: "roar", v: 0.4 }, { t: w("b", "salvan"), s: "shot", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "cura") - 0.2} text="😱 *UN GRITO EN EL BOSQUE*" />
        <Card t={t} t0={w("b", "cura") - 0.2} t1={D("b") + 0.2} text="✝️ UN CURA: *GABRIEL*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("gabriel", "Gabriel", 660, [{ t: 0.2, talk: 2 }, { t: w("c", "ninguno") - 0.1, talk: 0.8 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("rick4", "Rick", 340, [{ t: w("c", "rick") - 0.1, talk: 1.4 }, { t: 0, expr: "focus" }, { t: w("c", "cree"), expr: "anger" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "rick") - 0.2} text="🙏 «*NUNCA MATÉ A NADIE*»" />
        <Card t={t} t0={w("c", "rick") - 0.2} t1={D("c") + 0.2} text="🤨 RICK *NO LE CREE*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Iglesia t={t} statue={false} />,
    chars: [
      C("gabriel", "Gabriel", 540, [{ t: 0.2, pose: "wave", dur: 1 }, { t: 0, expr: "joy" }]),
      C("maggie", "Maggie", 260, [{ t: 0, expr: "neutral" }]),
      C("glenn4", "Glenn", 800, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "adentro") - 0.2} text="⛪ *SU IGLESIA*" />
        <Card t={t} t0={w("d", "adentro") - 0.2} t1={D("d") + 0.2} text="🥫 *SOLO, HACE MESES*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Sotano t={t} />,
    chars: [
      C("rick4", "Rick", 200, [{ t: 0.2, walk: 300, dur: 1.4 }, { t: 0, expr: "focus" }], { holding: () => <Pistola /> }),
      C("michonne", "Michonne", 400, [{ t: 0.2, walk: 480, dur: 1.4 }], { holding: () => <Katana /> }),
      C("sasha", "Sasha", 600, [], { holding: () => <Rifle /> }),
      C("bob", "Bob", 800, [], { facing: -1 }),
    ],
    sfx: [{ t: w("e", "inundado"), s: "splash", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "sótano") - 0.2} text="🥫 *A BUSCAR COMIDA*" />
        <Card t={t} t0={w("e", "sótano") - 0.2} t1={D("e") + 0.2} text="🌊 *MUERTOS BAJO EL AGUA*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Sotano t={t} />,
    chars: [
      C("bob", "Bob", 540, [{ t: w("f", "hunde"), move: { y: 1720 }, dur: 0.4 }, { t: w("f", "salva"), move: { y: 1640 }, dur: 0.4 }, { t: w("f", "ríe"), expr: "joy" }, { t: w("f", "esconde"), expr: "sadness" }]),
      C("sasha", "Sasha", 300, [{ t: w("f", "salva"), pose: "armsUp", dur: 0.6 }, { t: 0, expr: "anger" }], { holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("f", "hunde"), s: "splash", v: 0.8 }, { t: w("f", "mordida"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "esconde") - 0.2} text="🌊 BOB *SE HUNDE*" color={RED} />
        <Card t={t} t0={w("f", "esconde") - 0.2} t1={D("f") + 0.2} text="🤫 BOB *ESCONDE UNA MORDIDA*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Iglesia t={t} statue={false} />,
    fx: () => <W><text x={540} y={1180} fontSize={44} fontWeight={900} textAnchor="middle" fill="#3a1a10" fontFamily="sans-serif" transform="rotate(-4 540 1180)">TE VAS A QUEMAR POR ESTO</text></W>,
    chars: [C("carl3", "Carl", 280, [{ t: w("g", "marcas"), pose: "point", dur: 2 }, { t: w("g", "frase"), expr: "surprise" }], { facing: 1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "frase") - 0.2} text="🔪 *MARCAS EN LAS PAREDES*" />
        <Card t={t} t0={w("g", "frase") - 0.2} t1={D("g") + 0.2} text="🔥 «*TE VAS A QUEMAR POR ESTO*»" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <IglesiaAdentro t={t} />,
    chars: [
      C("bob", "Bob", 260, [{ t: 0.2, talk: 2 }, { t: 0, expr: "joy" }]),
      C("abraham", "Abraham", 540, [{ t: w("h", "abraham") - 0.1, talk: 3 }, { t: 0, expr: "focus" }]),
      C("rick4", "Rick", 820, [{ t: w("h", "pensar") - 0.6, talk: 1 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "pide") - 0.2} text="🏛️ ABRAHAM *QUIERE IRSE YA*" />
        <Card t={t} t0={w("h", "pide") - 0.2} t1={D("h") + 0.2} text="🤔 «*LO VOY A PENSAR*»" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <IglesiaAdentro t={t} dark />,
    chars: [
      C("glenn4", "Glenn", 120, [{ t: w("i", "risas"), pose: "cheer", dur: 1 }, { t: 0, expr: "joy" }], { holding: () => <Botella /> }),
      C("maggie", "Maggie", 300, [{ t: 0, expr: "joy" }]),
      C("abraham", "Abraham", 500, [{ t: w("i", "risas"), pose: "cheer", dur: 1 }, { t: 0, expr: "joy" }]),
      C("rick4", "Rick", 720, [{ t: w("i", "rick") - 0.1, talk: 1.6 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("bob", "Bob", 920, [{ t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "rick") - 0.2} text="🍷 *VINO Y RISAS*" />
        <Card t={t} t0={w("i", "rick") - 0.2} t1={D("i") + 0.2} text="🏛️ «*VAMOS A WASHINGTON*»" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Iglesia t={t} statue={false} dusk={1} />,
    chars: [C("bob", "Bob", 540, [{ t: w("j", "llora"), expr: "sadness" }, { t: w("j", "sienta"), pose: "sit", dur: 99 }], { y: 1640 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "nadie") - 0.2} text="😢 BOB *LLORA SOLO*" />
        <Card t={t} t0={w("j", "nadie") - 0.2} t1={D("j") + 0.2} text="❓ *NADIE SABE POR QUÉ*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    fx: ({ t }) => <W><g transform="translate(540 1640)"><Fogata t={t} x={0} y={0} /></g></W>,
    chars: [
      C("bob", "Bob", 300, [lie(90), { t: 0, expr: "sleep" }, { t: w("k", "despierta"), expr: "surprise" }], { y: 1600 }),
      C("gareth", "Gareth", 800, [{ t: 0, alpha: 0 }, { t: w("k", "gareth") - 0.2, alpha: 1, dur: 0.3 }, { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: w("k", "golpea"), s: "hit", v: 0.9 }, { t: w("k", "gareth"), s: "boom", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "despierta") - 0.2} text="💥 *LO GOLPEAN*" color={RED} />
        <Card t={t} t0={w("k", "gareth") - 0.4} t1={D("k") + 0.2} text="😈 *GARETH*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    fx: ({ t }) => <W><g transform="translate(540 1640)"><Fogata t={t} x={0} y={0} /></g></W>,
    chars: [
      C("bob", "Bob", 240, [lie(90), { t: 0, expr: "surprise" }], { y: 1600 }),
      C("gareth", "Gareth", 600, [{ t: 0.2, talk: 3 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("mary", "", 820, [], { facing: -1 }),
      C("woodbury2", "", 1000, [], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "terminus") - 0.2} text="😶 «*NO TE VAMOS A HACER DAÑO… TODAVÍA*»" color={RED} />
        <Card t={t} t0={w("l", "terminus") - 0.2} t1={D("l") + 0.2} text="🍽️ *Y TIENEN HAMBRE*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <BosqueNoche t={t} />,
    fx: ({ t }) => <W><g transform="translate(540 1640)"><Fogata t={t} x={0} y={0} /></g></W>,
    chars: [
      C("bob", "Bob", 300, [lie(90), { t: w("m", "mira"), expr: "surprise" }, { t: w("m", "gareth"), expr: "sadness" }], { y: 1600 }),
      C("gareth", "Gareth", 700, [{ t: w("m", "gareth") - 0.1, talk: 3 }, { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: w("m", "pasó"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={D("m") - 0.6} t1={D("m") + 0.4} />
        <Card t={t} t0={0.2} t1={w("m", "gareth") - 0.2} text="😨 BOB *MIRA SU PIERNA*" color={RED} />
        <Card t={t} t0={w("m", "gareth") - 0.2} t1={D("m") - 0.4} text="😱 *ERAN CANÍBALES*" color={RED} />
      </>
    ),
  },
};

export const w5c2: HorrorDef = {
  id: "w5c2",
  audio: T.audio,
  scenes,
  hook: "Encontraron una iglesia… y un cura que escondía algo.",
  hookScene: "g",
  hookAt: w("g", "frase"),
  hookSfx: "boom",
  question: "¿Le creerías al padre Gabriel? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 3 👆",
  part: "T5 · CAP 2",
  dyn: true,
};
