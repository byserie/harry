import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Pistola } from "../twd/weapons";
import { C, Card, RED, hide, showAt } from "../twd3/kit";
import { Alexandria, Camara, CasaAlex, Galletas } from "./sets6";
import data from "../data/w5c12.audio.json";

const T = tools(data, "w5c12");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("deanna", "Deanna", 700, [{ t: w("a", "ahora"), pose: "hold", dur: 99 }, { t: 0, expr: "joy" }], { facing: -1, holding: () => <Camara /> }),
      C("rick4", "Rick", 340, [{ t: 0, pose: "sit", dur: 99 }], { y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🎥 *ENTREVISTAS CON CÁMARA*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("rick4", "Rick", 340, [{ t: 0, pose: "sit", dur: 99 }, { t: w("b", "dice") - 0.1, talk: 2.4 }, { t: 0, expr: "sadness" }], { y: 1640 }),
      C("deanna", "Deanna", 700, [{ t: 0.2, talk: 1.2 }, { t: 0, pose: "hold", dur: 99 }], { facing: -1, holding: () => <Camara /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "dice") - 0.2} text="❓ «*¿QUÉ QUERÉS?*»" />
        <Card t={t} t0={w("b", "dice") - 0.2} t1={D("b") + 0.2} text="👨‍👧‍👦 «*QUE MI FAMILIA ESTÉ A SALVO*»" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("carol5", "Carol", 340, [{ t: 0, pose: "sit", dur: 99 }, { t: w("c", "sonríe"), expr: "joy" }, { t: w("c", "actuación"), expr: "focus" }], { y: 1640 }),
      C("deanna", "Deanna", 700, [{ t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "joy" }], { facing: -1, holding: () => <Camara /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "actuación") - 0.2} text="🍪 «*ERA AMA DE CASA*»" />
        <Card t={t} t0={w("c", "actuación") - 0.2} t1={D("c") + 0.2} text="🎭 *TODO ES UNA ACTUACIÓN*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [C("rick4", "Rick", 540, [{ t: w("d", "entrega"), pose: "hold", dur: 1 }, { t: w("d", "afeita"), expr: "joy" }], { holding: (t) => (t < w("d", "entrega") + 1 ? <Pistola /> : null) })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "baña") - 0.2} text="🔫 *ENTREGAN LAS ARMAS*" />
        <Card t={t} t0={w("d", "baña") - 0.2} t1={D("d") + 0.2} text="🪒 *RICK SE AFEITA*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("enid", "Enid", 700, [{ t: w("e", "enid"), walk: 1100, dur: 2 }, { t: w("e", "dice") - 0.1, talk: 1.6 }], { facing: -1 }),
      C("carl3", "Carl", 360, [{ t: w("e", "sigue"), walk: 900, dur: 2 }, { t: 0, expr: "focus" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "enid") - 0.2} text="🧒 *CHICOS DE SU EDAD*" />
        <Card t={t} t0={w("e", "dice") - 0.2} t1={D("e") + 0.2} text="😶 «*ESTE LUGAR NO ES REAL*»" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("deanna", "Deanna", 700, [{ t: 0.2, talk: 2 }, { t: w("f", "dice") - 0.1, talk: 2 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("rick5", "Rick", 300, [{ t: 0, expr: "neutral" }]),
      C("michonne", "Michonne", 480, [{ t: 0, expr: "joy" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "michonne") - 0.2} text="👮 *RICK, POLICÍA DE ALEXANDRIA*" />
        <Card t={t} t0={w("f", "michonne") - 0.2} t1={D("f") + 0.2} text="🛡️ *Y MICHONNE TAMBIÉN*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Alexandria t={t} wall={false} />,
    chars: [
      C("aiden", "Aiden", 640, [{ t: w("g", "aiden"), pose: "cheer", dur: 1.6 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("glenn4", "Glenn", 320, [{ t: 0, expr: "focus" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "aiden") - 0.2} text="🎒 *SALEN A BUSCAR COSAS*" />
        <Card t={t} t0={w("g", "aiden") - 0.2} t1={D("g") + 0.2} text="😎 AIDEN, *EL FANFARRÓN*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Alexandria t={t} wall={false} />,
    chars: [
      C("zombi2", "", 820, [], { facing: -1 }),
      C("aiden", "Aiden", 600, [{ t: w("h", "enoja"), expr: "anger" }, { t: w("h", "pelean"), pose: "armsUp", dur: 0.5 }]),
      C("glenn4", "Glenn", 360, [{ t: w("h", "glenn") - 0.1, talk: 1.4 }, { t: w("h", "pelean") + 0.3, pose: "armsUp", dur: 0.5 }, { t: w("h", "gana"), pose: "cheer", dur: 0.8 }, { t: 0, expr: "anger" }]),
    ],
    sfx: [{ t: w("h", "pelean"), s: "hit", v: 0.7 }, { t: w("h", "pelean") + 0.5, s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "pelean") - 0.2} text="🧟 *JUEGA CON UN MUERTO ATADO*" color={RED} />
        <Card t={t} t0={w("h", "pelean") - 0.2} t1={D("h") + 0.2} text="👊 *GLENN LE GANA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("deanna", "Deanna", 620, [{ t: w("i", "dice") - 0.1, talk: 2.4 }, { t: 0, expr: "focus" }], { facing: -1 }),
      C("glenn4", "Glenn", 340, [{ t: 0, expr: "surprise" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "dice") - 0.2} text="👀 *DEANNA VE LA PELEA*" />
        <Card t={t} t0={w("i", "dice") - 0.2} t1={D("i") + 0.2} text="✅ «*TENÍAS RAZÓN*»" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("rick5", "Rick", 400, [{ t: 0, pose: "sit", dur: 99 }, { t: w("j", "sonríe"), expr: "joy" }], { y: 1640 }),
      C("jessie", "Jessie", 640, [{ t: w("j", "corta"), pose: "hold", dur: 3 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("pete", "Pete", 940, [hide(0), showAt(w("j", "pete"))], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "corta") - 0.2} text="👩 *JESSIE, UNA VECINA*" />
        <Card t={t} t0={w("j", "corta") - 0.2} t1={D("j") + 0.2} text="💇 *LE CORTA EL PELO*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [
      C("rick5", "Rick", 380, [{ t: w("k", "dice") - 0.1, talk: 4 }, { t: 0, expr: "focus" }]),
      C("carol5", "Carol", 680, [{ t: 0, expr: "focus" }], { facing: -1, holding: () => <Galletas /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "débiles") - 0.2} text="😏 «*NO DURARÍAN NI UN DÍA*»" />
        <Card t={t} t0={w("k", "débiles") - 0.2} t1={D("k") + 0.2} text="⚠️ «*TOMAMOS EL LUGAR*»" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("carl3", "Carl", 640, [{ t: 0.2, talk: 1.6 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("rick5", "Rick", 360, [{ t: w("l", "contesta"), talk: 2 }, { t: 0, expr: "focus" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "contesta") - 0.2} text="🙂 «*ME GUSTA ALEXANDRIA*»" />
        <Card t={t} t0={w("l", "contesta") - 0.2} t1={D("l") + 0.2} text="👀 «*NO TE ACOSTUMBRES*»" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [C("rick5", "Rick", 540, [{ t: w("m", "mira"), look: -1 }, { t: w("m", "plan"), expr: "focus" }])],
    sfx: [{ t: w("m", "plan"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "mal") - 0.2} text="🪟 *RICK MIRA POR LA VENTANA*" />
        <Card t={t} t0={w("m", "mal") - 0.2} t1={D("m") + 0.2} text="😈 *YA TIENE UN PLAN*" color={RED} />
      </>
    ),
  },
};

export const w5c12: HorrorDef = {
  id: "w5c12",
  audio: T.audio,
  scenes,
  hook: "Llegaron al lugar perfecto… y Rick ya planeaba robarlo.",
  hookScene: "k",
  hookAt: w("k", "débiles"),
  hookSfx: "boom",
  question: "¿Rick se adaptaría a Alexandria? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 13 👆",
  part: "T5 · CAP 12",
  dyn: true,
};
