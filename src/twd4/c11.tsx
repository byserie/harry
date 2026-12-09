import React from "react";
import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { CasaVacia } from "../twd/sets";
import { Barrio, Ruta } from "../twd/sets3";
import { Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, W, lie } from "../twd3/kit";
import { Guarderia, Katana, Negro } from "../twd3/sets4";
import { Camion, Vias } from "./sets5";
import data from "../data/w4c11.audio.json";

const T = tools(data, "w4c11");
const { w, D } = T;

/** Rick escondido debajo de la cama (vista lateral). */
const BajoCama: React.FC<{ t: number; man?: number }> = ({ t, man = 0 }) => (
  <W>
    <rect x={-460} y={0} width={2000} height={1920} fill="#1c1a20" />
    <rect x={-460} y={1500} width={2000} height={420} fill="#2c241c" />
    <g stroke="#141418" strokeWidth={6}>
      <rect x={100} y={1080} width={880} height={110} rx={10} fill="#6a5a8a" />
      <rect x={100} y={1190} width={880} height={30} fill="#4a3a2a" />
      <rect x={110} y={1220} width={30} height={300} fill="#4a3a2a" />
      <rect x={940} y={1220} width={30} height={300} fill="#4a3a2a" />
    </g>
    {man > 0 && t > man ? (
      <g stroke="#141418" strokeWidth={5} transform={`translate(0 ${Math.max(0, 1 - (t - man) * 3) * -200})`}>
        <rect x={260} y={1010} width={520} height={80} rx={30} fill="#5a4a3a" />
        <circle cx={820} cy={1040} r={46} fill="#d8a888" />
      </g>
    ) : null}
    <g transform={`translate(0 ${Math.sin(t * 1.5) * 2})`}>
      <rect x={240} y={1360} width={520} height={90} rx={40} fill="#3a4a5a" stroke="#141418" strokeWidth={5} />
      <circle cx={800} cy={1400} r={50} fill="#d8a888" stroke="#141418" strokeWidth={5} />
      <path d="M 760 1430 q 40 30 80 0" fill="#6a4a2a" stroke="#141418" strokeWidth={4} />
      <ellipse cx={815} cy={1390} rx={6} ry={8} fill="#141418" />
    </g>
  </W>
);

