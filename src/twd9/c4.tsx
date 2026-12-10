import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { PozoAdentro } from "../twd/sets3";
import { Ballesta, Pistola } from "../twd/weapons";
import { C, Card, RED, W, hide, showAt, zs } from "../twd3/kit";
import { Katana } from "../twd3/sets4";
import { CasaAlex } from "../twd5/sets6";
import { CeldaOscura } from "../twd7/sets8";
import data from "../data/w9c4.audio.json";

const T = tools(data, "w9c4");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("maggie6", "Maggie", 340, [{ t: 0, expr: "focus" }], { holding: () => <Pistola /> }),
      C("daryl7", "Daryl", 640, [{ t: 0, expr: "focus" }, { t: w("a", "ahora"), pose: "point", dur: 1.4 }], { facing: -1, holding: () => <Ballesta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🤫 *DARYL AYUDA A MAGGIE*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("rick5", "Rick", 150, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 360, dur: 2 }]),
      C("daryl7", "Daryl", 760, [{ t: 0, expr: "neutral" }, { t: w("b", "encuentra"), expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "y") - 0.2} text="🔎 *RICK SE ENTERA*" />
        <Card t={t} t0={w("b", "y") - 0.2} t1={D("b") + 0.2} text="🌲 *ENCUENTRA A DARYL*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("rick5", "Rick", 340, [{ t: 0, expr: "anger" }, { t: 0.2, talk: 1.2 }]),
      C("daryl7", "Daryl", 720, [{ t: 0, expr: "anger" }, { t: w("c", "daryl"), talk: 2 }, { t: w("c", "daryl"), pose: "point", dur: 1.6 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "daryl") - 0.2} text="😠 *DISCUTEN*" />
        <Card t={t} t0={w("c", "daryl") - 0.2} t1={D("c") + 0.2} text="💢 «*GLENN MURIÓ Y NEGAN VIVE*»" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("rick5", "Rick", 400, [{ t: 0, expr: "anger" }, { t: 0.3, pose: "armsUp", dur: 0.5 }, { t: w("d", "caen"), move: { y: 2400 }, dur: 0.5 }]),
      C("daryl7", "Daryl", 640, [{ t: 0, expr: "anger" }, { t: 0.6, pose: "armsUp", dur: 0.5 }, { t: w("d", "caen"), move: { y: 2400 }, dur: 0.5 }], { facing: -1 }),
    ],
    sfx: [{ t: 0.4, s: "hit", v: 0.6 }, { t: 0.9, s: "hit", v: 0.6 }, { t: w("d", "caen") + 0.3, s: "crash", v: 0.7 }],
    shake: [[w("d", "caen") + 0.3, 12, 0.6]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "y") - 0.2} text="👊 *SE PELEAN*" color={RED} />
        <Card t={t} t0={w("d", "y") - 0.2} t1={D("d") + 0.2} text="🕳️ *¡CAEN A UN POZO!*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <PozoAdentro t={t} />,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0, expr: "surprise" }]),
      C("daryl7", "Daryl", 600, [{ t: 0, expr: "surprise" }], { facing: -1 }),
      ...zs(2, 900, 780, 0.3, 2, { gap: 140 }),
    ],
    sfx: [{ t: 0.3, s: "splash", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "los") - 0.2} text="🧟 *BARRO Y MUERTOS*" color={RED} />
        <Card t={t} t0={w("e", "los") - 0.2} t1={D("e") + 0.2} text="🤝 *DEJAN DE PELEAR*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <PozoAdentro t={t} />,
    chars: [
      C("daryl7", "Daryl", 360, [{ t: 0, expr: "sadness" }, { t: 0, pose: "cower", dur: 1.6 }]),
      C("rick5", "Rick", 620, [{ t: 0, expr: "focus" }, { t: w("f", "rick"), pose: "point", dur: 1.6 }]),
    ],
    sfx: [{ t: w("f", "juntos"), s: "hit", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "rick") - 0.2} text="🦵 *DARYL SE LASTIMA*" />
        <Card t={t} t0={w("f", "rick") - 0.2} t1={D("f") + 0.2} text="🤝 *RICK LO AYUDA*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("rick5", "Rick", 340, [{ t: 0, expr: "sadness" }]),
      C("daryl7", "Daryl", 700, [{ t: 0, expr: "sadness" }, { t: w("g", "daryl"), talk: 1.6 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "daryl") - 0.2} text="😮‍💨 *SALEN DEL POZO*" />
        <Card t={t} t0={w("g", "daryl") - 0.2} t1={D("g") + 0.2} text="💔 «*YO TAMBIÉN EXTRAÑO A CARL*»" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <CeldaOscura t={t} />,
    chars: [
      C("negan", "Negan", 340, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("h", "él"), talk: 2 }], { y: 1640 }),
      C("michonne", "Michonne", 740, [{ t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "él") - 0.2} text="🔒 *MICHONNE VUELVE*" />
        <Card t={t} t0={w("h", "él") - 0.2} t1={D("h") + 0.2} text="💔 *NEGAN HABLA DE LUCILLE*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CeldaOscura t={t} />,
    chars: [
      C("negan", "Negan", 340, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: 0.2, talk: D("i") - 0.6 }], { y: 1640 }),
      C("michonne", "Michonne", 740, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => <Card t={t} t0={0.2} t1={D("i") + 0.2} text="😔 «*SIEMPRE VAS A PERDER A ALGUIEN*»" />,
  },
  j: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("michonne", "Michonne", 380, [{ t: 0, expr: "sadness" }, { t: w("j", "judith"), expr: "joy" }]),
      C("judith", "Judith", 680, [{ t: 0, expr: "joy" }, { t: w("j", "judith"), pose: "wave", dur: 1.4 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "judith") - 0.2} text="🤔 *MICHONNE, PENSATIVA*" />
        <Card t={t} t0={w("j", "judith") - 0.2} t1={D("j") + 0.2} text="👧 *JUDITH LA ESPERA*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("jadis", "Anne", 340, [{ t: 0, expr: "focus" }, { t: w("k", "lo"), pose: "point", dur: 99 }], { holding: () => <Pistola /> }),
      C("gabriel", "Gabriel", 700, [{ t: 0, expr: "surprise" }, { t: w("k", "lo"), pose: "sit", dur: 99 }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "lo") - 0.2} text="😨 *ANNE ENCUENTRA A GABRIEL*" />
        <Card t={t} t0={w("k", "lo") - 0.2} t1={D("k") + 0.2} text="🚁 *LO QUIERE ENTREGAR*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("gabriel", "Gabriel", 340, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: 0.2, talk: 1.4 }], { y: 1640 }),
      C("jadis", "Anne", 700, [{ t: 0, expr: "neutral" }, { t: w("l", "anne"), pose: "crossed", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "anne") - 0.2} text="🙏 «*NO LO HAGAS*»" />
        <Card t={t} t0={w("l", "anne") - 0.2} t1={D("l") + 0.2} text="🙉 *ANNE NO ESCUCHA*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, expr: "surprise" }, { t: w("m", "y"), pose: "point", dur: 1.6 }]),
      C("daryl7", "Daryl", 480, [{ t: 0, expr: "surprise" }]),
      ...zs(5, 1200, 800, 0.2, 4, { gap: 110 }),
    ],
    sfx: [{ t: 0.3, s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "y") - 0.2} text="🧟 *UNA MANADA GIGANTE*" color={RED} />
        <Card t={t} t0={w("m", "y") - 0.2} t1={D("m") + 0.2} text="🌉 *VAN AL PUENTE*" color={RED} />
      </>
    ),
  },
};

export const w9c4: HorrorDef = {
  id: "w9c4",
  audio: T.audio,
  scenes,
  hook: "Daryl y Rick pelearon… y cayeron a un pozo lleno de muertos.",
  hookScene: "d",
  hookAt: w("d", "caen"),
  hookSfx: "heartbeat",
  question: "¿Daryl tenía razón? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 5 👆",
  part: "T9 · CAP 4",
  dyn: true,
};

void hide;
void showAt;
void Katana;
void W;
