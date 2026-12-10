import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Cuchillo, Pistola, Rifle } from "../twd/weapons";
import { Negro } from "../twd3/sets4";
import { Commonwealth, Meridian } from "./sets12";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w11c8.audio.json";

const T = tools(data, "w11c8");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Meridian t={t} fire={1} />,
    chars: [C("maggie10", "Maggie", 360, [{ t: 0, expr: "anger" }, { t: w("a", "ataca"), walk: 540, dur: 1, run: true }], { holding: () => <Pistola /> }), C("segador", "", 820, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    sfx: [{ t: w("a", "ataca"), s: "shot", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="⚔️ *MAGGIE ATACA MERIDIAN*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Meridian t={t} fire={1} />,
    chars: [C("segador", "", 360, [{ t: 0, expr: "anger" }], { holding: () => <Rifle /> }), C("segador", "", 720, [{ t: 0, expr: "anger" }], { holding: () => <Rifle />, facing: -1 })],
    sfx: [{ t: 0.2, s: "shot", v: 0.6 }, { t: w("b", "los"), s: "boom", v: 0.5 }],
    shake: [[0.2, 14, 0.5]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "los") - 0.2} text="💥 *DISPAROS, GRITOS, FUEGO*" />
        <Card t={t} t0={w("b", "los") - 0.2} t1={D("b") + 0.2} text="🛡️ *LOS SEGADORES DEFIENDEN*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Meridian t={t} />,
    chars: [C("pope", "Pope", 360, [{ t: 0, expr: "anger" }, { t: w("c", "atrapa"), pose: "point", dur: 1.6 }], { holding: () => <Cuchillo /> }), C("daryl9", "Daryl", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    sfx: [{ t: w("c", "atrapa"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "lo") - 0.2} text="😈 *POPE ATRAPA A DARYL*" />
        <Card t={t} t0={w("c", "lo") - 0.2} t1={D("c") + 0.2} text="⚠️ *LO QUIERE ELIMINAR*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Meridian t={t} />,
    chars: [C("leah", "Leah", 200, [{ t: 0, expr: "focus" }, { t: w("d", "aparece"), walk: 420, dur: 0.5 }]), C("pope", "Pope", 560, [{ t: 0, expr: "surprise" }, { t: w("d", "pantalla"), rot: -90, dur: 0.4 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "y") - 0.2} text="😮 *LEAH APARECE*" />
        <Card t={t} t0={w("d", "y") - 0.2} t1={D("d") + 0.2} text="⚫ *Y POPE CAE*" />
        <Negro t={t} t0={w("d", "pantalla")} t1={D("d") + 0.3} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Meridian t={t} />,
    chars: [C("leah", "Leah", 360, [{ t: 0, expr: "focus" }, { t: w("e", "le"), talk: 1.5 }, { t: w("e", "le"), pose: "point", dur: 1.6 }]), C("daryl9", "Daryl", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "le") - 0.2} text="👑 *LEAH, NUEVA LÍDER*" />
        <Card t={t} t0={w("e", "le") - 0.2} t1={D("e") + 0.2} text="🚪 «*ANDATE*»" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Meridian t={t} fire={1} />,
    chars: [C("maggie10", "Maggie", 360, [{ t: 0, expr: "anger" }, { t: w("f", "pelea"), pose: "hold", dur: 3 }], { holding: () => <Pistola /> }), C("segador", "", 760, [{ t: 0, expr: "anger" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "pelea") - 0.2} text="🚪 *MAGGIE ENTRA*" />
        <Card t={t} t0={w("f", "pelea") - 0.2} t1={D("f") + 0.2} text="⚔️ *PELEA CON LOS QUE QUEDAN*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Meridian t={t} />,
    chars: [C("negan9", "Negan", 360, [{ t: 0, expr: "focus" }, { t: w("g", "salva"), walk: 500, dur: 0.6 }]), C("maggie10", "Maggie", 680, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "maggie", 1) - 0.2} text="🦸 *NEGAN SALVA A MAGGIE*" />
        <Card t={t} t0={w("g", "maggie", 1) - 0.2} t1={D("g") + 0.2} text="🤐 *ELLA NO DICE NADA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("eugene", "Eugene", 360, [{ t: 0, expr: "joy" }]), C("max", "Stephanie", 700, [{ t: 0, expr: "joy" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "sale") - 0.2} text="🏙️ *EN LA COMMONWEALTH…*" />
        <Card t={t} t0={w("h", "sale") - 0.2} t1={D("h") + 0.2} text="💕 *EUGENE SALE CON STEPHANIE*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("max", "Stephanie", 360, [{ t: 0, expr: "surprise" }, { t: w("i", "no"), look: -1 }]), C("eugene", "Eugene", 700, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "stephanie") - 0.2} text="🤔 *ALGO RARO…*" />
        <Card t={t} t0={w("i", "stephanie") - 0.2} t1={D("i") + 0.2} text="📻 *NO RECUERDA LO DE LA RADIO*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Commonwealth t={t} night />,
    chars: [C("eugene", "Eugene", 540, [{ t: 0, expr: "focus" }, { t: w("j", "sospecha"), pose: "think", dur: 3 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "y") - 0.2} text="🧐 *EUGENE SOSPECHA*" />
        <Card t={t} t0={w("j", "y") - 0.2} t1={D("j") + 0.2} text="❓ «*¿Y SI NO ES ELLA?*»" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Meridian t={t} />,
    chars: [C("maggie10", "Maggie", 360, [{ t: 0, expr: "anger" }, { t: w("k", "busca"), look: 1 }], { holding: () => <Pistola /> }), C("leah", "Leah", 820, [{ t: 0, expr: "neutral" }, hide(w("k", "escapa"))], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "leah", 1) - 0.2} text="🔎 *MAGGIE BUSCA A LEAH*" />
        <Card t={t} t0={w("k", "leah", 1) - 0.2} t1={D("k") + 0.2} text="🏃 *LEAH SE ESCAPA*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Meridian t={t} />,
    chars: [C("daryl9", "Daryl", 360, [{ t: 0, expr: "focus" }]), C("maggie10", "Maggie", 720, [{ t: 0, expr: "focus" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "ahora") - 0.2} text="🤝 *DARYL AYUDA A MAGGIE*" />
        <Card t={t} t0={w("l", "ahora") - 0.2} t1={D("l") + 0.2} text="🏁 *LA GUERRA, CASI TERMINADA*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("leah", "Leah", 540, [{ t: 0, expr: "anger" }, { t: w("m", "mira"), look: -1 }])],
    sfx: [{ t: w("m", "todavía"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "todavía") - 0.2} text="👀 *LEAH MIRA DESDE LEJOS*" />
        <Card t={t} t0={w("m", "todavía") - 0.2} t1={D("m") + 0.2} text="⚠️ *TODAVÍA NO TERMINÓ*" color={RED} />
      </>
    ),
  },
};

export const w11c8: HorrorDef = {
  id: "w11c8",
  audio: T.audio,
  scenes,
  hook: "Atacaron Meridian… y el líder de los Segadores cayó.",
  hookScene: "d",
  hookAt: w("d", "leah"),
  hookSfx: "heartbeat",
  question: "¿Pope merecía caer? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 9 👆",
  part: "T11 · CAP 8",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
