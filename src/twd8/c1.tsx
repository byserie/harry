import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Pistola, Rifle } from "../twd/weapons";
import { Alexandria, RutaSeca } from "../twd5/sets6";
import { C, Card, RED, W, hide, showAt, zs } from "../twd3/kit";
import { Bate, CasaRodante } from "../twd6/sets7";
import { Santuario } from "../twd7/sets8";
import { RodanteAdentro } from "./sets9";
import data from "../data/w8c1.audio.json";

const T = tools(data, "w8c1");
const { w, D } = T;

/** Auto blindado con chapas. */
const Blindado = ({ x }: { x: number }) => (
  <W>
    <g transform={`translate(${x} 1720)`} stroke="#141418" strokeWidth={6}>
      <rect x={-260} y={-240} width={520} height={170} rx={20} fill="#6a6a60" />
      <rect x={-160} y={-320} width={300} height={100} fill="#5a5a50" />
      {[-200, -100, 0, 100, 200].map((k) => <rect key={k} x={k - 30} y={-220} width={60} height={120} fill="#7a7a70" strokeWidth={3} />)}
      <circle cx={-170} cy={-60} r={56} fill="#2a2a2a" />
      <circle cx={170} cy={-60} r={56} fill="#2a2a2a" />
    </g>
  </W>
);

