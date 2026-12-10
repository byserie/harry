import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque, Horda } from "../twd/sets2";
import { Ballesta, Bate, Cuchillo, Pistola } from "../twd/weapons";
import { Bebe, Negro } from "../twd3/sets4";
import { Commonwealth, Oficina, Puesto } from "./sets12";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w11c22.audio.json";

const T = tools(data, "w11c22");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Puesto t={t} />,
    chars: [C("daryl9", "Daryl", 360, [{ t: 0, expr: "anger" }, { t: w("a", "atacan"), walk: 540, dur: 1, run: true }], { holding: () => <Ballesta /> }), C("trooper", "", 820, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    sfx: [{ t: w("a", "atacan"), s: "shot", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="⚔️ *ATACAN PARA RESCATARLOS*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Puesto t={t} />,
    chars: [C("daryl9", "Daryl", 200, [{ t: 0, expr: "anger" }], { holding: () => <Ballesta /> }), C("negan9", "Negan", 400, [{ t: 0, expr: "anger" }], { holding: () => <Bate /> }), C("maggie10", "Maggie", 600, [{ t: 0, expr: "anger" }], { holding: () => <Pistola /> }), C("carol9", "Carol", 800, [{ t: 0, expr: "anger" }], { holding: () => <Cuchillo /> })],
    sfx: [{ t: w("b", "pelean"), s: "hit", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "pelean") - 0.2} text="💪 *LOS CUATRO JUNTOS*" />
        <Card t={t} t0={w("b", "pelean") - 0.2} t1={D("b") + 0.2} text="⚔️ *PELEAN CON LOS GUARDIAS*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Puesto t={t} />,
    chars: [C("judith", "Judith", 360, [{ t: 0, expr: "joy" }, { t: w("c", "abre"), pose: "hold", dur: 1.5 }]), C("rj", "RJ", 600, [{ t: 0, expr: "joy" }, { t: w("c", "ayuda"), walk: 1000, dur: 1, run: true }]), C("hershelkid", "Hershel", 780, [{ t: 0, expr: "joy" }, { t: w("c", "ayuda"), walk: 1200, dur: 1, run: true }])],
    sfx: [{ t: w("c", "abre"), s: "creak", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "ayuda") - 0.2} text="🚪 *JUDITH ABRE LA PUERTA*" />
        <Card t={t} t0={w("c", "ayuda") - 0.2} t1={D("c") + 0.2} text="🏃 *LOS CHICOS ESCAPAN*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Puesto t={t} />,
    chars: [C("maggie10", "Maggie", 420, [{ t: 0, expr: "joy" }, { t: w("d", "abraza"), pose: "hold", dur: 3 }]), C("hershelkid", "Hershel", 600, [{ t: 0, expr: "joy" }], { facing: -1 })],
    sfx: [{ t: w("d", "abraza"), s: "chime", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "lo") - 0.2} text="👦 *MAGGIE ENCUENTRA A HERSHEL*" />
        <Card t={t} t0={w("d", "lo") - 0.2} t1={D("d") + 0.2} text="🫂 *LO ABRAZA FUERTE*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Puesto t={t} />,
    chars: [C("rosita", "Rosita", 540, [{ t: 0, expr: "joy" }, { t: w("e", "llora"), pose: "hold", dur: 99 }], { holding: () => <Bebe /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "llora") - 0.2} text="👶 *ROSITA ENCUENTRA A COCO*" />
        <Card t={t} t0={w("e", "llora") - 0.2} t1={D("e") + 0.2} text="😭 *LLORA DE ALEGRÍA*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Puesto t={t} />,
    chars: [C("lance", "Lance", 360, [{ t: 0, expr: "anger" }, { t: 0.2, pose: "hold", dur: 99 }], { holding: () => <Pistola /> }), C("rj", "RJ", 720, [{ t: 0, expr: "surprise" }, { t: 0.2, pose: "cower", dur: 99 }], { facing: -1 })],
    sfx: [{ t: w("f", "aparece"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "quiere") - 0.2} text="😠 *APARECE LANCE, ARMADO*" />
        <Card t={t} t0={w("f", "quiere") - 0.2} t1={D("f") + 0.2} text="⚠️ *QUIERE USAR A LOS CHICOS*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Puesto t={t} />,
    chars: [C("lance", "Lance", 820, [{ t: 0, expr: "anger" }], { holding: () => <Pistola />, facing: -1 }), C("maggie10", "Maggie", 420, [{ t: 0, expr: "anger" }, { t: w("g", "pone"), walk: 540, dur: 0.5 }]), C("rj", "RJ", 240, [{ t: 0, expr: "surprise" }, { t: 0.2, pose: "cower", dur: 99 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "no") - 0.2} text="🛡️ *MAGGIE SE PONE DELANTE*" />
        <Card t={t} t0={w("g", "no") - 0.2} t1={D("g") + 0.2} text="💪 *NO LES VA A PASAR NADA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Puesto t={t} />,
    chars: [C("maggie10", "Maggie", 360, [{ t: 0, expr: "anger" }]), C("lance", "Lance", 720, [{ t: 0, expr: "surprise" }, { t: w("h", "pantalla"), rot: -90, dur: 0.4 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "pantalla") - 0.2} text="⚔️ *LANCE PIERDE LA PELEA*" color={RED} />
        <Card t={t} t0={w("h", "pantalla") - 0.2} t1={D("h") + 0.2} text="⚫ *SE TERMINÓ*" />
        <Negro t={t} t0={w("h", "pantalla")} t1={D("h") + 0.3} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("judith", "Judith", 200, [{ t: 0, expr: "joy" }, { t: w("i", "huyen"), walk: 500, dur: 2, run: true }]), C("daryl9", "Daryl", 400, [{ t: 0, expr: "joy" }, { t: w("i", "huyen"), walk: 700, dur: 2, run: true }]), C("maggie10", "Maggie", 600, [{ t: 0, expr: "joy" }, { t: w("i", "huyen"), walk: 900, dur: 2, run: true }])],
    sfx: [{ t: w("i", "libres"), s: "cheer", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "libres") - 0.2} text="🏃 *HUYEN DEL PUESTO*" />
        <Card t={t} t0={w("i", "libres") - 0.2} t1={D("i") + 0.2} text="🕊️ *¡LIBRES!*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Oficina t={t} />,
    chars: [C("pamela", "Pamela", 540, [{ t: 0, expr: "surprise" }, { t: w("j", "pierde"), pose: "think", dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "pamela") - 0.2} text="🏙️ *EN LA COMMONWEALTH…*" />
        <Card t={t} t0={w("j", "pamela") - 0.2} t1={D("j") + 0.2} text="😰 *PAMELA PIERDE EL CONTROL*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("woodbury1", "", 360, [{ t: 0, expr: "anger" }, { t: 0.2, pose: "armsUp", dur: 99 }]), C("woodbury2", "", 640, [{ t: 0, expr: "anger" }, { t: 0.2, pose: "armsUp", dur: 99 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "se") - 0.2} text="👎 *YA NO LA QUIEREN*" />
        <Card t={t} t0={w("k", "se") - 0.2} t1={D("k") + 0.2} text="💥 *SE ARMA UN LÍO*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("zombi1", "", 360, [{ t: 0, expr: "neutral" }, { t: 0.2, walk: 600, dur: 4 }]), C("zombi2", "", 660, [{ t: 0, expr: "neutral" }, { t: 0.2, walk: 900, dur: 4 }])],
    under: ({ t }) => <W><Horda t={t} k={1} spread={1.2} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "camina") - 0.2} text="🧟 *UNA MANADA GIGANTE…*" />
        <Card t={t} t0={w("l", "camina") - 0.2} t1={D("l") + 0.2} text="🏙️ *CAMINA HACIA LA COMMONWEALTH*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 540, [{ t: 0, expr: "focus" }, { t: w("m", "mira"), look: 1 }], { holding: () => <Ballesta /> })],
    sfx: [{ t: w("m", "la"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "la") - 0.2} text="👀 *DARYL MIRA EL HORIZONTE*" />
        <Card t={t} t0={w("m", "la") - 0.2} t1={D("m") + 0.2} text="⚔️ *LA BATALLA FINAL SE ACERCA*" color={RED} />
      </>
    ),
  },
};

export const w11c22: HorrorDef = {
  id: "w11c22",
  audio: T.audio,
  scenes,
  hook: "Rescataron a los chicos… y Lance pagó por todo.",
  hookScene: "h",
  hookAt: w("h", "lance"),
  hookSfx: "heartbeat",
  question: "¿Lance tuvo su merecido? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 23 👆",
  part: "T11 · CAP 22",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
