import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { CasaVacia } from "../twd/sets";
import { Bosque } from "../twd/sets2";
import { Ballesta, Hacha, Rifle } from "../twd/weapons";
import { Alexandria } from "../twd5/sets6";
import { CampoPresos, Oficina } from "./sets12";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w11c18.audio.json";

const T = tools(data, "w11c18");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("lance", "Lance", 400, [{ t: 0, expr: "joy" }, { t: w("a", "llegan"), walk: 500, dur: 2 }]), C("trooper", "", 160, [{ t: 0, expr: "neutral" }, { t: w("a", "llegan"), walk: 260, dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🛡️ *LANCE LLEGA A ALEXANDRIA*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("lance", "Lance", 540, [{ t: 0, expr: "joy" }, { t: w("b", "dice"), talk: 2.5 }, { t: w("b", "dice"), pose: "armsUp", dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "ahora") - 0.2} text="📢 *LANCE DICE:*" />
        <Card t={t} t0={w("b", "ahora") - 0.2} t1={D("b") + 0.2} text="👑 «*AHORA ES DE LA COMMONWEALTH*»" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("maggie10", "Maggie", 300, [{ t: 0, expr: "anger" }, { t: 0.2, pose: "armsUp", dur: 99 }]), C("gabriel", "Gabriel", 540, [{ t: 0, expr: "anger" }, { t: 0.2, pose: "armsUp", dur: 99 }]), C("trooper", "", 800, [{ t: 0, expr: "neutral" }], { holding: () => <Rifle />, facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "los") - 0.2} text="⛓️ *ARRESTAN A MAGGIE Y A OTROS*" color={RED} />
        <Card t={t} t0={w("c", "los") - 0.2} t1={D("c") + 0.2} text="🏕️ *LOS LLEVAN A UN CAMPO*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("carol9", "Carol", 360, [{ t: 0, expr: "focus" }, { t: w("d", "escapan"), walk: 1300, dur: 1.5, run: true }]), C("daryl9", "Daryl", 160, [{ t: 0, expr: "focus" }, { t: w("d", "escapan"), walk: 1100, dur: 1.5, run: true }], { holding: () => <Ballesta /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "nadie") - 0.2} text="🏃 *CAROL Y DARYL SE ESCAPAN*" />
        <Card t={t} t0={w("d", "nadie") - 0.2} t1={D("d") + 0.2} text="❓ *NADIE SABE DÓNDE*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("judith", "Judith", 240, [{ t: 0, expr: "sadness" }]), C("rj", "RJ", 440, [{ t: 0, expr: "sadness" }]), C("hershelkid", "Hershel", 640, [{ t: 0, expr: "sadness" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "judith") - 0.2} text="😟 *LOS CHICOS, SOLOS*" />
        <Card t={t} t0={w("e", "judith") - 0.2} t1={D("e") + 0.2} text="👧 *JUDITH, RJ, COCO Y HERSHEL*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("trooper", "", 300, [{ t: 0, expr: "neutral" }, { t: w("f", "llevan"), walk: 500, dur: 2 }], { holding: () => <Rifle /> }), C("rj", "RJ", 600, [{ t: 0, expr: "surprise" }, { t: w("f", "llevan"), walk: 800, dur: 2 }]), C("hershelkid", "Hershel", 780, [{ t: 0, expr: "surprise" }, { t: w("f", "llevan"), walk: 980, dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "para") - 0.2} text="🚚 *SE LLEVAN A LOS CHICOS*" />
        <Card t={t} t0={w("f", "para") - 0.2} t1={D("f") + 0.2} text="😠 *PARA USARLOS*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("judith", "Judith", 540, [{ t: 0, expr: "surprise" }, { t: w("g", "grita"), pose: "armsUp", dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "pero") - 0.2} text="😫 *JUDITH GRITA*" />
        <Card t={t} t0={w("g", "pero") - 0.2} t1={D("g") + 0.2} text="💔 *PERO NO PUEDE HACER NADA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <CampoPresos t={t} />,
    chars: [C("aaron", "Aaron", 300, [{ t: 0, expr: "sadness" }, { t: 0.2, pose: "hold", dur: 99 }], { holding: () => <Hacha /> }), C("gabriel", "Gabriel", 560, [{ t: 0, expr: "sadness" }, { t: 0.2, pose: "hold", dur: 99 }]), C("trooper", "", 820, [{ t: 0, expr: "neutral" }], { holding: () => <Rifle />, facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "comen") - 0.2} text="⛏️ *TRABAJAN SIN PARAR*" />
        <Card t={t} t0={w("h", "comen") - 0.2} t1={D("h") + 0.2} text="🍞 *COMEN POCO*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CampoPresos t={t} />,
    chars: [C("maggie10", "Maggie", 540, [{ t: 0, expr: "anger" }, { t: w("i", "dice"), talk: 2.5 }, { t: w("i", "dice"), pose: "point", dur: 1.6 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "no") - 0.2} text="💪 *MAGGIE SE PONE DE PIE*" />
        <Card t={t} t0={w("i", "no") - 0.2} t1={D("i") + 0.2} text="✊ «*NO NOS VAN A ROMPER*»" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CasaVacia t={t} />,
    chars: [C("negan9", "Negan", 360, [{ t: 0, expr: "surprise" }]), C("annie", "Annie", 620, [{ t: 0, expr: "surprise" }]), C("trooper", "", 900, [{ t: 0, expr: "neutral" }], { holding: () => <Rifle />, facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "pero") - 0.2} text="🫣 *NEGAN Y ANNIE SE ESCONDEN*" />
        <Card t={t} t0={w("j", "pero") - 0.2} t1={D("j") + 0.2} text="⛓️ *PERO LOS ATRAPAN*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <CampoPresos t={t} />,
    chars: [C("negan9", "Negan", 360, [{ t: 0, expr: "sadness" }, { t: w("k", "termina"), walk: 480, dur: 2 }]), C("maggie10", "Maggie", 720, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "junto") - 0.2} text="🏕️ *NEGAN TERMINA EN EL CAMPO*" />
        <Card t={t} t0={w("k", "junto") - 0.2} t1={D("k") + 0.2} text="👀 *JUNTO A MAGGIE*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <CampoPresos t={t} />,
    chars: [C("maggie10", "Maggie", 360, [{ t: 0, expr: "neutral" }, { t: w("l", "mira"), look: 1 }]), C("negan9", "Negan", 720, [{ t: 0, expr: "neutral" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "por") - 0.2} text="👀 *MAGGIE LO MIRA*" />
        <Card t={t} t0={w("l", "por") - 0.2} t1={D("l") + 0.2} text="🤝 *POR FIN, DEL MISMO LADO*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Oficina t={t} />,
    chars: [C("lance", "Lance", 540, [{ t: 0, expr: "joy" }, { t: w("m", "sonríe"), pose: "crossed", dur: 3 }])],
    sfx: [{ t: w("m", "cree"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "cree") - 0.2} text="😁 *LANCE SONRÍE*" />
        <Card t={t} t0={w("m", "cree") - 0.2} t1={D("m") + 0.2} text="🏆 *CREE QUE GANÓ*" color={RED} />
      </>
    ),
  },
};

export const w11c18: HorrorDef = {
  id: "w11c18",
  audio: T.audio,
  scenes,
  hook: "La Commonwealth tomó Alexandria… y se llevó a los chicos.",
  hookScene: "f",
  hookAt: w("f", "chicos"),
  hookSfx: "heartbeat",
  question: "¿Pamela es peor que Negan? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 19 👆",
  part: "T11 · CAP 18",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
