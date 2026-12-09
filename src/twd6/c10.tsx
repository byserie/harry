import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Tumba } from "../twd/sets3";
import { C, Card, RED, W, hide, lie, showAt } from "../twd3/kit";
import { Katana } from "../twd3/sets4";
import { Alexandria, CasaAlex, RutaSeca } from "../twd5/sets6";
import { Lago } from "./sets7";
import data from "../data/w6c10.audio.json";

const T = tools(data, "w6c10");
const { w, D } = T;

const Taza = () => (
  <g stroke="#141418" strokeWidth={3}>
    <rect x={0} y={-30} width={30} height={30} rx={4} fill="#f0ece0" />
  </g>
);

const CamionLatas = ({ sink = 0 }: { sink?: number }) => (
  <W>
    <g transform={`translate(700 ${1580 + sink * 260}) rotate(${sink * 12})`} stroke="#141418" strokeWidth={6} opacity={1 - sink * 0.5}>
      <rect x={-320} y={-260} width={420} height={230} fill="#c8c0a8" />
      <rect x={100} y={-200} width={170} height={170} fill="#4a6a8a" />
      <rect x={130} y={-180} width={100} height={70} fill="#9ac0d8" />
      <circle cx={-220} cy={-20} r={40} fill="#222" />
      <circle cx={180} cy={-20} r={40} fill="#222" />
    </g>
  </W>
);

