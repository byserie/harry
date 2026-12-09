import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Rifle } from "../twd/weapons";
import { Alexandria } from "../twd5/sets6";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import { Katana } from "../twd3/sets4";
import { Bate, Lago } from "../twd6/sets7";
import data from "../data/w7c4.audio.json";

const T = tools(data, "w7c4");
const { w, D } = T;

const Colchones = ({ t, fire = 0 }: { t: number; fire?: number }) => (
  <W>
    <g transform="translate(540 1700)" stroke="#141418" strokeWidth={5}>
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-220 + i * 12} y={-60 - i * 50} width={440} height={50} rx={14} fill={["#e8e0f0", "#d8e8f4", "#f4e8d8", "#e8f0e0"][i]} />)}
      {fire > 0
        ? Array.from({ length: 7 }).map((_, i) => (
            <path key={i} d={`M ${-200 + i * 66} -240 q 30 ${-90 - Math.sin(t * 9 + i) * 40} 60 0 Z`} fill={i % 2 ? "#f4a030" : "#e8502a"} stroke="none" opacity={fire} />
          ))
        : null}
    </g>
  </W>
);

const Caja = () => (
  <g stroke="#141418" strokeWidth={4}>
    <rect x={-10} y={-50} width={80} height={50} fill="#7a5a3a" />
    <line x1={-10} y1={-30} x2={70} y2={-30} />
  </g>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Alexandria t={t} gate={t > w("a", "ejército") ? 1 : 0} />,
    chars: [
      C("negan", "Negan", 1000, [hide(0), showAt(w("a", "llega")), { t: w("a", "llega"), walk: 720, dur: 1.6 }, { t: 0, expr: "joy" }], { facing: -1, holding: () => <Bate /> }),
      C("salv1", "", 1100, [hide(0), showAt(w("a", "ejército")), { t: w("a", "ejército"), walk: 900, dur: 1 }], { facing: -1, holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="😈 *NEGAN LLEGA ANTES*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, expr: "sadness" }]),
      C("negan", "Negan", 900, [{ t: w("b", "golpea"), pose: "armsUp", dur: 0.5 }, { t: w("b", "entra"), walk: 600, dur: 1.4 }, { t: 0, expr: "joy" }, { t: w("b", "dueño"), pose: "wave", dur: 1.2 }], { facing: -1, holding: () => <Bate /> }),
    ],
    sfx: [{ t: w("b", "golpea"), s: "knock", v: 0.7 }, { t: w("b", "abre"), s: "creak", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "entra") - 0.2} text="🚪 *TOC, TOC… CON LUCILLE*" color={RED} />
        <Card t={t} t0={w("b", "entra") - 0.2} t1={D("b") + 0.2} text="🏠 *ENTRA COMO EL DUEÑO*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("negan", "Negan", 300, [{ t: 0.2, walk: 820, dur: D("c") - 0.4 }, { t: 0, expr: "joy" }, { t: 0.3, talk: 1.6 }]),
      C("rick5", "Rick", 100, [{ t: 0.4, walk: 560, dur: D("c") - 0.6 }, { t: 0, expr: "sadness" }, { t: 0, pose: "hold", dur: 99 }], { holding: () => <Bate /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "rick", 1) - 0.2} text="⚾ *RICK CARGA EL BATE*" />
        <Card t={t} t0={w("c", "rick", 1) - 0.2} t1={D("c") + 0.2} text="😔 *COMO UN EMPLEADO*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Alexandria t={t} />,
    under: () => <Colchones t={0} />,
    chars: [
      C("salv1", "", 200, [{ t: 0.2, walk: 1000, dur: 2.4 }, { t: 0, pose: "hold", dur: 99 }], { holding: () => <Caja /> }),
      C("salv2", "", 0, [{ t: 0.8, walk: 900, dur: 2.4 }, { t: 0, pose: "hold", dur: 99 }], { holding: () => <Caja /> }),
      C("rick5", "Rick", 860, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "medicamentos") - 0.2} text="📦 *SE LLEVAN LA MITAD*" color={RED} />
        <Card t={t} t0={w("d", "medicamentos") - 0.2} t1={D("d") + 0.2} text="🛏️ *¡HASTA LOS COLCHONES!*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("daryl7", "Daryl", 900, [{ t: 0.2, walk: 300, dur: D("e") - 0.4 }, { t: 0, expr: "sadness" }], { facing: -1 }),
      C("rick5", "Rick", 540, [{ t: 0, expr: "sadness" }, { t: w("e", "miran"), look: 1 }]),
      C("salv1", "", 1100, [{ t: 0.5, walk: 500, dur: D("e") - 0.6 }], { facing: -1, holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "miran") - 0.2} text="⛓️ *DARYL, PRISIONERO*" color={RED} />
        <Card t={t} t0={w("e", "miran") - 0.2} t1={D("e") + 0.2} text="👀 *SE MIRAN… SIN HABLAR*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("negan", "Negan", 600, [{ t: 0.2, talk: D("f") - 0.5 }, { t: 0, expr: "joy" }, { t: w("f", "faltan"), expr: "anger" }, { t: w("f", "paga"), pose: "point", dur: 99 }], { holding: () => <Bate /> }),
      C("rick5", "Rick", 260, [{ t: 0, expr: "surprise" }]),
    ],
    sfx: [{ t: w("f", "paga"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "faltan") - 0.2} text="🔫 *BUSCA TODAS LAS ARMAS*" />
        <Card t={t} t0={w("f", "faltan") - 0.2} t1={D("f") + 0.2} text="⚠️ *FALTAN DOS PISTOLAS*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Lago t={t} night={false} />,
    chars: [
      C("rosita", "Rosita", 340, [{ t: 0, expr: "focus" }, { t: w("g", "encuentran"), pose: "hold", dur: 99 }, { t: w("g", "encuentran"), expr: "joy" }], { holding: (t) => (t > w("g", "encuentran") ? <Caja /> : null) }),
      C("spencer", "Spencer", 700, [{ t: 0, expr: "focus" }], { facing: -1 }),
    ],
    sfx: [{ t: w("g", "encuentran"), s: "splash", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "encuentran") - 0.2} text="🔎 *ROSITA Y SPENCER BUSCAN*" />
        <Card t={t} t0={w("g", "encuentran") - 0.2} t1={D("g") + 0.2} text="📦 *¡EN EL LAGO!*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("rosita", "Rosita", 340, [{ t: 0, expr: "anger" }, { t: w("h", "deberíamos"), talk: 1 }, { t: w("h", "deberíamos"), pose: "point", dur: 1 }]),
      C("rick5", "Rick", 720, [{ t: 0, expr: "sadness" }, { t: w("h", "no"), talk: 2 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "no") - 0.2} text="😤 «*DEBERÍAMOS PELEAR*»" color={RED} />
        <Card t={t} t0={w("h", "no") - 0.2} t1={D("h") + 0.2} text="✋ «*NO. NOS MATAN*»" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [
      C("michonne", "Michonne", 400, [{ t: 0, expr: "anger" }, { t: w("i", "practicando"), pose: "point", dur: 1.4 }, { t: w("i", "entrega"), expr: "sadness" }], { holding: () => <Rifle /> }),
      C("salv1", "", 900, [hide(0), showAt(w("i", "final"))], { facing: -1 }),
    ],
    sfx: [{ t: w("i", "practicando") + 0.2, s: "shot", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "final") - 0.2} text="🎯 *MICHONNE PRACTICA SOLA*" />
        <Card t={t} t0={w("i", "final") - 0.2} t1={D("i") + 0.2} text="😞 *PERO LO ENTREGA*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    under: ({ t }) => <Colchones t={t} fire={Math.min(1, Math.max(0, (t - w("j", "quema")) * 2))} />,
    chars: [C("negan", "Negan", 880, [{ t: 0, expr: "joy" }, { t: w("j", "puede"), talk: 1 }], { facing: -1, holding: () => <Bate /> })],
    sfx: [{ t: w("j", "quema"), s: "fire", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "solo") - 0.2} text="🔥 *QUEMA LOS COLCHONES*" color={RED} />
        <Card t={t} t0={w("j", "solo") - 0.2} t1={D("j") + 0.2} text="😈 *SOLO PORQUE PUEDE*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [
      C("rick5", "Rick", 380, [{ t: 0, expr: "sadness" }, { t: 0.2, talk: D("k") - 0.5 }]),
      C("michonne", "Michonne", 700, [{ t: 0, expr: "sadness" }], { facing: -1, holding: () => <Katana /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "esto") - 0.2} text="🫂 «*VAMOS A VIVIR*»" />
        <Card t={t} t0={w("k", "esto") - 0.2} t1={D("k") + 0.2} text="😔 *LO ÚNICO QUE PUEDEN HACER*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("spencer", "Spencer", 300, [{ t: 0.2, walk: 460, dur: 1 }, { t: 0, expr: "joy" }, { t: w("l", "habla"), talk: 2 }]),
      C("negan", "Negan", 760, [{ t: 0, expr: "neutral" }], { facing: -1, holding: () => <Bate /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "quiere") - 0.2} text="🐍 *SPENCER HABLA BIEN DE NEGAN*" color={RED} />
        <Card t={t} t0={w("l", "quiere") - 0.2} t1={D("l") + 0.2} text="👑 *QUIERE SER EL LÍDER*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Alexandria t={t} dusk gate={t < w("m", "alexandria") ? 1 : 0} />,
    chars: [
      C("negan", "Negan", 600, [{ t: 0, expr: "joy" }, { t: 0.4, talk: 1.6 }, { t: 0.4, pose: "wave", dur: 1.4 }, { t: w("m", "semana") + 0.3, walk: 1150, dur: 1.6 }], { holding: () => <Bate /> }),
      C("rick5", "Rick", 260, [{ t: 0, expr: "sadness" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "alexandria") - 0.2} text="👋 «*NOS VEMOS EN UNA SEMANA*»" color={RED} />
        <Card t={t} t0={w("m", "alexandria") - 0.2} t1={D("m") + 0.2} text="😨 *VACÍOS Y CON MIEDO*" />
      </>
    ),
  },
};

export const w7c4: HorrorDef = {
  id: "w7c4",
  audio: T.audio,
  scenes,
  hook: "Negan llegó a Alexandria… y se llevó todo.",
  hookScene: "d",
  hookAt: w("d", "colchones"),
  hookSfx: "boom",
  question: "¿Rick tenía que obedecer a Negan? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 5 👆",
  part: "T7 · CAP 4",
  dyn: true,
};
