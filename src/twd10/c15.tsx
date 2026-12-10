import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque, Horda } from "../twd/sets2";
import { Ballesta, Cuchillo, Pistola, Rifle } from "../twd/weapons";
import { Mascara } from "../twd9/sets10";
import { Parlantes, Torre } from "./sets11";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w10c15.audio.json";

const T = tools(data, "w10c15");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Torre t={t} night />,
    chars: [C("carol9", "Carol", 340, [{ t: 0, expr: "surprise" }]), C("daryl9", "Daryl", 660, [{ t: 0, expr: "focus" }], { holding: () => <Ballesta />, facing: -1 })],
    under: ({ t }) => <W><Horda t={t} k={1} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🧟 *LA TORRE, RODEADA*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Torre t={t} />,
    chars: [C("carol9", "Carol", 540, [{ t: 0, expr: "focus" }, { t: w("b", "usar"), pose: "point", dur: 1.6 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "usar") - 0.2} text="🧠 *CAROL TIENE UN PLAN*" />
        <Card t={t} t0={w("b", "usar") - 0.2} t1={D("b") + 0.2} text="🎵 *¡USAR MÚSICA!*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Torre t={t} />,
    chars: [C("eugene", "Eugene", 240, [{ t: 0, expr: "joy" }]), C("negan9", "Negan", 900, [{ t: 0, expr: "joy" }], { facing: -1 })],
    fx: ({ t }) => <W><Parlantes x={560} y={1650} t={t} /></W>,
    sfx: [{ t: w("c", "música"), s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "los") - 0.2} text="🔊 *PARLANTES EN UN AUTO*" />
        <Card t={t} t0={w("c", "los") - 0.2} t1={D("c") + 0.2} text="🧟 *LOS MUERTOS LA SIGUEN*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 200, [{ t: 0, expr: "neutral" }, { t: w("d", "caminan"), walk: 360, dur: 3 }], { holding: () => <Mascara /> }), C("lydia", "Lydia", 400, [{ t: 0, expr: "neutral" }, { t: w("d", "caminan"), walk: 560, dur: 3 }], { holding: () => <Mascara /> }), C("negan9", "Negan", 600, [{ t: 0, expr: "neutral" }, { t: w("d", "caminan"), walk: 760, dur: 3 }], { holding: () => <Mascara /> }), C("carol9", "Carol", 800, [{ t: 0, expr: "neutral" }, { t: w("d", "caminan"), walk: 960, dur: 3 }], { holding: () => <Mascara /> })],
    under: ({ t }) => <W><Horda t={t} k={1} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "caminan") - 0.2} text="🎭 *SE PONEN PIELES DE MUERTO*" />
        <Card t={t} t0={w("d", "caminan") - 0.2} t1={D("d") + 0.2} text="🧟 *CAMINAN ENTRE LA MANADA*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("lydia", "Lydia", 360, [{ t: 0, expr: "neutral" }, { t: 0.2, walk: 480, dur: 3 }], { holding: () => <Mascara /> }), C("daryl9", "Daryl", 620, [{ t: 0, expr: "neutral" }, { t: 0.2, walk: 740, dur: 3 }], { holding: () => <Mascara /> })],
    under: ({ t }) => <W><Horda t={t} k={1} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "no", 1) - 0.2} text="🐢 *DESPACIO*" />
        <Card t={t} t0={w("e", "no", 1) - 0.2} t1={D("e") + 0.2} text="🤫 *SIN HACER RUIDO*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("susu", "", 360, [{ t: 0, expr: "anger" }, { t: w("f", "grita"), pose: "point", dur: 1.6 }]), C("daryl9", "Daryl", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    under: ({ t }) => <W><Horda t={t} k={1} /></W>,
    sfx: [{ t: w("f", "grita"), s: "roar", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "grita") - 0.2} text="👀 *UN SUSURRADOR LOS VE*" />
        <Card t={t} t0={w("f", "grita") - 0.2} t1={D("f") + 0.2} text="📢 *¡GRITA!*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("lydia", "Lydia", 360, [{ t: 0, expr: "focus" }, { t: w("g", "guía"), pose: "point", dur: 1.6 }]), C("daryl9", "Daryl", 640, [{ t: 0, expr: "focus" }], { holding: () => <Cuchillo /> })],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "daryl") - 0.2} text="🧭 *LYDIA LOS GUÍA*" />
        <Card t={t} t0={w("g", "daryl") - 0.2} t1={D("g") + 0.2} text="🛡️ *DARYL LA PROTEGE*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("eugene", "Eugene", 300, [{ t: 0, expr: "surprise" }]), C("soldado", "", 700, [{ t: 0, expr: "neutral" }], { holding: () => <Rifle />, facing: -1 }), C("soldado", "", 900, [{ t: 0, expr: "neutral" }], { holding: () => <Rifle />, facing: -1 })],
    sfx: [{ t: w("h", "unos"), s: "clank", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "unos") - 0.2} text="🚶 *EUGENE LLEGA A UN LUGAR RARO*" />
        <Card t={t} t0={w("h", "unos") - 0.2} t1={D("h") + 0.2} text="🤖 *¡SOLDADOS DE BLANCO!*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("soldado", "", 360, [{ t: 0, expr: "neutral" }, { t: w("i", "les"), talk: 1.5 }], { holding: () => <Rifle /> }), C("eugene", "Eugene", 720, [{ t: 0, expr: "surprise" }, { t: w("i", "les"), pose: "armsUp", dur: 3 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "no") - 0.2} text="🔫 *LES APUNTAN*" />
        <Card t={t} t0={w("i", "no") - 0.2} t1={D("i") + 0.2} text="✋ «*NO SE MUEVAN*»" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("ezequiel", "Ezequiel", 260, [{ t: 0, expr: "surprise" }, { t: 0.2, pose: "armsUp", dur: 99 }]), C("yumiko", "Yumiko", 520, [{ t: 0, expr: "surprise" }, { t: 0.2, pose: "armsUp", dur: 99 }]), C("princess", "Princess", 780, [{ t: 0, expr: "surprise" }, { t: w("j", "princess"), pose: "cower", dur: 3 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "princess") - 0.2} text="🙌 *MANOS ARRIBA*" />
        <Card t={t} t0={w("j", "princess") - 0.2} t1={D("j") + 0.2} text="😰 *PRINCESS TIEMBLA*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Torre t={t} night />,
    chars: [C("gabriel", "Gabriel", 340, [{ t: 0, expr: "focus" }], { holding: () => <Pistola /> }), C("rosita", "Rosita", 700, [{ t: 0, expr: "focus" }], { holding: () => <Pistola />, facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "protegen") - 0.2} text="🏥 *EN LA TORRE*" />
        <Card t={t} t0={w("k", "protegen") - 0.2} t1={D("k") + 0.2} text="🛡️ *PROTEGEN A LOS HERIDOS*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 340, [{ t: 0, expr: "focus" }, { t: w("l", "lo"), look: 1 }], { holding: () => <Cuchillo /> }), C("beta", "Beta", 880, [{ t: 0, expr: "anger" }], { facing: -1 })],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    sfx: [{ t: w("l", "lo"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "lo") - 0.2} text="👀 *DARYL VE A BETA*" />
        <Card t={t} t0={w("l", "lo") - 0.2} t1={D("l") + 0.2} text="😠 *LO MIRA FIJO*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("daryl9", "Daryl", 340, [{ t: 0, expr: "anger" }, { t: w("m", "va"), walk: 700, dur: 1.5 }], { holding: () => <Cuchillo /> }), C("beta", "Beta", 900, [{ t: 0, expr: "anger" }], { facing: -1 })],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "va") - 0.2} text="🔪 *AGARRA SU CUCHILLO*" />
        <Card t={t} t0={w("m", "va") - 0.2} t1={D("m") + 0.2} text="⚔️ *VA DIRECTO HACIA BETA*" color={RED} />
      </>
    ),
  },
};

export const w10c15: HorrorDef = {
  id: "w10c15",
  audio: T.audio,
  scenes,
  hook: "La torre estaba rodeada… y tenían un último plan.",
  hookScene: "d",
  hookAt: w("d", "pieles"),
  hookSfx: "heartbeat",
  question: "¿El plan va a funcionar? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 16 👆",
  part: "T10 · CAP 15",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