const Menta = () => (
  <g stroke="#141418" strokeWidth={3}>
    <rect x={0} y={-24} width={50} height={24} rx={6} fill="#7ae0c0" />
  </g>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("rick5", "Rick", 420, [{ t: w("a", "feliz"), expr: "joy" }]),
      C("woodbury1", "", 760, [{ t: 0.3, pose: "hold", dur: 99 }, { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🔨 *DOS MESES DESPUÉS*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("carl6", "Carl", 200, [{ t: 0, expr: "joy" }]),
      C("rick5", "Rick", 500, [{ t: w("b", "rick"), pose: "hold", dur: 99 }, { t: w("b", "ríe"), expr: "joy" }], { holding: () => <Taza /> }),
      C("michonne", "Michonne", 760, [{ t: w("b", "ríe"), expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: w("b", "paz"), s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "rick") - 0.2} text="🏫 *CARL VA A LA ESCUELA*" />
        <Card t={t} t0={w("b", "rick") - 0.2} t1={D("b") + 0.2} text="☕ *POR FIN, PAZ*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <RutaSeca t={t} />,
    fx: () => <CamionLatas />,
    chars: [
      C("rick5", "Rick", 260, [{ t: w("c", "encuentran"), expr: "joy" }, { t: w("c", "aparece"), expr: "surprise" }]),
      C("daryl3", "Daryl", 420, [{ t: w("c", "aparece"), expr: "surprise" }]),
      C("jesus", "", 980, [hide(0), showAt(w("c", "aparece")), { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "aparece") - 0.2} text="🥫 *UN CAMIÓN LLENO DE LATAS*" />
        <Card t={t} t0={w("c", "aparece") - 0.2} t1={D("c") + 0.2} text="🧔 *UN TIPO CON BARBA Y GORRO*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <RutaSeca t={t} />,
    fx: () => <CamionLatas />,
    chars: [
      C("jesus", "Jesús", 540, [{ t: 0.2, pose: "wave", dur: 1 }, { t: 0, expr: "joy" }, { t: w("d", "roba"), walk: 1300, run: true, dur: 1.2 }]),
      C("rick5", "Rick", 260, [{ t: w("d", "roba"), expr: "surprise" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "ladrón") - 0.2} text="😊 *SE LLAMA JESÚS*" />
        <Card t={t} t0={w("d", "ladrón") - 0.2} t1={D("d") + 0.2} text="🔑 *¡LES ROBA LAS LLAVES!*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("jesus", "Jesús", 640, [{ t: 0.2, walk: 820, run: true, dur: 1 }, { t: w("e", "escapa"), walk: 1300, run: true, dur: 1 }, { t: 0, expr: "joy" }]),
      C("daryl3", "Daryl", 200, [{ t: 0.2, walk: 560, run: true, dur: 1.4 }, { t: 0, expr: "anger" }]),
      C("rick5", "Rick", 40, [{ t: 0.3, walk: 400, run: true, dur: 1.4 }, { t: 0, expr: "anger" }]),
    ],
    sfx: [{ t: w("e", "atrapan"), s: "hit", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "escapa") - 0.2} text="🏃 *LO PERSIGUEN*" />
        <Card t={t} t0={w("e", "escapa") - 0.2} t1={D("e") + 0.2} text="🤸 *IMPOSIBLE ATRAPARLO*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Lago t={t} night={false} />,
    fx: ({ t }) => <CamionLatas sink={t > w("f", "cae") ? Math.min(1, (t - w("f", "cae")) / 2) : 0} />,
    chars: [
      C("rick5", "Rick", 260, [{ t: w("f", "pelean"), pose: "armsUp", dur: 0.6 }, { t: w("f", "hunde"), expr: "sadness" }]),
      C("daryl3", "Daryl", 420, [{ t: w("f", "hunde"), expr: "anger" }]),
    ],
    sfx: [{ t: w("f", "cae"), s: "splash", v: 1 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "cae") - 0.2} text="🥊 *PELEA EN EL CAMIÓN*" />
        <Card t={t} t0={w("f", "cae") - 0.2} t1={D("f") + 0.2} text="🌊 *¡SE HUNDE CON LA COMIDA!*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [
      C("jesus", "", 540, [{ ...lie(90), t: 0 }, { t: 0, expr: "sleep" }], { y: 1640 }),
      C("rick5", "Rick", 300, [{ t: 0, expr: "focus" }]),
      C("daryl3", "Daryl", 800, [{ t: 0, expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "atan") - 0.2} text="💫 *JESÚS SE DESMAYA*" />
        <Card t={t} t0={w("g", "atan") - 0.2} t1={D("g") + 0.2} text="🚗 *LO LLEVAN A ALEXANDRIA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("michonne", "Michonne", 360, [{ t: 0, expr: "focus" }], { holding: () => <Katana /> }),
      C("spencer", "Spencer", 600, [{ t: w("h", "busca"), expr: "sadness" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "busca") - 0.2} text="🌲 *MICHONNE Y SPENCER*" />
        <Card t={t} t0={w("h", "busca") - 0.2} t1={D("h") + 0.2} text="💔 *SPENCER BUSCA A SU MAMÁ*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bosque t={t} />,
    fx: () => <W><Tumba x={540} y={1580} /></W>,
    chars: [
      C("spencer", "Spencer", 340, [{ t: w("i", "llora"), pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }]),
      C("michonne", "Michonne", 760, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "michonne") - 0.2} text="😢 *SPENCER ENCUENTRA A DEANNA*" />
        <Card t={t} t0={w("i", "michonne") - 0.2} t1={D("i") + 0.2} text="🪦 *LA DEJAN DESCANSAR*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("michonne", "Michonne", 380, [{ t: w("j", "da"), pose: "hold", dur: 1.4 }, { t: w("j", "ríen"), expr: "joy" }], { holding: (t) => (t > w("j", "da") && t < w("j", "rick", 1) ? <Menta /> : null) }),
      C("rick5", "Rick", 680, [{ t: w("j", "rick", 1), pose: "hold", dur: 1.4 }, { t: w("j", "ríen"), expr: "joy" }], { facing: -1, holding: (t) => (t > w("j", "rick", 1) ? <Menta /> : null) }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "rick", 1) - 0.2} text="🪥 *PASTA DE DIENTES DE MENTA*" />
        <Card t={t} t0={w("j", "rick", 1) - 0.2} t1={D("j") + 0.2} text="🍬 *Y PASTILLAS DE MENTA* 😂" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("rick5", "Rick", 460, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "joy" }], { y: 1640 }),
      C("michonne", "Michonne", 620, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "joy" }], { facing: -1, y: 1640 }),
    ],
    sfx: [{ t: w("k", "besan"), s: "sparkle", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "besan") - 0.2} text="🛋️ *EN EL SILLÓN*" />
        <Card t={t} t0={w("k", "besan") - 0.2} t1={D("k") + 0.2} text="💑 *¡RICK Y MICHONNE!*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("rick5", "Rick", 380, [{ t: 0, expr: "joy" }, { t: w("l", "alguien"), expr: "surprise" }]),
      C("michonne", "Michonne", 600, [{ t: 0, expr: "joy" }, { t: w("l", "alguien"), expr: "surprise" }]),
    ],
    sfx: [{ t: w("l", "alguien"), s: "creak", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "alguien") - 0.2} text="🌅 *SE DESPIERTAN JUNTOS*" />
        <Card t={t} t0={w("l", "alguien") - 0.2} t1={D("l") + 0.2} text="😳 *ALGUIEN EN LA PUERTA*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("jesus", "Jesús", 820, [{ t: w("m", "hola") - 0.1, talk: 2.4 }, { t: w("m", "hola"), pose: "wave", dur: 1 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("rick5", "Rick", 380, [{ t: 0, expr: "surprise" }]),
      C("michonne", "Michonne", 560, [{ t: 0, expr: "surprise" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "hola") - 0.2} text="😅 *ES JESÚS*" />
        <Card t={t} t0={w("m", "hola") - 0.2} t1={D("m") + 0.2} text="👋 «*TENEMOS QUE HABLAR*»" />
      </>
    ),
  },
};

export const w6c10: HorrorDef = {
  id: "w6c10",
  audio: T.audio,
  scenes,
  hook: "Rick y Daryl conocieron a un desconocido… que cambió todo.",
  hookScene: "d",
  hookAt: w("d", "roba"),
  hookSfx: "boom",
  question: "¿Rick y Michonne son la mejor pareja de la serie? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 11 👆",
  part: "T6 · CAP 10",
  dyn: true,
};
