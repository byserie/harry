import React from "react";
import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Campamento } from "../twd/sets";
import { Horda } from "../twd/sets2";
import { Auto, CasaRodante, Pantano, Ruta } from "../twd/sets3";
import { Rifle } from "../twd/weapons";
import { C, Card, RED, W, zs } from "../twd3/kit";
import { Botella, Negro, PrisionLejos } from "../twd3/sets4";
import { Fogata } from "../twd3/c1";
import data from "../data/w4c7.audio.json";

const T = tools(data, "w4c7");
const { w, D } = T;

const Pozo: React.FC<{ t: number }> = ({ t }) => (
  <W>
    <g transform="translate(700 1660)">
      <ellipse cx={0} cy={0} rx={260} ry={60} fill="#1a140e" stroke="#141418" strokeWidth={6} />
      {[-150, -60, 40, 130].map((x, i) => (
        <g key={i} transform={`translate(${x} ${-10 + Math.sin(t * 3 + i) * 6})`}>
          <circle r={22} fill="#8a9a7a" stroke="#141418" strokeWidth={4} />
          <line x1={-30} y1={-10} x2={-48} y2={-40 - Math.sin(t * 4 + i) * 10} stroke="#8a9a7a" strokeWidth={10} strokeLinecap="round" />
        </g>
      ))}
    </g>
  </W>
);

