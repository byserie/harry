import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { CasaVacia, Mirilla } from "../twd/sets";
import { Bosque } from "../twd/sets2";
import { Barrio, Ruta } from "../twd/sets3";
import { Pistola } from "../twd/weapons";
import { C, Card, RED, W, lie } from "../twd3/kit";
import { Katana } from "../twd3/sets4";
import { Pudin } from "./sets5";
import data from "../data/w4c9.audio.json";

const T = tools(data, "w4c9");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("rick4", "Rick", 260, [{ t: 0.2, walk: 520, dur: 6 }, { t: 0, expr: "sadness" }, { t: 0, pose: "sad", dur: 99 }]),
      C("carl3", "Carl", 480, [{ t: 0.2, walk: 800, dur: 6 }, { t: 0, expr: "anger" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🤕 RICK, *APENAS CAMINA*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("rick4", "Rick", 320, [{ t: 0, pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }]),
      C("carl3", "Carl", 700, [{ t: 0.2, talk: 4 }, { t: 0.2, pose: "point", dur: 3 }, { t: 0, expr: "anger" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.2, s: "whoosh", v: 0.3 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "judith") - 0.2} text="😡 «*TODO ES TU CULPA*»" color={RED} />
        <Card t={t} t0={w("b", "judith") - 0.2} t1={D("b") + 0.2} text="😶 RICK *NO CONTESTA*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <CasaVacia t={t} albums={false} />,
    chars: [
      C("rick4", "Rick", 360, [lie(90), { t: 0, expr: "sleep" }], { y: 1520 }),
      C("carl3", "Carl", 760, [{ t: w("c", "carl"), walk: 680, dur: 1 }, { t: 0, expr: "focus" }], { facing: -1, holding: () => <Pistola /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "carl") - 0.2} text="🛋️ RICK *NO SE DESPIERTA*" />
        <Card t={t} t0={w("c", "carl") - 0.2} t1={D("c") + 0.2} text="🧒 CARL, *SOLO CON TODO*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Barrio t={t} />,
    chars: [
      C("carl3", "Carl", 400, [{ t: w("d", "cae"), pose: "cower", dur: 0.8 }, { t: w("d", "pelea"), pose: "armsUp", dur: 0.6 }, { t: w("d", "escapa"), run: true, walk: 100, dur: 0.8 }, { t: 0, expr: "anger" }]),
      C("zombi4", "", 620, [{ t: w("d", "cae") - 0.3, walk: 480, dur: 0.3 }, { t: w("d", "escapa"), walk: 300, dur: 2 }], { facing: -1 }),
    ],
    sfx: [{ t: w("d", "cae"), s: "crash", v: 0.6 }, { t: w("d", "pelea"), s: "hit", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "cae") - 0.2} text="🏠 CARL *RECORRE EL BARRIO*" />
        <Card t={t} t0={w("d", "cae") - 0.2} t1={w("d", "zapato") - 0.2} text="🧟 *UN MUERTO ENCIMA*" color={RED} />
        <Card t={t} t0={w("d", "zapato") - 0.2} t1={D("d") + 0.2} text="👟 PIERDE *UN ZAPATO*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Barrio t={t} />,
    chars: [
      C("carl3", "Carl", 540, [{ t: w("e", "sube"), move: { y: 1100 }, dur: 0.6 }, { t: w("e", "sube") + 0.6, pose: "sit", dur: 99 }, { t: 0, expr: "joy" }], { holding: () => <Pudin /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "kilo") + 0.2} text="🍫 *PUDÍN DE CHOCOLATE*" />
        <Card t={t} t0={w("e", "kilo") + 0.2} t1={D("e") + 0.2} text="😋 SE LO COME *ENTERO*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <CasaVacia t={t} albums={false} />,
    chars: [
      C("rick4", "Rick", 300, [lie(90), { t: 0, expr: "sleep" }], { y: 1520 }),
      C("carl3", "Carl", 720, [{ t: 0.2, talk: 4 }, { t: 0, expr: "anger" }, { t: w("f", "lágrimas"), expr: "sadness" }, { t: w("f", "lágrimas"), pose: "sad", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "lágrimas") - 0.2} text="💪 «*YA NO TE NECESITO*»" />
        <Card t={t} t0={w("f", "lágrimas") - 0.2} t1={D("f") + 0.2} text="😢 *SE LE ESCAPAN LAS LÁGRIMAS*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("zombi1", "", 320, [{ t: 0.2, walk: 560, dur: 6 }]),
      C("michonne", "Michonne", 460, [{ t: 0.2, walk: 700, dur: 6 }, { t: 0, expr: "neutral" }], { holding: () => <Katana /> }),
      C("zombi2", "", 600, [{ t: 0.2, walk: 840, dur: 6 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "cortó") - 0.2} text="⛓️ MICHONNE, *COMO ANTES*" />
        <Card t={t} t0={w("g", "cortó") - 0.2} t1={D("g") + 0.2} text="👻 *ASÍ NADIE LA VE*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <CasaVacia t={t} albums={false} />,
    chars: [
      C("chico", "Andre", 300, [{ t: 0, expr: "joy" }]),
      C("michonne", "Michonne", 500, [{ t: 0, expr: "joy" }, { t: w("h", "reían"), pose: "cheer", dur: 1 }, { t: w("h", "oscurece"), expr: "sadness" }]),
      C("tony", "Mike", 720, [{ t: 0, expr: "joy" }], { facing: -1 }),
      C("dave", "Terry", 900, [{ t: 0, expr: "joy" }], { facing: -1 }),
    ],
    fx: ({ t }) => (t > w("h", "oscurece") ? <W><rect x={-460} y={0} width={2000} height={1920} fill="#000" opacity={Math.min(0.9, (t - w("h", "oscurece")) * 0.8)} /></W> : null),
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "oscurece") - 0.2} text="💭 *SU VIDA DE ANTES*" />
        <Card t={t} t0={w("h", "oscurece") - 0.2} t1={D("h") + 0.2} text="🌑 *TODO SE OSCURECE*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("michonne", "Michonne", 420, [{ t: 0, expr: "sadness" }, { t: w("i", "suelta"), pose: "armsUp", dur: 0.5 }, { t: w("i", "buscar"), walk: 1200, dur: 3 }], { holding: () => <Katana /> }),
      C("zombi2", "", 700, [{ t: w("i", "suelta") + 0.4, alpha: 0, dur: 0.3 }], { facing: -1 }),
    ],
    sfx: [{ t: w("i", "suelta"), s: "whoosh", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "suelta") - 0.2} text="😭 *SE DESPIERTA LLORANDO*" />
        <Card t={t} t0={w("i", "suelta") - 0.2} t1={D("i") + 0.2} text="🔎 VA A *BUSCAR A LOS DEMÁS*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CasaVacia t={t} albums={false} />,
    chars: [
      C("rick4", "Rick", 360, [{ t: 0, pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("j", "abraza"), move: { x: 480 }, dur: 0.6 }]),
      C("carl3", "Carl", 760, [{ t: w("j", "apunta"), pose: "point", dur: w("j", "abraza") - w("j", "apunta") }, { t: 0, expr: "sadness" }, { t: w("j", "abraza"), pose: "hold", dur: 99 }], { facing: -1, holding: (t) => (t < w("j", "abraza") ? <Pistola /> : null) }),
    ],
    sfx: [{ t: w("j", "tose"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "apunta") - 0.2} text="😨 ¿RICK *SE TRANSFORMA*?" color={RED} />
        <Card t={t} t0={w("j", "apunta") - 0.2} t1={D("j") + 0.2} text="🔫 CARL *NO PUEDE DISPARAR*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <CasaVacia t={t} albums={false} />,
    chars: [
      C("rick4", "Rick", 460, [{ t: w("k", "abraza"), pose: "hold", dur: 99 }, { t: 0, expr: "joy" }]),
      C("carl3", "Carl", 640, [{ t: 0.3, talk: 2.4 }, { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "abraza") - 0.2} text="🥺 «*TE EXTRAÑO*»" />
        <Card t={t} t0={w("k", "abraza") - 0.2} t1={D("k") + 0.2} text="🤗 *UN ABRAZO FUERTE*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => (t < w("l", "michonne") ? <CasaVacia t={t} albums={false} /> : <Mirilla t={t} />),
    chars: [
      C("rick4", "Rick", 360, [{ t: w("l", "golpea"), expr: "surprise" }, { t: w("l", "michonne"), alpha: 0, dur: 0.05 }, { t: w("l", "sonríe"), alpha: 1, dur: 0.05 }, { t: w("l", "sonríe"), expr: "joy" }, { t: w("l", "vos") - 0.6, talk: 1 }]),
      C("carl3", "Carl", 620, [{ t: w("l", "golpea"), expr: "surprise" }, { t: w("l", "michonne"), alpha: 0, dur: 0.05 }, { t: w("l", "sonríe"), alpha: 1, dur: 0.05 }], { facing: -1 }),
      C("michonne", "Michonne", 540, [{ t: 0, alpha: 0 }, { t: w("l", "michonne"), alpha: 1, dur: 0.1 }, { t: w("l", "sonríe"), alpha: 0, dur: 0.05 }, { t: 0, expr: "joy" }], { holding: () => <Katana /> }),
    ],
    sfx: [{ t: w("l", "golpea"), s: "knock", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "michonne") - 0.2} text="🚪 *ALGUIEN GOLPEA*" color={RED} />
        <Card t={t} t0={w("l", "michonne") - 0.2} t1={D("l") + 0.2} text="⚔️ *ES MICHONNE*" />
      </>
    ),
  },
};

export const w4c9: HorrorDef = {
  id: "w4c9",
  audio: T.audio,
  scenes,
  hook: "Rick no despertaba… y Carl se quedó solo.",
  hookScene: "j",
  hookAt: w("j", "apunta"),
  hookSfx: "heartbeat",
  question: "¿Carl ya era un hombre? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 10 👆",
  part: "T4 · CAP 9",
  dyn: true,
};