const Vidrios = ({ t, t0 }: { t: number; t0: number }) =>
  t < t0 ? null : (
    <W>
      {Array.from({ length: 14 }).map((_, i) => {
        const k = t - t0;
        return <polygon key={i} points="0,0 20,-30 36,4" fill="#c8e0f0" opacity={Math.max(0, 1 - k / 2)} transform={`translate(${100 + i * 70} ${600 + k * 500 + (i % 3) * 40}) rotate(${k * 200 + i * 30})`} />;
      })}
    </W>
  );

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("maggie6", "Maggie", 200, [{ t: 0, expr: "focus" }]),
      C("rick5", "Rick", 540, [{ t: 0, expr: "focus" }, { t: w("a", "rick", 1), talk: 2.4 }, { t: w("a", "futuro"), pose: "pointUp", dur: 1.6 }], { holding: () => <Pistola /> }),
      C("ezequiel", "Ezequiel", 880, [{ t: 0, expr: "focus" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🔥 «*PELEAMOS POR EL FUTURO*»" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <RutaSeca t={t} />,
    under: ({ t }) => <Blindado x={200 + t * 120} />,
    chars: [],
    sfx: [{ t: 0.2, s: "engine", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "cientos") - 0.2} text="🚙 *AUTOS BLINDADOS*" />
        <Card t={t} t0={w("b", "cientos") - 0.2} t1={D("b") + 0.2} text="⚔️ *TODOS JUNTOS, CON MIEDO*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, expr: "focus" }, { t: w("c", "oportunidad"), talk: 1.4 }, { t: w("c", "oportunidad"), pose: "point", dur: 1.4 }], { holding: () => <Pistola /> }),
      C("negan", "Negan", 720, [hide(0), showAt(w("c", "negan", 1)), { t: 0, expr: "joy" }, { t: w("c", "ríe"), talk: 1 }], { facing: -1, holding: () => <Bate />, y: 1240 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "negan", 1) - 0.2} text="🏳️ «*RINDETE*»" />
        <Card t={t} t0={w("c", "negan", 1) - 0.2} t1={D("c") + 0.2} text="😈 *NEGAN SE RÍE*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Santuario t={t} />,
    fx: ({ t }) => <Vidrios t={t} t0={w("d", "disparan")} />,
    chars: [
      C("rick5", "Rick", 260, [{ t: 0, expr: "anger" }, { t: w("d", "disparan"), pose: "point", dur: 99 }], { holding: () => <Rifle /> }),
      C("daryl7", "Daryl", 440, [{ t: 0, expr: "focus" }, { t: w("d", "disparan"), pose: "point", dur: 99 }], { holding: () => <Rifle /> }),
      C("negan", "Negan", 760, [{ t: 0, expr: "joy" }, { t: w("d", "disparan"), expr: "surprise" }, { t: w("d", "tira"), pose: "cower", dur: 99 }], { facing: -1, holding: () => <Bate />, y: 1240 }),
    ],
    sfx: [{ t: w("d", "disparan"), s: "shot", v: 0.7 }, { t: w("d", "disparan") + 0.3, s: "shot", v: 0.6 }, { t: w("d", "vidrios"), s: "crash", v: 0.7 }],
    shake: [[w("d", "disparan"), 8, 1.2]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "disparan") - 0.2} text="🔟 *RICK CUENTA HASTA DIEZ*" />
        <Card t={t} t0={w("d", "disparan") - 0.2} t1={D("d") + 0.2} text="💥 *¡DISPARAN A LAS VENTANAS!*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [...zs(6, -200, 700, 0.3, 4, { gap: 120 })],
    sfx: [{ t: w("e", "alarmas"), s: "siren", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "guiados") - 0.2} text="🧟 *DARYL TRAE UNA HORDA*" color={RED} />
        <Card t={t} t0={w("e", "guiados") - 0.2} t1={D("e") + 0.2} text="🚨 *CON ALARMAS DE AUTOS*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [...zs(7, 1100, 300, 0.2, 3, { gap: 110 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "salvadores") - 0.2} text="🧟 *RODEAN EL SANTUARIO*" color={RED} />
        <Card t={t} t0={w("f", "salvadores") - 0.2} t1={D("f") + 0.2} text="🔒 *LOS SALVADORES, ENCERRADOS*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [C("gregory", "Gregory", 900, [{ t: w("g", "escapa"), walk: 200, run: true, dur: 2 }, { t: 0, expr: "surprise" }, { t: w("g", "gritando"), talk: 1.4 }, { t: w("g", "gritando"), pose: "armsUp", dur: 1.4 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "escapa") - 0.2} text="🐔 *GREGORY ESTABA AHÍ*" />
        <Card t={t} t0={w("g", "escapa") - 0.2} t1={D("g") + 0.2} text="😱 «*¡SÁLVENME!*»" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Santuario t={t} />,
    chars: [
      C("gabriel", "Gabriel", 200, [{ t: 0, expr: "focus" }, { t: w("h", "vuelve"), walk: 560, run: true, dur: 1 }, { t: w("h", "solo"), expr: "surprise" }]),
      C("gregory", "Gregory", 800, [{ t: 0, expr: "surprise" }, { t: w("h", "sube"), walk: 1150, run: true, dur: 1 }], { facing: 1 }),
    ],
    sfx: [{ t: w("h", "sube"), s: "engine", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "gregory") - 0.2} text="⛪ *GABRIEL VUELVE POR ÉL*" />
        <Card t={t} t0={w("h", "gregory") - 0.2} t1={D("h") + 0.2} text="🚗 *GREGORY SE VA SOLO*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CasaRodante t={t} crowd={1} />,
    chars: [
      ...zs(3, 1100, 760, 0.2, 3, { gap: 130 }),
      C("gabriel", "Gabriel", 120, [{ t: 0, expr: "surprise" }, { t: 0.2, walk: 420, run: true, dur: 1 }, hide(w("i", "cierra"))]),
    ],
    sfx: [{ t: w("i", "cierra"), s: "clank", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "cierra") - 0.2} text="🏃 *SE ESCONDE EN LA CASA RODANTE*" />
        <Card t={t} t0={w("i", "cierra") - 0.2} t1={D("i") + 0.2} text="🚪 *CIERRA LA PUERTA*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <RodanteAdentro t={t} />,
    chars: [
      C("gabriel", "Gabriel", 300, [{ t: 0, expr: "neutral" }, { t: w("j", "negan"), expr: "surprise" }]),
      C("negan", "Negan", 780, [hide(0), showAt(w("j", "negan")), { t: 0, expr: "joy" }], { facing: -1, holding: () => <Bate /> }),
    ],
    sfx: [{ t: w("j", "negan"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "negan") - 0.2} text="🌑 *HAY ALGUIEN MÁS*" color={RED} />
        <Card t={t} t0={w("j", "negan") - 0.2} t1={D("j") + 0.2} text="😱 *¡ES NEGAN!*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [
      C("carl6", "Carl", 300, [{ t: 0, expr: "focus" }, { t: w("k", "encuentra"), expr: "surprise" }]),
      C("siddiq", "Siddiq", 800, [hide(0), showAt(w("k", "chico")), { t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "siddiq") - 0.2} text="⛽ *CARL BUSCA NAFTA*" />
        <Card t={t} t0={w("k", "siddiq") - 0.2} t1={D("k") + 0.2} text="🧔 *UN CHICO: SIDDIQ*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("carl6", "Carl", 300, [{ t: 0, expr: "joy" }, { t: 0.3, pose: "point", dur: 1 }]),
      C("siddiq", "Siddiq", 800, [{ t: 0, expr: "neutral" }, { t: w("l", "sonríe"), expr: "joy" }, { t: w("l", "sonríe"), pose: "wave", dur: 1.4 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "siddiq") - 0.2} text="🥫 *LE DEJA COMIDA Y AGUA*" />
        <Card t={t} t0={w("l", "siddiq") - 0.2} t1={D("l") + 0.2} text="😊 *SIDDIQ SONRÍE*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <RodanteAdentro t={t} />,
    chars: [
      C("gabriel", "Gabriel", 300, [{ t: 0, expr: "surprise" }], { holding: () => <Pistola /> }),
      C("negan", "Negan", 760, [{ t: 0, expr: "joy" }, { t: 0.3, talk: 1.6 }], { facing: -1, holding: () => <Bate /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "guerra") - 0.3} text="⛪ «*CUÉNTAME TUS PECADOS*»" color={RED} />
        <Card t={t} t0={w("m", "guerra") - 0.3} t1={D("m") + 0.2} text="⚔️ *LA GUERRA RECIÉN EMPIEZA*" color={RED} />
      </>
    ),
  },
};

export const w8c1: HorrorDef = {
  id: "w8c1",
  audio: T.audio,
  scenes,
  hook: "Rick atacó el Santuario… y Gabriel volvió por alguien.",
  hookScene: "d",
  hookAt: w("d", "disparan"),
  hookSfx: "boom",
  question: "¿Gabriel hizo bien en volver? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 2 👆",
  part: "T8 · CAP 1",
  dyn: true,
};