const Botas: React.FC = () => (
  <W>
    <g stroke="#141418" strokeWidth={6} fill="#3a2a1a">
      <path d="M 300 1500 l 0 -220 l 70 0 l 0 180 l 80 40 l 0 30 z" />
      <path d="M 560 1500 l 0 -220 l 70 0 l 0 180 l 80 40 l 0 30 z" />
    </g>
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Barrio t={t} />,
    chars: [
      C("rick4", "Rick", 300, [{ t: 0, expr: "neutral" }]),
      C("carl3", "Carl", 520, [{ t: 0, expr: "neutral" }]),
      C("michonne", "Michonne", 760, [{ t: 0, expr: "joy" }], { facing: -1, holding: () => <Katana /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🏡 *LA CASA DEL BARRIO*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Barrio t={t} />,
    chars: [
      C("michonne", "Michonne", 380, [{ t: 0.2, walk: 560, dur: 3 }, { t: w("b", "cuenta"), talk: 2.4 }], { holding: () => <Katana /> }),
      C("carl3", "Carl", 200, [{ t: 0.2, walk: 360, dur: 3 }, { t: w("b", "amigos"), expr: "joy" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "cuenta") - 0.2} text="🎒 *SALEN A BUSCAR COMIDA*" />
        <Card t={t} t0={w("b", "cuenta") - 0.2} t1={D("b") + 0.2} text="🤝 *SE HACEN AMIGOS*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Guarderia t={t} />,
    chars: [
      C("carl3", "Carl", 440, [{ t: w("c", "piensa"), expr: "sadness" }, { t: w("c", "abraza"), pose: "hold", dur: 99 }]),
      C("michonne", "Michonne", 720, [{ t: w("c", "abraza"), move: { x: 580 }, dur: 0.5 }, { t: w("c", "abraza"), pose: "hold", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "piensa") - 0.2} text="🧸 *UN CUARTO DE BEBÉ*" />
        <Card t={t} t0={w("c", "piensa") - 0.2} t1={D("c") + 0.2} text="💔 «*LA EXTRAÑAMOS LOS DOS*»" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CasaVacia t={t} albums={false} />,
    chars: [
      C("rick4", "Rick", 400, [{ t: 0, pose: "sit", dur: w("d", "despiertan") }, { t: 0, expr: "sleep" }, { t: w("d", "despiertan"), expr: "surprise" }, { t: w("d", "cama", 0) - 0.4, run: true, walk: -200, dur: 0.5 }], { y: 1640 }),
      C("joe", "", 1300, [{ t: w("d", "entra"), walk: 860, dur: 1.2 }], { facing: -1, holding: () => <Rifle /> }),
      C("reclamador", "", 1500, [{ t: w("d", "entra") + 0.2, walk: 1040, dur: 1.2 }], { facing: -1, holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("d", "voces"), s: "creak", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "entra") - 0.2} text="🗣️ *VOCES EN LA CASA*" color={RED} />
        <Card t={t} t0={w("d", "entra") - 0.2} t1={D("d") + 0.2} text="🛏️ RICK *DEBAJO DE LA CAMA*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <BajoCama t={t} man={w("e", "tira")} />,
    chars: [],
    sfx: [{ t: w("e", "tira"), s: "creak", v: 0.8 }, { t: w("e", "respira"), s: "heartbeat", v: 0.9 }],
    shake: [[w("e", "tira"), 0.4, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "rick") - 0.2} text="😱 *SE ACUESTA ARRIBA*" color={RED} />
        <Card t={t} t0={w("e", "rick") - 0.2} t1={D("e") + 0.2} text="🤫 RICK *NI RESPIRA*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <BajoCama t={t} man={0} />,
    fx: () => <Botas />,
    chars: [],
    sfx: [{ t: 0.4, s: "hit", v: 0.6 }, { t: 1.1, s: "hit", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "joe") - 0.2} text="👊 *PELEAN POR LA CAMA*" />
        <Card t={t} t0={w("f", "joe") - 0.2} t1={D("f") + 0.2} text="🥾 EL JEFE: *JOE*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Barrio t={t} />,
    chars: [
      C("reclamador", "", 420, [{ t: w("g", "atrapa"), pose: "hold", dur: 99 }, { t: 0, expr: "anger" }]),
      C("len", "", 580, [{ ...lie(90), t: w("g", "ahorca") }], { facing: -1, y: 1600 }),
    ],
    sfx: [{ t: w("g", "ahorca"), s: "hit", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("g", "ahorca") + 0.3} t1={w("g", "rick") - 0.1} />
        <Card t={t} t0={0.2} t1={w("g", "rick") - 0.2} text="🪟 *RICK LO VE TODO*" />
        <Card t={t} t0={w("g", "rick") - 0.2} t1={D("g") + 0.2} text="⚠️ *NO TIENE NINGUNA OPORTUNIDAD*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Barrio t={t} />,
    chars: [C("rick4", "Rick", 300, [{ t: 0.2, pose: "cower", dur: w("h", "sale") }, { t: w("h", "escapa"), run: true, walk: 1300, dur: 2 }, { t: 0, expr: "focus" }])],
    sfx: [{ t: w("h", "corre"), s: "step", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "escapa") - 0.2} text="🐍 *SE ARRASTRA DESPACIO*" />
        <Card t={t} t0={w("h", "escapa") - 0.2} t1={D("h") + 0.2} text="🏃 *ESCAPA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Ruta t={t} />,
    fx: () => <W><g transform="translate(860 1640)"><Camion /></g></W>,
    chars: [
      C("glenn4", "Glenn", 600, [{ t: w("i", "quiere"), talk: 1.6 }, { t: w("i", "baja"), walk: 200, dur: 1.6 }, { t: 0, expr: "anger" }], { facing: -1 }),
      C("abraham", "Abraham", 400, [{ t: w("i", "abraham"), pose: "crossed", dur: 99 }, { t: 0, expr: "anger" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "abraham") - 0.2} text="💍 «*VUELVO POR MAGGIE*»" />
        <Card t={t} t0={w("i", "abraham") - 0.2} t1={D("i") + 0.2} text="🚶 GLENN *SE BAJA IGUAL*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Ruta t={t} />,
    fx: ({ t }) => (
      <W>
        <g transform="translate(900 1640)"><Camion /></g>
        {t > w("j", "rompe") ? <g>{Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={800 + i * 12} cy={1600 + ((t - w("j", "rompe")) * 300 + i * 40) % 80} r={6} fill="#c8a040" />)}</g> : null}
      </W>
    ),
    chars: [
      C("glenn4", "Glenn", 380, [{ t: w("j", "pelean"), pose: "armsUp", dur: 0.5 }, { t: w("j", "pelean") + 0.8, pose: "armsUp", dur: 0.5 }, { t: 0, expr: "anger" }]),
      C("abraham", "Abraham", 560, [{ t: w("j", "pelean") + 0.4, pose: "armsUp", dur: 0.5 }, { t: 0, expr: "anger" }], { facing: -1 }),
      C("eugene", "Eugene", 140, [{ t: w("j", "dispara"), pose: "pointUp", dur: 1.4 }, { t: w("j", "rompe"), expr: "surprise" }], { holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("j", "pelean"), s: "hit", v: 0.7 }, { t: w("j", "pelean") + 0.8, s: "hit", v: 0.7 }, { t: w("j", "dispara"), s: "shot", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "eugene") - 0.2} text="👊 GLENN VS *ABRAHAM*" />
        <Card t={t} t0={w("j", "eugene") - 0.2} t1={w("j", "rompe") - 0.2} text="🔫 EUGENE *DISPARA AL AIRE*" />
        <Card t={t} t0={w("j", "rompe") - 0.2} t1={D("j") + 0.2} text="⛽ …Y *ROMPE EL TANQUE*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("eugene", "Eugene", 540, [{ t: 0.2, talk: 5 }, { t: w("k", "científico"), pose: "pointUp", dur: 1 }, { t: w("k", "washington"), pose: "point", dur: 1 }, { t: 0, expr: "focus" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "washington") - 0.2} text="🧪 «*SOY CIENTÍFICO*»" />
        <Card t={t} t0={w("k", "washington") - 0.2} t1={D("k") + 0.2} text="🏛️ «EN WASHINGTON *PODEMOS REVERTIRLO*»" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("rosita", "Rosita", 160, [{ t: 0.3, talk: 1.4 }, { t: 0, expr: "joy" }]),
      C("tara", "Tara", 340, [{ t: 0, expr: "joy" }], { facing: -1 }),
      C("abraham", "Abraham", 640, [{ t: w("l", "abraham") - 0.1, talk: 2.6 }, { t: 0, expr: "sadness" }]),
      C("glenn4", "Glenn", 860, [{ t: w("l", "entiende"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "abraham") - 0.2} text="👭 ROSITA Y TARA, *AMIGAS*" />
        <Card t={t} t0={w("l", "abraham") - 0.2} t1={D("l") + 0.2} text="💔 ABRAHAM *PERDIÓ A SU FAMILIA*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Vias t={t} sign />,
    chars: [
      C("rick4", "Rick", 300, [{ t: w("m", "dice") - 0.1, talk: 2.4 }, { t: 0, expr: "focus" }], { holding: () => <Pistola /> }),
      C("carl3", "Carl", 500, [{ t: w("m", "terminus"), expr: "surprise" }]),
      C("michonne", "Michonne", 700, [{ t: w("m", "terminus"), look: -1 }], { facing: -1, holding: () => <Katana /> }),
    ],
    sfx: [{ t: w("m", "terminus"), s: "boom", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "terminus") - 0.2} text="🏃 «*HAY QUE IRNOS YA*»" color={RED} />
        <Card t={t} t0={w("m", "terminus") - 0.2} t1={D("m") + 0.2} text="🪧 *TERMINUS: SANTUARIO PARA TODOS*" />
      </>
    ),
  },
};

export const w4c11: HorrorDef = {
  id: "w4c11",
  audio: T.audio,
  scenes,
  hook: "Rick se escondió debajo de una cama… y el enemigo se acostó arriba.",
  hookScene: "e",
  hookAt: w("e", "tira"),
  hookSfx: "roar",
  question: "¿Eugene tiene la cura? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 12 👆",
  part: "T4 · CAP 11",
  dyn: true,
};
