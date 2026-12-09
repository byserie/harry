import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Rifle } from "../twd/weapons";
import { Alexandria, CampoAutos } from "../twd5/sets6";
import { C, Card, RED, W, hide, showAt, zs } from "../twd3/kit";
import { Katana } from "../twd3/sets4";
import { Hilltop } from "../twd6/sets7";
import { Basural, Feria } from "./sets8";
import data from "../data/w7c12.audio.json";

const T = tools(data, "w7c12");
const { w, D } = T;

const Armas = ({ n = 5 }: { n?: number }) => (
  <W>
    <g transform="translate(540 1720)" stroke="#141418" strokeWidth={4}>
      {Array.from({ length: n }).map((_, i) => (
        <g key={i} transform={`translate(${-200 + i * 100} ${-(i % 2) * 20}) rotate(-20)`}>
          <rect x={-10} y={-120} width={20} height={130} fill="#3a3a40" />
          <rect x={-16} y={0} width={32} height={30} fill="#7a5a3a" />
        </g>
      ))}
    </g>
  </W>
);

const Ciervo = ({ x }: { x: number }) => (
  <W>
    <g transform={`translate(${x} 1640)`} stroke="#141418" strokeWidth={4}>
      <ellipse cx={0} cy={-80} rx={80} ry={40} fill="#b8804a" />
      {[-50, -20, 30, 60].map((k) => <rect key={k} x={k - 6} y={-50} width={12} height={60} fill="#b8804a" />)}
      <circle cx={84} cy={-120} r={26} fill="#b8804a" />
      <circle cx={92} cy={-124} r={4} fill="#141418" />
      <path d="M 76 -142 l -10 -40 m 10 20 l -20 -10 M 92 -142 l 14 -40 m -6 20 l 18 -10" fill="none" />
    </g>
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <CampoAutos t={t} />,
    chars: [
      C("rick5", "Rick", 380, [{ t: 0, expr: "focus" }, { t: 0.3, walk: 560, dur: 2.4 }]),
      C("michonne", "Michonne", 200, [{ t: 0, expr: "focus" }, { t: 0.4, walk: 780, dur: 2.4 }], { holding: () => <Katana /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🔫 *RICK Y MICHONNE, SOLOS*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Feria t={t} />,
    under: ({ t }) => (t > w("b", "armas") ? <Armas /> : null),
    chars: [
      C("rick5", "Rick", 200, [{ t: 0, expr: "surprise" }, { t: w("b", "armas"), expr: "joy" }]),
      C("michonne", "Michonne", 360, [{ t: 0, expr: "surprise" }, { t: w("b", "armas"), expr: "joy" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "armas") - 0.2} text="🎡 *UNA FERIA ABANDONADA*" />
        <Card t={t} t0={w("b", "armas") - 0.2} t1={D("b") + 0.2} text="🔫 *¡ARMAS, MUCHAS ARMAS!*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Feria t={t} />,
    chars: [
      ...zs(5, 1100, 640, 0.2, 3, { gap: 120 }),
      C("rick5", "Rick", 160, [{ t: 0, expr: "focus" }, { t: w("c", "plan"), talk: 1.2 }, { t: w("c", "plan"), pose: "point", dur: 1 }]),
      C("michonne", "Michonne", 320, [{ t: 0, expr: "focus" }, { t: w("c", "plan"), pose: "think", dur: 1.6 }], { holding: () => <Katana /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "rick") - 0.2} text="🧟 *UN PARQUE LLENO DE MUERTOS*" color={RED} />
        <Card t={t} t0={w("c", "rick") - 0.2} t1={D("c") + 0.2} text="🗺️ *ARMAN UN PLAN*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CampoAutos t={t} />,
    chars: [
      C("rick5", "Rick", 400, [{ t: 0, expr: "joy" }, { t: w("d", "ríen"), talk: 1.4 }, { t: w("d", "duermen"), expr: "sleep" }, { t: w("d", "vacaciones"), expr: "joy" }]),
      C("michonne", "Michonne", 660, [{ t: 0, expr: "joy" }, { t: w("d", "duermen"), expr: "sleep" }, { t: w("d", "vacaciones"), expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: w("d", "duermen"), s: "crickets", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "vacaciones") - 0.4} text="😄 *COMEN, SE RÍEN*" />
        <Card t={t} t0={w("d", "vacaciones") - 0.4} t1={D("d") + 0.2} text="🏖️ *COMO UNAS VACACIONES*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Bosque t={t} />,
    under: ({ t }) => <Ciervo x={t < w("e", "escapa") ? 760 : 760 + (t - w("e", "escapa")) * 900} />,
    chars: [C("rick5", "Rick", 300, [{ t: 0, expr: "focus" }, { t: w("e", "quiere"), pose: "point", dur: 1.6 }, { t: w("e", "escapa"), expr: "surprise" }], { holding: () => <Rifle /> })],
    sfx: [{ t: w("e", "escapa"), s: "whoosh", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "escapa") - 0.2} text="🦌 *UN CIERVO*" />
        <Card t={t} t0={w("e", "escapa") - 0.2} t1={D("e") + 0.2} text="💨 *¡SE ESCAPA!*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Feria t={t} broken={t > w("f", "rompe")} />,
    chars: [
      C("rick5", "Rick", 560, [{ t: 0, expr: "focus" }, { t: 0.3, move: { y: 900 }, dur: 1.4 }, { t: w("f", "rompe"), expr: "surprise" }, { t: w("f", "cae"), move: { y: 1650 }, dur: 0.6 }, { t: w("f", "cae"), pose: "armsUp", dur: 99 }]),
      ...zs(4, 300, 800, 0.2, 2, { gap: 140 }),
    ],
    sfx: [{ t: w("f", "rompe"), s: "creak", v: 0.8 }, { t: w("f", "cae") + 0.5, s: "crash", v: 0.7 }],
    shake: [[w("f", "rompe"), 8, 0.8]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "rompe") - 0.2} text="🎡 *SE SUBE A LA RUEDA*" />
        <Card t={t} t0={w("f", "rompe") - 0.2} t1={D("f") + 0.2} text="😱 *¡SE ROMPE Y CAE!*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Feria t={t} broken />,
    chars: [C("michonne", "Michonne", 540, [{ t: 0, expr: "surprise" }, { t: w("g", "llora"), expr: "sadness" }, { t: w("g", "llora"), pose: "sad", dur: 99 }], { holding: () => <Katana /> })],
    sfx: [{ t: w("g", "llora"), s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "llora") - 0.2} text="😨 *MICHONNE LO VE CAER*" color={RED} />
        <Card t={t} t0={w("g", "llora") - 0.2} t1={D("g") + 0.2} text="💔 *PIENSA QUE MURIÓ*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Feria t={t} broken />,
    chars: [
      ...zs(3, 300, 300, 0, 0.1, { gap: 200 }).map((z) => z),
      C("rick5", "Rick", 540, [{ t: 0, expr: "surprise" }, { t: w("h", "levanta"), expr: "focus" }, { t: w("h", "peleando"), pose: "armsUp", dur: 0.6 }], { y: 1500 }),
    ],
    sfx: [{ t: w("h", "rick"), s: "fanfare", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "levanta") - 0.2} text="😮 *¡RICK ESTÁ VIVO!*" />
        <Card t={t} t0={w("h", "levanta") - 0.2} t1={D("h") + 0.2} text="💪 *Y SIGUE PELEANDO*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Alexandria t={t} />,
    under: () => <Armas n={5} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, expr: "joy" }]),
      C("michonne", "Michonne", 780, [{ t: 0, expr: "joy" }], { facing: -1, holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "vuelven") - 0.2} text="🔫 *JUNTAN LAS ARMAS*" />
        <Card t={t} t0={w("i", "vuelven") - 0.2} t1={D("i") + 0.2} text="😄 *VUELVEN FELICES*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [
      C("rosita", "Rosita", 360, [{ t: 0, expr: "anger" }, { t: w("j", "pide"), talk: 1.6 }]),
      C("sasha", "Sasha", 720, [hide(0), showAt(w("j", "sasha") - 0.4), { t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "pide") - 0.2} text="😤 *ROSITA QUIERE MATAR A NEGAN*" color={RED} />
        <Card t={t} t0={w("j", "pide") - 0.2} t1={D("j") + 0.2} text="🤝 *LE PIDE AYUDA A SASHA*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("sasha", "Sasha", 300, [{ t: 0, expr: "focus" }, { t: 0.2, walk: 460, dur: 1.4 }], { holding: () => <Rifle /> }),
      C("rosita", "Rosita", 140, [{ t: 0, expr: "focus" }, { t: 0.3, walk: 640, dur: 1.4 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "dos") - 0.2} text="✅ *SASHA ACEPTA*" />
        <Card t={t} t0={w("k", "dos") - 0.2} t1={D("k") + 0.2} text="🎯 *UN RIFLE Y UN PLAN*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Basural t={t} />,
    under: () => <Armas n={5} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, expr: "joy" }, { t: w("l", "suficientes"), expr: "surprise" }]),
      C("jadis", "Jadis", 780, [{ t: 0, expr: "neutral" }, { t: w("l", "dice"), talk: 1.6 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "suficientes") - 0.3} text="🧊 «*NO SON SUFICIENTES*»" color={RED} />
        <Card t={t} t0={w("l", "suficientes") - 0.3} t1={D("l") + 0.2} text="🔫 *QUIERE MÁS*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [
      C("rosita", "Rosita", 380, [{ t: 0, expr: "anger" }, { t: 0.2, talk: 1.6 }, { t: w("m", "rosita", 1), walk: 1150, dur: 2 }]),
      C("sasha", "Sasha", 200, [{ t: 0, expr: "focus" }, { t: w("m", "rosita", 1), walk: 1150, dur: 2.2 }], { holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("m", "solas"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "rosita", 1) - 0.2} text="⏳ «*NO PODEMOS ESPERAR MÁS*»" />
        <Card t={t} t0={w("m", "rosita", 1) - 0.2} t1={D("m") + 0.2} text="😱 *VAN A MATAR A NEGAN, SOLAS*" color={RED} />
      </>
    ),
  },
};

export const w7c12: HorrorDef = {
  id: "w7c12",
  audio: T.audio,
  scenes,
  hook: "Rick y Michonne salieron a buscar armas… y se divirtieron.",
  hookScene: "f",
  hookAt: w("f", "rompe"),
  hookSfx: "crash",
  question: "¿Rick y Michonne son los mejores juntos? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 13 👆",
  part: "T7 · CAP 12",
  dyn: true,
};
