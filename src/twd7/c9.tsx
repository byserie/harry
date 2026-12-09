import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Rifle } from "../twd/weapons";
import { Alexandria, CasaAlex, RutaSeca } from "../twd5/sets6";
import { C, Card, RED, W, hide, showAt, zs } from "../twd3/kit";
import { Hilltop } from "../twd6/sets7";
import { Basural, Dinamita, Oceanside, Tigre, Trono } from "./sets8";
import data from "../data/w7c9.audio.json";

const T = tools(data, "w7c9");
const { w, D } = T;

const Cable = ({ t, k = 0 }: { t: number; k?: number }) => (
  <W>
    <line x1={-200} y1={1620} x2={1280} y2={1620 - k * 40} stroke="#3a3a3a" strokeWidth={8} />
    {[260, 820].map((x) => (
      <g key={x} transform={`translate(${x} 1620) scale(1.6)`}>
        <Dinamita />
      </g>
    ))}
    {Math.sin(t * 10) > 0 ? <circle cx={540} cy={1580} r={10} fill="#ff4a4a" /> : null}
  </W>
);

const Barco = () => (
  <W>
    <g transform="translate(560 1260)" stroke="#141418" strokeWidth={6}>
      <path d="M -380 0 L 380 0 L 300 160 L -300 160 Z" fill="#e8e0d0" />
      <rect x={-160} y={-140} width={280} height={140} fill="#f4f0e8" />
      <rect x={-120} y={-110} width={60} height={50} fill="#9ac0d8" />
      <rect x={20} y={-110} width={60} height={50} fill="#9ac0d8" />
    </g>
  </W>
);

const Libro = () => (
  <W>
    <g transform="translate(540 1500)" stroke="#141418" strokeWidth={5}>
      <rect x={-230} y={-150} width={460} height={260} fill="#f4ecd8" />
      <line x1={0} y1={-150} x2={0} y2={110} />
      <text x={115} y={-10} textAnchor="middle" fontSize={64} fontWeight={900} fill="#c0392b" stroke="none" fontFamily="sans-serif">
        BARCO
      </text>
    </g>
  </W>
);