const Campo: React.FC<{ t: number; night?: boolean }> = ({ t, night }) => (
  <>
    <Campamento t={t} night={night} />
    <W>
      <CasaRodante x={160} y={1500} t={t} s={0.9} />
      <g transform="translate(900 1560)"><Fogata t={t} x={0} y={0} /></g>
    </W>
  </>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Campo t={t} />,
    chars: [
      C("gob4", "Brian", 340, [{ t: 0, expr: "neutral" }]),
      C("martinez", "Martínez", 720, [{ t: w("a", "ahora"), talk: 2 }], { facing: -1, holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="⛺ SE QUEDA… *SIN PODER*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Campo t={t} />,
    chars: [
      C("woodbury1", "", 520, [{ t: 0, pose: "hold", dur: 99 }], { holding: () => <Rifle /> }),
      C("woodbury2", "", 760, [], { facing: -1, holding: () => <Rifle /> }),
      C("gob4", "Brian", 260, [{ t: w("b", "obedecer"), pose: "sad", dur: 99 }, { t: w("b", "obedecer"), expr: "anger" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "pero") - 0.2} text="🔥 COMIDA Y *PROTECCIÓN*" />
        <Card t={t} t0={w("b", "pero") - 0.2} t1={D("b") + 0.2} text="👑➡️🙇 AHORA *TIENE QUE OBEDECER*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Campo t={t} night />,
    chars: [
      C("martinez", "Martínez", 680, [{ t: 0.2, talk: 3 }, { t: w("c", "ríe"), pose: "cheer", dur: 1.4 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("gob4", "Brian", 340, [{ t: 0, expr: "focus" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "escucha") - 0.2} text="🍻 *LOS VIEJOS TIEMPOS*" />
        <Card t={t} t0={w("c", "escucha") - 0.2} t1={D("c") + 0.2} text="😶 MIRÁNDOLO *FIJO*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Campamento t={t} night />,
    fx: ({ t }) => <Pozo t={t} />,
    chars: [
      C("martinez", "Martínez", 540, [{ t: 0.2, talk: 2.4 }, { t: 0, expr: "joy" }, { t: w("d", "empuja"), move: { x: 700 }, dur: 0.4 }, { t: w("d", "empuja") + 0.4, alpha: 0, dur: 0.2 }], { facing: -1, holding: () => <Botella /> }),
      C("gob4", "Brian", 300, [{ t: w("d", "empuja"), pose: "point", dur: 0.6 }, { t: 0, expr: "anger" }]),
    ],
    sfx: [{ t: w("d", "empuja"), s: "hit", v: 0.7 }, { t: w("d", "empuja") + 0.4, s: "roar", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "empuja") - 0.2} text="🍾 «¿COMPARTIMOS *EL MANDO*?»" />
        <Card t={t} t0={w("d", "empuja") - 0.2} t1={D("d") + 0.2} text="⬇️ *AL POZO*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Campamento t={t} night />,
    fx: ({ t }) => <Pozo t={t} />,
    chars: [C("gob4", "Brian", 320, [{ t: 0, expr: "focus" }, { t: w("e", "día"), expr: "neutral" }, { t: w("e", "accidente") - 0.4, talk: 1.4 }])],
    sfx: [{ t: w("e", "grita"), s: "roar", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("e", "pantalla")} t1={w("e", "día") - 0.1} />
        <Card t={t} t0={0.2} t1={w("e", "pantalla") - 0.2} text="👁️ *SIN PESTAÑEAR*" color={RED} />
        <Card t={t} t0={w("e", "día")} t1={D("e") + 0.2} text="🤥 «FUE *UN ACCIDENTE*»" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Pantano t={t} />,
    chars: [
      C("pete", "Pete", 640, [{ t: 0.3, talk: 1.6 }, { t: 0, expr: "joy" }, { t: w("f", "hunde"), alpha: 0, dur: 0.5 }]),
      C("mitch", "Mitch", 900, [{ t: 0, expr: "neutral" }], { facing: -1 }),
      C("gob4", "Brian", 380, [{ t: w("f", "hunde") - 0.4, move: { x: 560 }, dur: 0.4 }, { t: w("f", "hunde"), pose: "armsUp", dur: 0.6 }, { t: 0, expr: "anger" }]),
    ],
    sfx: [{ t: w("f", "hunde"), s: "splash", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "pete") - 0.2} text="👬 PETE Y MITCH, *LOS NUEVOS JEFES*" />
        <Card t={t} t0={w("f", "pete") - 0.2} t1={w("f", "hunde") - 0.2} text="😇 PETE ES *DEMASIADO BUENO*" />
        <Card t={t} t0={w("f", "hunde") - 0.2} t1={D("f") + 0.2} text="🌊 *LO HUNDE EN EL LAGO*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Campo t={t} />,
    chars: [
      C("mitch", "Mitch", 200, [{ t: 0, expr: "surprise" }], { holding: () => <Rifle /> }),
      C("gob4", "Brian", 440, [{ t: w("g", "promete") - 0.3, talk: 2.4 }]),
      C("lilly", "Lilly", 700, [{ t: 0, expr: "joy" }], { facing: -1 }),
      C("meghan", "Meghan", 880, [{ t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "promete") - 0.2} text="👑 *MANDA OTRA VEZ*" color={RED} />
        <Card t={t} t0={w("g", "promete") - 0.2} t1={D("g") + 0.2} text="🤞 «NADA MALO *LES VA A PASAR*»" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Campamento t={t} />,
    fx: ({ t }) => <Pozo t={t} />,
    chars: [
      C("tara", "Tara", 160, [{ t: 0, expr: "joy" }]),
      C("rosita", "Alisha", 320, [{ t: 0, expr: "joy" }], { facing: -1 }),
      C("meghan", "Meghan", 520, [{ t: w("h", "meghan"), pose: "sit", dur: 99 }, { t: 0, expr: "joy" }], { y: 1660 }),
      C("gob4", "Brian", 960, [{ t: w("h", "pozo", 1), expr: "focus" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "meghan") - 0.2} text="💕 TARA *SE ENAMORA*" />
        <Card t={t} t0={w("h", "meghan") - 0.2} t1={D("h") + 0.2} text="⚠️ MEGHAN, *CERCA DEL POZO*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Campamento t={t} />,
    chars: [
      ...zs(3, 1300, 860, 0.3, 4),
      C("gob4", "Brian", 300, [{ t: w("i", "busca"), look: 1 }, { t: w("i", "encuentra"), expr: "focus" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "busca") - 0.2} text="🧟 *NO ES SEGURO*" color={RED} />
        <Card t={t} t0={w("i", "busca") - 0.2} t1={D("i") + 0.2} text="🧱 CERCAS Y *PAREDES*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Ruta t={t} night speed={1} />,
    fx: ({ t }) => (
      <>
        <W><Auto x={540} y={1640} c="#4a5a6a" s={1.6} /></W>
        {t > w("j", "manada") ? <W><Horda t={t} k={Math.min(1, (t - w("j", "manada")) * 0.8)} /></W> : null}
      </>
    ),
    chars: [],
    sfx: [{ t: w("j", "manada"), s: "roar", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "manada") - 0.2} text="🚗 *SE ESCAPAN DE NOCHE*" />
        <Card t={t} t0={w("j", "manada") - 0.2} t1={D("j") + 0.2} text="🧟‍♂️ UNA MANADA: *NO HAY SALIDA*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Campo t={t} night />,
    chars: [C("gob4", "Brian", 540, [{ t: 0, expr: "focus" }, { t: w("k", "solo"), expr: "anger" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "solo") - 0.2} text="🤔 *NO HAY LUGAR SEGURO*" />
        <Card t={t} t0={w("k", "solo") - 0.2} t1={D("k") + 0.2} text="🏰 *SOLO UNO*…" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <PrisionLejos t={t} walkers={2} />,
    chars: [
      C("gob4", "Gobernador", 260, [{ t: 0.2, pose: "hold", dur: 99 }, { t: 0, expr: "focus" }, { t: w("l", "sonrisa"), expr: "joy" }]),
    ],
    sfx: [{ t: w("l", "sonrisa"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "sonrisa") - 0.2} text="🔭 *LA PRISIÓN*" />
        <Card t={t} t0={w("l", "sonrisa") - 0.2} t1={D("l") + 0.2} text="😈 *UNA SONRISA QUE DA MIEDO*" color={RED} />
      </>
    ),
  },
};

export const w4c7: HorrorDef = {
  id: "w4c7",
  audio: T.audio,
  scenes,
  hook: "El Gobernador quería una vida tranquila… y armó un ejército.",
  hookScene: "d",
  hookAt: w("d", "empuja"),
  hookSfx: "roar",
  question: "¿Martínez tenía que confiar en él? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 8 👆",
  part: "T4 · CAP 7",
  dyn: true,
};
