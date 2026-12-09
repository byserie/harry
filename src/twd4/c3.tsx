import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque, Horda } from "../twd/sets2";
import { Arroyo, Auto, Ruta } from "../twd/sets3";
import { Ballesta, Pistola } from "../twd/weapons";
import { C, Card, RED, W, hide, showAt, zs } from "../twd3/kit";
import { Celdas, Katana, Martillo, Pasillo, Prision } from "../twd3/sets4";
import data from "../data/w4c3.audio.json";

const T = tools(data, "w4c3");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Prision t={t} walkers={1} dusk />,
    chars: [
      C("tyreese", "Tyreese", 480, [{ t: 0, expr: "sadness" }, { t: w("a", "destrozado"), pose: "sad", dur: 99 }]),
    ],
    sfx: [{ t: w("a", "ahora"), s: "heartbeat", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="💔 KAREN *ERA SU NOVIA*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Prision t={t} walkers={1} />,
    chars: [
      C("tyreese", "Tyreese", 380, [{ t: 0.2, talk: 2 }, { t: 0, expr: "anger" }, { t: w("b", "pega") - 0.2, pose: "armsUp", dur: 0.5 }]),
      C("rick4", "Rick", 680, [{ t: w("b", "calmarlo"), pose: "point", dur: 1 }, { t: w("b", "pega"), expr: "surprise" }, { t: w("b", "enoja"), expr: "anger" }, { t: w("b", "paliza"), pose: "armsUp", dur: 0.4 }, { t: w("b", "paliza") + 0.6, pose: "armsUp", dur: 0.4 }, { t: w("b", "paliza") + 1.2, pose: "armsUp", dur: 0.4 }], { facing: -1 }),
    ],
    sfx: [{ t: w("b", "pega"), s: "hit", v: 0.7 }, { t: w("b", "paliza"), s: "hit", v: 0.7 }, { t: w("b", "paliza") + 0.6, s: "hit", v: 0.7 }, { t: w("b", "paliza") + 1.2, s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "pega") - 0.2} text="😡 «¡ENCONTRÁ *AL CULPABLE*!»" color={RED} />
        <Card t={t} t0={w("b", "pega") - 0.2} t1={D("b") + 0.2} text="👊 RICK *EXPLOTA*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("rick4", "Rick", 540, [{ t: 0, pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("c", "espejo"), look: 1 }]),
    ],
    fx: () => <W><g stroke="#141418" strokeWidth={6}><rect x={680} y={1060} width={180} height={240} rx={12} fill="#a8c0d0" /><rect x={700} y={1080} width={140} height={200} rx={8} fill="#c8dce8" opacity={0.7} /></g></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "ve") - 0.2} text="🪞 SE MIRA *AL ESPEJO*" />
        <Card t={t} t0={w("c", "ve") - 0.2} t1={D("c") + 0.2} text="😶 EL GRANJERO *DESAPARECE*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("glenn4", "Glenn", 360, [{ t: w("d", "glenn"), pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }]),
      C("sasha", "Sasha", 640, [{ t: w("d", "sasha"), pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    sfx: [{ t: w("d", "gripe"), s: "hiss", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "glenn") - 0.2} text="🦠 MÁS DE *20 ENFERMOS*" color={RED} />
        <Card t={t} t0={w("d", "glenn") - 0.2} t1={D("d") + 0.2} text="🤒 GLENN Y SASHA, *CONTAGIADOS*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Prision t={t} walkers={1} gateOpen />,
    chars: [
      C("hershel3b", "Hershel", 200, [{ t: 0.3, talk: 2.4 }, { t: 0, expr: "focus" }]),
      C("daryl3", "Daryl", 440, [hide(0), showAt(w("e", "daryl") - 0.2)], { holding: () => <Ballesta />, facing: -1 }),
      C("michonne", "Michonne", 620, [hide(0), showAt(w("e", "daryl") - 0.2)], { holding: () => <Katana />, facing: -1 }),
      C("bob", "Bob", 790, [hide(0), showAt(w("e", "daryl") - 0.2)], { facing: -1 }),
      C("tyreese", "Tyreese", 960, [hide(0), showAt(w("e", "daryl") - 0.2)], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "daryl") - 0.2} text="💊 REMEDIOS EN *UNA FACULTAD*" />
        <Card t={t} t0={w("e", "daryl") - 0.2} t1={D("e") + 0.2} text="🚗 SALEN *A BUSCARLOS*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Ruta t={t} speed={t < w("f", "golpe") ? 1 : 0} />,
    fx: ({ t }) => (
      <W>
        <Auto x={540} y={1640} c="#5a6a8a" s={1.6} />
        {t > w("f", "manada") - 0.2 ? <Horda t={t} k={Math.min(1, (t - w("f", "manada") + 0.2) / 1.5)} /> : null}
      </W>
    ),
    chars: [],
    sfx: [{ t: 0.1, s: "engine", v: 0.6 }, { t: w("f", "radio"), s: "static", v: 0.5 }, { t: w("f", "golpe"), s: "crash", v: 0.6 }, { t: w("f", "manada"), s: "roar", v: 0.7 }],
    shake: [[w("f", "golpe"), 0.7, 0.6]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "manada") - 0.2} text="📻 *UNA VOZ* EN LA RADIO" />
        <Card t={t} t0={w("f", "manada") - 0.2} t1={D("f") + 0.2} text="🧟 *MILES* DE MUERTOS" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Ruta t={t} />,
    fx: ({ t }) => <W><Auto x={540} y={1640} c="#5a6a8a" s={1.6} /><Horda t={t} k={1} /></W>,
    chars: [],
    sfx: [{ t: 0.2, s: "roar", v: 0.6 }, { t: w("g", "grita"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "bob") - 0.2} text="😰 LA MANADA *NO TERMINA*" color={RED} />
        <Card t={t} t0={w("g", "bob") - 0.2} t1={D("g") + 0.2} text="🤫 *SI LOS ESCUCHAN*, MUEREN" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("daryl3", "Daryl", -100, [{ t: w("h", "corriendo") - 0.2, walk: -400, dur: 1, run: true }], { holding: () => <Ballesta />, facing: -1 }),
      C("michonne", "Michonne", 60, [{ t: w("h", "corriendo"), walk: -400, dur: 1, run: true }], { holding: () => <Katana />, facing: -1 }),
      C("tyreese", "Tyreese", 540, [{ t: w("h", "tyreese"), expr: "anger" }, { t: w("h", "martillo"), pose: "armsUp", dur: 0.5 }, { t: w("h", "martillo") + 0.8, pose: "armsUp", dur: 0.5 }, { t: w("h", "martillo") + 1.6, pose: "armsUp", dur: 0.5 }], { holding: () => <Martillo /> }),
      ...zs(3, -200, 340, w("h", "rodeado"), 1.6),
      ...zs(3, 1300, 740, w("h", "rodeado"), 1.6),
    ],
    sfx: [{ t: w("h", "rompen"), s: "crash", v: 0.6 }, { t: w("h", "martillo"), s: "hit", v: 0.6 }, { t: w("h", "martillo") + 0.8, s: "hit", v: 0.6 }, { t: w("h", "martillo") + 1.6, s: "hit", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "tyreese") - 0.2} text="🏃 *CORREN* AL BOSQUE" />
        <Card t={t} t0={w("h", "tyreese") - 0.2} t1={D("h") + 0.2} text="🔨 TYREESE, *SOLO CONTRA TODOS*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("daryl3", "Daryl", 260, [{ t: w("i", "aparece"), expr: "surprise" }], { holding: () => <Ballesta /> }),
      C("bob", "Bob", 420, [{ t: w("i", "aparece"), expr: "surprise" }]),
      C("tyreese", "Tyreese", 1200, [{ t: w("i", "aparece") - 0.3, walk: 760, dur: 2 }, { t: 0, expr: "neutral" }], { facing: -1, holding: () => <Martillo /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "aparece") - 0.2} text="😢 ¿SE *MURIÓ*?" />
        <Card t={t} t0={w("i", "aparece") - 0.2} t1={D("i") + 0.2} text="💪 *VIVO*, CUBIERTO DE BARRO" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("hershel3b", "Hershel", 320, [{ t: 0.3, walk: 460, dur: 2 }, { t: w("j", "dice"), talk: 2.6 }, { t: 0, expr: "joy" }]),
      C("carl3", "Carl", 640, [{ t: w("j", "carl"), expr: "focus" }], { facing: -1, holding: () => <Pistola /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "dice") - 0.2} text="🌿 HIERBAS *PARA EL TÉ*" />
        <Card t={t} t0={w("j", "dice") - 0.2} t1={D("j") + 0.2} text="🙏 «HAY QUE *ARRIESGARSE*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("hershel3b", "Hershel", 360, [{ t: 0, pose: "hold", dur: 1.4 }, { t: w("k", "muerto"), expr: "surprise" }, { t: w("k", "agradece"), expr: "joy" }]),
      C("zombi1", "", 760, [{ t: w("k", "muerto") - 0.2, walk: 560, dur: 1 }, { t: w("k", "tiro") + 0.1, rot: 90, dur: 0.4 }], { facing: -1 }),
      C("carl3", "Carl", 100, [{ t: w("k", "tiro") - 0.3, pose: "point", dur: 1 }, { t: 0, expr: "focus" }], { holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("k", "muerto"), s: "hiss", v: 0.5 }, { t: w("k", "tiro"), s: "shot", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "carl") - 0.2} text="🧟 *UN MUERTO* DETRÁS" color={RED} />
        <Card t={t} t0={w("k", "carl") - 0.2} t1={D("k") + 0.2} text="🎯 *CARL LO SALVA*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Pasillo t={t} lights={[100]} />,
    chars: [
      C("hershel3b", "Hershel", 420, [{ t: w("l", "beso"), expr: "joy" }, { t: w("l", "médico") - 0.2, talk: 2 }]),
      C("maggie", "Maggie", 640, [{ t: 0, expr: "sadness" }, { t: w("l", "maggie"), pose: "point", dur: 1.2 }], { facing: -1 }),
      C("beth4", "Beth", 820, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "médico") - 0.2} text="😘 UN BESO *DE DESPEDIDA*" />
        <Card t={t} t0={w("l", "médico") - 0.2} t1={D("l") + 0.2} text="🩺 «SOY MÉDICO. *NO PUEDO MIRAR*»" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Arroyo t={t} hole={false} />,
    chars: [
      C("rick4", "Rick", 300, [{ t: 0.3, walk: 400, dur: 1.4 }, { t: w("m", "pregunta"), expr: "focus" }, { t: w("m", "mataste") - 0.4, talk: 1.8 }]),
      C("carol4", "Carol", 680, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    sfx: [{ t: w("m", "mataste"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "mataste") - 0.5} text="💧 RICK *ENCUENTRA A CAROL*" />
        <Card t={t} t0={w("m", "mataste") - 0.5} t1={D("m") + 0.2} text="❓ «¿VOS *LOS MATASTE*?»" color={RED} />
      </>
    ),
  },
  n: {
    bg: ({ t }) => <Arroyo t={t} hole={false} />,
    chars: [
      C("rick4", "Rick", 400, [{ t: w("n", "sí"), expr: "surprise" }]),
      C("carol4", "Carol", 680, [{ t: 0, expr: "neutral" }, { t: w("n", "dice"), talk: 1.8 }, { t: w("n", "carol") - 0.1, walk: 1400, dur: 3 }], { facing: -1 }),
    ],
    sfx: [{ t: w("n", "sí"), s: "boom", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("n", "sí") - 0.2} t1={w("n", "mudo") - 0.2} text="😳 «SÍ. *PARA SALVARNOS*»" color={RED} />
        <Card t={t} t0={w("n", "mudo") - 0.2} t1={D("n") + 0.2} text="😶 RICK *QUEDA MUDO*" />
      </>
    ),
  },
};

export const w4c3: HorrorDef = {
  id: "w4c3",
  audio: T.audio,
  scenes,
  hook: "Alguien mató a su novia… y Tyreese se volvió LOCO.",
  hookScene: "b",
  hookAt: w("b", "paliza"),
  hookSfx: "hit",
  question: "¿Carol hizo bien en matar a Karen? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 4 👆",
  part: "T4 · CAP 3",
  dyn: true,
};