const Carroneros = ({ t, n = 9, show = 1 }: { t: number; n?: number; show?: number }) => (
  <W>
    {Array.from({ length: n }).map((_, i) => {
      const x = 60 + i * 120;
      const y = 1080 - (i % 3) * 70 + Math.sin(t * 2 + i) * 4;
      return (
        <g key={i} transform={`translate(${x} ${y})`} stroke="#141418" strokeWidth={4} opacity={show}>
          <rect x={-24} y={-110} width={48} height={90} rx={10} fill={i % 2 ? "#3a3a40" : "#6a6a70"} />
          <circle cx={0} cy={-130} r={22} fill="#e8c4a4" />
          <path d="M -24 -140 q 24 -30 48 0" fill="#2a2a30" />
          <line x1={20} y1={-80} x2={70} y2={-96} strokeWidth={8} stroke="#2a2a2a" />
        </g>
      );
    })}
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0, expr: "focus" }, { t: w("a", "pide"), talk: 2.4 }]),
      C("gregory", "Gregory", 720, [{ t: 0, expr: "neutral" }, { t: w("a", "negan"), expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🤝 *RICK PIDE AYUDA*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("gregory", "Gregory", 300, [{ t: 0, expr: "surprise" }, { t: 0.2, talk: 1 }, { t: 0.2, pose: "cower", dur: 1.6 }]),
      C("maggie6", "Maggie", 700, [{ t: 0, expr: "focus" }, { t: w("b", "maggie"), expr: "joy" }], { facing: -1 }),
      C("woodbury1", "", 900, [hide(0), showAt(w("b", "maggie")), { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "maggie") - 0.2} text="🙅 *GREGORY DICE QUE NO*" />
        <Card t={t} t0={w("b", "maggie") - 0.2} t1={D("b") + 0.2} text="💪 *LA GENTE MIRA A MAGGIE*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Trono t={t} />,
    fx: ({ t }) => (t > w("c", "tigre") ? <W><Tigre x={330} t={t} /></W> : null),
    chars: [
      C("ezequiel", "Ezequiel", 820, [{ t: 0, expr: "joy" }, { t: w("c", "rey"), pose: "pointUp", dur: 1.6 }], { facing: -1 }),
      C("rick5", "Rick", 160, [{ t: 0, expr: "surprise" }]),
    ],
    sfx: [{ t: w("c", "tigre"), s: "roar", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "rick", 1) - 0.2} text="👑 *RICK CONOCE AL REY*" />
        <Card t={t} t0={w("c", "rick", 1) - 0.2} t1={D("c") + 0.2} text="🐯 *¡Y A SHIVA!*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Trono t={t} />,
    chars: [
      C("rick5", "Rick", 340, [{ t: 0, expr: "focus" }, { t: 0.2, talk: D("d") - 1 }, { t: w("d", "glenn"), expr: "sadness" }]),
      C("ezequiel", "Ezequiel", 740, [{ t: 0, expr: "neutral" }, { t: w("d", "escucha"), pose: "think", dur: 99 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "cuenta") - 0.2} text="🙏 «*UNITE A NOSOTROS*»" />
        <Card t={t} t0={w("d", "cuenta") - 0.2} t1={D("d") + 0.2} text="💔 *LE CUENTA DE GLENN Y ABRAHAM*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Trono t={t} />,
    chars: [
      C("ezequiel", "Ezequiel", 620, [{ t: 0, expr: "sadness" }, { t: 0.2, talk: 1.6 }]),
      C("daryl7", "Daryl", 260, [hide(0), showAt(w("e", "daryl")), { t: 0, expr: "neutral" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "daryl") - 0.2} text="🙅 *EZEQUIEL DICE QUE NO*" />
        <Card t={t} t0={w("e", "daryl") - 0.2} t1={D("e") + 0.2} text="🏹 *DARYL SE QUEDA ESCONDIDO*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <RutaSeca t={t} />,
    under: ({ t }) => (t > w("f", "trampa") ? <Cable t={t} /> : null),
    chars: [C("rick5", "Rick", 300, [{ t: 0, expr: "focus" }, { t: w("f", "trampa"), expr: "surprise" }])],
    sfx: [{ t: w("f", "dinamita"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "dinamita") - 0.2} text="⚠️ *UNA TRAMPA EN LA RUTA*" color={RED} />
        <Card t={t} t0={w("f", "dinamita") - 0.2} t1={D("f") + 0.2} text="🧨 *¡UN CABLE CON DINAMITA!*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <RutaSeca t={t} />,
    under: ({ t }) => <Cable t={t} k={t > w("g", "detener") ? 1 : 0} />,
    chars: [
      ...zs(4, 1100, 620, w("g", "horda"), 2, { gap: 140 }).map((z) => ({ ...z })),
      C("rick5", "Rick", 200, [{ t: 0, expr: "focus" }, { t: w("g", "funciona"), expr: "joy" }]),
      C("michonne", "Michonne", 360, [{ t: 0, expr: "focus" }, { t: w("g", "funciona"), expr: "joy" }]),
    ],
    sfx: [{ t: w("g", "detener"), s: "zap", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "horda") - 0.2} text="🚗 *DOS AUTOS Y UN CABLE*" />
        <Card t={t} t0={w("g", "horda") - 0.2} t1={D("g") + 0.2} text="✅ *¡FRENAN A LA HORDA!*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("rick5", "Rick", 360, [{ t: 0, expr: "neutral" }, { t: w("h", "gabriel"), expr: "surprise" }]),
      C("rosita", "Rosita", 640, [{ t: 0, expr: "surprise" }, { t: w("h", "nadie"), pose: "shrug", dur: 1.4 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "fue") - 0.2} text="⛪ *GABRIEL NO ESTÁ*" color={RED} />
        <Card t={t} t0={w("h", "fue") - 0.2} t1={D("h") + 0.2} text="🥫 *SE LLEVÓ TODA LA COMIDA*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CasaAlex t={t} />,
    fx: ({ t }) => (t > w("i", "palabra") ? <Libro /> : null),
    chars: [C("rick5", "Rick", 220, [{ t: 0, expr: "focus" }, { t: w("i", "barco"), expr: "surprise" }, { t: w("i", "barco"), pose: "point", dur: 1.4 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "barco") - 0.2} text="🔎 *UNA PISTA DE GABRIEL*" />
        <Card t={t} t0={w("i", "barco") - 0.2} t1={D("i") + 0.2} text="⛵ *«BARCO»*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Oceanside t={t} />,
    under: () => <Barco />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, expr: "focus" }, { t: w("j", "nadie"), expr: "surprise" }]),
      C("michonne", "Michonne", 780, [{ t: 0, expr: "focus" }, { t: w("j", "lleno"), pose: "point", dur: 1 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "lleno") - 0.2} text="⛵ *UN BARCO EN LA PLAYA*" />
        <Card t={t} t0={w("j", "nadie") - 0.2} t1={D("j") + 0.2} text="❓ *PERO NO HAY NADIE*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Basural t={t} />,
    fx: ({ t }) => (t > w("k", "rodeados") ? <Carroneros t={t} n={6} /> : null),
    chars: [C("rick5", "Rick", 540, [{ t: 0, expr: "neutral" }, { t: w("k", "rodeados"), expr: "surprise" }, { t: w("k", "rodeados"), pose: "armsUp", dur: 99 }], { y: 1700 })],
    sfx: [{ t: w("k", "rodeados"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "rodeados") - 0.2} text="👀 *RICK VE ALGO*" />
        <Card t={t} t0={w("k", "rodeados") - 0.2} t1={D("k") + 0.2} text="😨 *¡RODEADOS!*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Basural t={t} />,
    fx: ({ t }) => <Carroneros t={t} n={9} />,
    chars: [
      C("rick5", "Rick", 400, [{ t: 0, pose: "armsUp", dur: 99 }, { t: 0, expr: "surprise" }], { y: 1700 }),
      C("michonne", "", 660, [{ t: 0, pose: "armsUp", dur: 99 }, { t: 0, expr: "focus" }], { y: 1700, facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "apuntan") - 0.2} text="👥 *SON DECENAS*" color={RED} />
        <Card t={t} t0={w("l", "apuntan") - 0.2} t1={D("l") + 0.2} text="🗑️ *DESDE UNA MONTAÑA DE BASURA*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Basural t={t} />,
    fx: ({ t }) => <Carroneros t={t} n={9} />,
    chars: [C("rick5", "Rick", 540, [{ t: 0, pose: "armsUp", dur: 1.4 }, { t: 0, expr: "neutral" }, { t: w("m", "sonríe"), expr: "joy" }], { y: 1700, holding: () => <Rifle /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "porque") - 0.2} text="😏 *RICK SONRÍE*" />
        <Card t={t} t0={w("m", "porque") - 0.2} t1={D("m") + 0.2} text="⚔️ *MÁS GENTE CONTRA NEGAN*" />
      </>
    ),
  },
};

export const w7c9: HorrorDef = {
  id: "w7c9",
  audio: T.audio,
  scenes,
  hook: "Rick quería unir a todos contra Negan… y encontró algo raro.",
  hookScene: "k",
  hookAt: w("k", "rodeados"),
  hookSfx: "boom",
  question: "¿Rick va a ganar la guerra? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 10 👆",
  part: "T7 · CAP 9",
  dyn: true,
};
