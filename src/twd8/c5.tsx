import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Pistola } from "../twd/weapons";
import { RutaSeca } from "../twd5/sets6";
import { C, Card, RED, W, hide, showAt, zs } from "../twd3/kit";
import { Bate, CasaRodante } from "../twd6/sets7";
import { Santuario, SantuarioHall } from "../twd7/sets8";
import { RodanteAdentro } from "./sets9";
import data from "../data/w8c5.audio.json";

const T = tools(data, "w8c5");
const { w, D } = T;

const Explosion = ({ t, t0 }: { t: number; t0: number }) => {
  const k = t - t0;
  if (k < 0) return null;
  const r = Math.min(500, k * 900);
  return (
    <W>
      <circle cx={700} cy={1500} r={r} fill="#f4a030" opacity={Math.max(0, 0.9 - k * 0.5)} />
      <circle cx={700} cy={1500} r={r * 0.6} fill="#f8e070" opacity={Math.max(0, 0.9 - k * 0.6)} />
    </W>
  );
};

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <RodanteAdentro t={t} />,
    chars: [
      C("gabriel", "Gabriel", 300, [{ t: 0, expr: "surprise" }], { holding: () => <Pistola /> }),
      C("negan", "Negan", 780, [{ t: 0, expr: "joy" }], { facing: -1, holding: () => <Bate /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🔒 *GABRIEL Y NEGAN, ENCERRADOS*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <RodanteAdentro t={t} />,
    chars: [
      C("gabriel", "Gabriel", 300, [{ t: 0, expr: "surprise" }, { t: w("b", "pistola"), pose: "point", dur: 99 }], { holding: () => <Pistola /> }),
      C("negan", "Negan", 780, [{ t: 0, expr: "joy" }, { t: w("b", "lucille"), pose: "hold", dur: 99 }], { facing: -1, holding: () => <Bate /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "negan") - 0.2} text="🧟 *AFUERA, CIENTOS DE MUERTOS*" color={RED} />
        <Card t={t} t0={w("b", "negan") - 0.2} t1={D("b") + 0.2} text="⚾🔫 *SE MIRAN*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <RodanteAdentro t={t} />,
    chars: [
      C("gabriel", "Gabriel", 300, [{ t: 0, expr: "neutral" }], { holding: () => <Pistola /> }),
      C("negan", "Negan", 780, [{ t: 0, expr: "joy" }, { t: w("c", "dice"), talk: 2 }, { t: w("c", "empieza"), pose: "sit", dur: 99 }, { t: w("c", "empieza"), move: { y: 1640 }, dur: 0.4 }], { facing: -1, holding: () => <Bate /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "negan", 1) - 0.2} text="⛪ «*CONFESÉMONOS*»" />
        <Card t={t} t0={w("c", "negan", 1) - 0.2} t1={D("c") + 0.2} text="🗣️ *NEGAN HABLA DE SU VIDA*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <RodanteAdentro t={t} />,
    chars: [
      C("negan", "Negan", 600, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: 0.2, talk: D("d") - 0.6 }], { facing: -1, y: 1640, holding: () => <Bate /> }),
      C("gabriel", "Gabriel", 260, [{ t: 0, expr: "surprise" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "él") - 0.2} text="💔 *SU ESPOSA LUCILLE SE ENFERMÓ*" />
        <Card t={t} t0={w("d", "él") - 0.2} t1={D("d") + 0.2} text="😔 *NO FUE UN BUEN ESPOSO*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <RodanteAdentro t={t} />,
    chars: [
      C("gabriel", "Gabriel", 360, [{ t: 0, expr: "sadness" }, { t: 0.2, talk: D("e") - 0.6 }, { t: 0, pose: "sad", dur: 99 }]),
      C("negan", "Negan", 760, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "neutral" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "dejó") - 0.2} text="⛪ *EL PEOR PECADO DE GABRIEL*" />
        <Card t={t} t0={w("e", "dejó") - 0.2} t1={D("e") + 0.2} text="🚪 *DEJÓ AFUERA A SU GENTE*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <RodanteAdentro t={t} />,
    chars: [
      C("gabriel", "Gabriel", 360, [{ t: 0, expr: "sadness" }]),
      C("negan", "Negan", 760, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "joy" }, { t: w("f", "dice"), talk: 2 }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "dice") - 0.2} text="👂 *NEGAN LO ESCUCHA*" />
        <Card t={t} t0={w("f", "dice") - 0.2} t1={D("f") + 0.2} text="😏 «*NOS PARECEMOS*»" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <CasaRodante t={t} crowd={1} />,
    chars: [
      ...zs(4, 1000, 800, 0, 4, { gap: 140 }),
      C("negan", "Negan", 300, [{ t: 0, expr: "focus" }, { t: w("g", "salen"), walk: 620, dur: 2.4 }], { holding: () => <Bate /> }),
      C("gabriel", "Gabriel", 160, [{ t: 0, expr: "surprise" }, { t: w("g", "salen"), walk: 480, dur: 2.4 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "salen") - 0.2} text="🩸 *SE CUBREN CON SANGRE DE MUERTOS*" />
        <Card t={t} t0={w("g", "salen") - 0.2} t1={D("g") + 0.2} text="🚶 *CAMINAN ENTRE LA HORDA*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [
      C("negan", "Negan", 700, [{ t: 0, expr: "joy" }, { t: w("h", "dice"), talk: 2.4 }], { facing: -1, holding: () => <Bate /> }),
      C("gabriel", "Gabriel", 320, [{ t: 0, expr: "surprise" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "pero") - 0.2} text="⛓️ «*SOS MI PRISIONERO*»" color={RED} />
        <Card t={t} t0={w("h", "pero") - 0.2} t1={D("h") + 0.2} text="🤝 «*NO TE VOY A LASTIMAR*»" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <SantuarioHall t={t} />,
    chars: [C("salv1", "", 540, [{ t: 0, expr: "anger" }, { t: 0.3, talk: 1.4 }, { t: 0.3, pose: "armsUp", dur: 1.4 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "comida") - 0.2} text="😰 *LA GENTE ESTÁ DESESPERADA*" />
        <Card t={t} t0={w("i", "comida") - 0.2} t1={D("i") + 0.2} text="🥫 *NO HAY COMIDA*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <SantuarioHall t={t} />,
    chars: [
      C("simon", "Simon", 400, [{ t: 0, expr: "anger" }, { t: 0.2, pose: "point", dur: w("j", "frena") - 0.2 }, { t: w("j", "frena"), expr: "surprise" }], { holding: () => <Pistola /> }),
      C("negan", "Negan", 900, [hide(0), showAt(w("j", "negan")), { t: w("j", "negan"), walk: 660, dur: 0.6 }, { t: 0, expr: "anger" }], { facing: -1, holding: () => <Bate /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "negan") - 0.2} text="😈 *SIMON QUIERE MATARLOS*" color={RED} />
        <Card t={t} t0={w("j", "negan") - 0.2} t1={D("j") + 0.2} text="✋ *NEGAN LO FRENA*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <SantuarioHall t={t} kneel={t > w("k", "arrodillan")} />,
    chars: [C("negan", "Negan", 540, [{ t: 0, expr: "joy" }, { t: 0.2, talk: 2.4 }, { t: w("k", "arrodillan"), pose: "pointUp", dur: 99 }], { holding: () => <Bate />, y: 1240 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "arrodillan") - 0.2} text="🗣️ «*YO LOS VOY A SACAR*»" />
        <Card t={t} t0={w("k", "arrodillan") - 0.2} t1={D("k") + 0.2} text="🧎 *TODOS SE ARRODILLAN*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [
      C("daryl7", "Daryl", 360, [{ t: 0, expr: "anger" }, { t: 0.2, talk: 1.4 }]),
      C("rick5", "Rick", 700, [{ t: 0, expr: "anger" }, { t: w("l", "dice"), talk: 1.4 }, { t: w("l", "dice"), pose: "point", dur: 1.4 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "rick", 1) - 0.2} text="💣 *DARYL QUIERE HACERLO VOLAR*" color={RED} />
        <Card t={t} t0={w("l", "rick", 1) - 0.2} t1={D("l") + 0.2} text="✋ «*ADENTRO HAY OBREROS*»" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <RutaSeca t={t} />,
    fx: ({ t }) => <Explosion t={t} t0={w("m", "explota")} />,
    chars: [
      C("daryl7", "Daryl", 440, [{ t: 0, expr: "anger" }, { t: 0.3, pose: "armsUp", dur: 0.5 }, { t: 1.2, pose: "armsUp", dur: 0.5 }, { t: w("m", "explota"), expr: "surprise" }]),
      C("rick5", "Rick", 620, [{ t: 0, expr: "anger" }, { t: 0.8, pose: "armsUp", dur: 0.5 }, { t: w("m", "explota"), expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.4, s: "hit", v: 0.5 }, { t: 1.3, s: "hit", v: 0.5 }, { t: w("m", "fuego"), s: "fire", v: 0.6 }, { t: w("m", "explota"), s: "boom", v: 0.9 }],
    shake: [[w("m", "explota"), 16, 1]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "explota") - 0.2} text="👊 *SE PELEAN A LAS PIÑAS*" color={RED} />
        <Card t={t} t0={w("m", "explota") - 0.2} t1={D("m") + 0.2} text="💥 *¡EL CAMIÓN EXPLOTA!*" color={RED} />
      </>
    ),
  },
};

export const w8c5: HorrorDef = {
  id: "w8c5",
  audio: T.audio,
  scenes,
  hook: "Gabriel quedó encerrado con Negan… y le confesó todo.",
  hookScene: "c",
  hookAt: w("c", "confesémonos"),
  hookSfx: "heartbeat",
  question: "¿Negan es un monstruo o no? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 6 👆",
  part: "T8 · CAP 5",
  dyn: true,
};
