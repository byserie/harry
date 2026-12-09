import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Auto, Ruta } from "../twd/sets3";
import { Ballesta, Cuchillo, Pistola } from "../twd/weapons";
import { C, Card, RED, W, hide, lie, showAt, zs } from "../twd3/kit";
import { Bebe, Celdas, Katana, Negro, Pasillo, Prision } from "../twd3/sets4";
import { Huerta } from "./sets5";
import data from "../data/w4c2.audio.json";

const T = tools(data, "w4c2");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("zpatrick", "", 100, [{ t: w("a", "ahora"), walk: 520, dur: 5 }]),
      C("woodbury1", "", 820, [lie(-90), { t: 0, expr: "sleep" }], { y: 1540, facing: -1 }),
    ],
    sfx: [{ t: w("a", "ahora"), s: "hiss", v: 0.5 }, { t: w("a", "duermen"), s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🌙 *TODOS DUERMEN*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("zpatrick", "", 520, [{ t: w("b", "ataca") - 0.4, walk: 700, dur: 0.4 }, { t: w("b", "ataca"), pose: "armsUp", dur: 0.6 }]),
      C("woodbury1", "", 820, [lie(-90), { t: 0, expr: "sleep" }, { t: w("b", "ataca") + 0.4, show: false }], { y: 1540, facing: -1 }),
      C("zombi3", "", 820, [hide(0), showAt(w("b", "levanta") - 0.1), { t: w("b", "levanta"), walk: 900, dur: 2 }], { facing: -1 }),
      ...zs(3, 1300, 980, w("b", "minutos"), 3),
    ],
    sfx: [{ t: w("b", "ataca"), s: "roar", v: 0.6 }, { t: w("b", "gritos"), s: "siren", v: 0.4 }],
    shake: [[w("b", "ataca"), 0.6, 0.5]],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("b", "ataca") + 0.1} t1={w("b", "gritos")} />
        <Card t={t} t0={w("b", "gritos") - 0.1} t1={w("b", "minutos") - 0.2} text="😱 *CADA UNO QUE CAE*, SE LEVANTA" color={RED} />
        <Card t={t} t0={w("b", "minutos") - 0.2} t1={D("b") + 0.2} text="🔥 EL BLOQUE D, *UNA PESADILLA*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Pasillo t={t} alarm />,
    chars: [
      C("rick4", "Rick", 160, [{ t: 0, expr: "anger" }, { t: 0.5, walk: 300, dur: 1 }], { holding: () => <Pistola /> }),
      C("daryl3", "Daryl", 360, [{ t: 0, expr: "focus" }], { holding: () => <Ballesta /> }),
      C("michonne", "Michonne", 560, [{ t: 0, expr: "focus" }], { holding: () => <Katana /> }),
      C("glenn4", "Glenn", 760, [{ t: w("d", "doce") - 0.2, expr: "sadness" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.6, s: "shot", v: 0.6 }, { t: 1.5, s: "arrow", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "doce") - 0.2} text="🔦 A PELEAR *EN LA OSCURIDAD*" />
        <Card t={t} t0={w("d", "doce") - 0.2} t1={D("d") + 0.2} text="⚰️ *DOCE MUERTOS*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Pasillo t={t} alarm />,
    chars: [
      C("glenn4", "Glenn", 220, [{ t: 0.4, pose: "armsUp", dur: 0.4 }, { t: 1.2, pose: "armsUp", dur: 0.4 }, { t: 0, expr: "anger" }], { holding: () => <Cuchillo /> }),
      C("zombi1", "", 420, [{ t: 1.4, rot: 90, dur: 0.5 }], { facing: -1 }),
      C("michonne", "Michonne", 600, [{ t: w("c", "espada"), pose: "armsUp", dur: 0.5 }, { t: 0, expr: "anger" }], { holding: () => <Katana /> }),
      C("daryl3", "Daryl", 780, [{ t: w("c", "ballesta"), pose: "hold", dur: 1 }], { holding: () => <Ballesta />, facing: -1 }),
      C("carol4", "Carol", 960, [hide(0), showAt(w("c", "carol") - 0.2), { t: w("c", "carol"), walk: 1300, dur: 3 }], { facing: 1 }),
      C("mika", "Mika", 1060, [hide(0), showAt(w("c", "carol") - 0.2), { t: w("c", "carol"), walk: 1400, dur: 3 }]),
    ],
    sfx: [{ t: 0.5, s: "hit", v: 0.6 }, { t: 1.3, s: "hit", v: 0.6 }, { t: w("c", "espada"), s: "whoosh", v: 0.5 }, { t: w("c", "ballesta"), s: "arrow", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "carol") - 0.2} text="⚔️ PELEAN *TODOS*" color={RED} />
        <Card t={t} t0={w("c", "carol") - 0.2} t1={D("c") + 0.2} text="🧒 CAROL *SALVA A LOS CHICOS*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("hershel3b", "Hershel", 360, [{ t: 0, expr: "focus" }, { t: w("e", "gripe") - 0.2, expr: "surprise" }, { t: w("e", "gripe"), pose: "point", dur: 1.5 }]),
      C("zombi2", "", 720, [lie(90), { t: 0, expr: "sleep" }], { y: 1560 }),
    ],
    sfx: [{ t: w("e", "gripe"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "gripe") - 0.2} text="🩺 *NO ES UNA MORDIDA*" />
        <Card t={t} t0={w("e", "gripe") - 0.2} t1={D("e") + 0.2} text="🦠 ES UNA *GRIPE CONTAGIOSA*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Prision t={t} walkers={2} />,
    chars: [
      C("rick4", "Rick", 300, [{ t: 0.3, talk: 3 }, { t: 0.5, pose: "point", dur: 1.6 }, { t: 0, expr: "focus" }]),
      C("woodbury2", "", 620, [{ t: w("f", "nadie"), expr: "sadness" }], { facing: -1 }),
      C("chico", "", 760, [{ t: w("f", "nadie"), expr: "sadness" }], { facing: -1 }),
      C("woodbury1", "", 900, [{ t: w("f", "nadie"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "nadie") - 0.2} text="🚧 LOS ENFERMOS, *SEPARADOS*" />
        <Card t={t} t0={w("f", "nadie") - 0.2} t1={D("f") + 0.2} text="💔 NADIE QUIERE *DEJAR A SU FAMILIA*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Prision t={t} walkers={3} />,
    chars: [
      ...zs(6, 1400, 980, 0, 4, { gap: 120 }),
      C("rick4", "Rick", 200, [{ t: w("g", "doblarse"), expr: "surprise" }], { holding: () => <Pistola /> }),
      C("daryl3", "Daryl", 400, [{ t: w("g", "doblarse"), expr: "surprise" }], { holding: () => <Ballesta /> }),
    ],
    fx: ({ t }) => <W><g stroke="#4a4a52" strokeWidth={14}>{[860, 1000, 1140].map((x, i) => <line key={i} x1={x} y1={1200} x2={x - Math.min(80, Math.max(0, t - w("g", "postes")) * 40)} y2={1620} />)}</g></W>,
    sfx: [{ t: 0.3, s: "roar", v: 0.5 }, { t: w("g", "postes"), s: "creak", v: 0.7 }],
    shake: [[w("g", "doblarse"), 0.5, 1.2]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "postes") - 0.2} text="🧟 *CIENTOS* CONTRA LA CERCA" color={RED} />
        <Card t={t} t0={w("g", "postes") - 0.2} t1={D("g") + 0.2} text="⚠️ ¡SE VA A *CAER*!" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Prision t={t} walkers={2} />,
    under: ({ t }) => <Huerta t={t} pigs={4} />,
    chars: [
      C("rick4", "Rick", 400, [{ t: 0, expr: "sadness" }, { t: w("h", "sube") - 0.2, pose: "hold", dur: 1.6 }, { t: w("h", "crió"), look: 1 }]),
    ],
    sfx: [{ t: w("h", "chanchos"), s: "pop", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "chanchos") - 0.2} text="😢 UNA DECISIÓN *QUE DUELE*" />
        <Card t={t} t0={w("h", "chanchos") - 0.2} t1={D("h") + 0.2} text="🐷 USA *SUS CHANCHOS*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Ruta t={t} speed={1} />,
    fx: () => <W><Auto x={540} y={1640} c="#6a7a5a" s={1.6} /></W>,
    chars: [],
    sfx: [{ t: 0.1, s: "engine", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "espejo") - 0.2} text="🚚 LA MANADA *SE ALEJA*" />
        <Card t={t} t0={w("i", "espejo") - 0.2} t1={D("i") + 0.2} text="💔 ADIÓS, *RICK GRANJERO*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Prision t={t} walkers={2} />,
    chars: [
      C("carol4", "Carol", 300, [{ t: 0.3, talk: 2 }, { t: w("j", "preocupada"), expr: "focus" }]),
      C("lizzie", "Lizzie", 560, [{ t: w("j", "nombres"), pose: "point", dur: 1.6 }, { t: w("j", "monstruos"), talk: 2 }, { t: 0, expr: "joy" }], { facing: 1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "monstruos") - 0.2} text="🏷️ LIZZIE *LES PONE NOMBRES*" />
        <Card t={t} t0={w("j", "monstruos") - 0.2} t1={D("j") + 0.2} text="😟 «NO SON *MONSTRUOS*»" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("carol4", "Carol", 340, [{ t: w("k", "carol"), talk: 2.4 }, { t: w("k", "enseña"), pose: "hold", dur: 99 }], { holding: (t) => (t > w("k", "enseña") ? <Cuchillo /> : null) }),
      C("mika", "Mika", 640, [{ t: 0, expr: "sadness" }, { t: w("k", "enseña") + 0.5, pose: "hold", dur: 99 }], { facing: -1, holding: (t) => (t > w("k", "enseña") + 0.5 ? <Cuchillo /> : null) }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "carol") - 0.2} text="🌸 MIKA, *DEMASIADO BUENA*" />
        <Card t={t} t0={w("k", "carol") - 0.2} t1={D("k") + 0.2} text="💪 «TENÉS QUE *SER FUERTE*»" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("michonne", "Michonne", 400, [{ t: 0, expr: "sadness" }, { t: 0.3, walk: 520, dur: 1.4 }, { t: w("l", "judith"), pose: "hold", dur: 99 }], { holding: (t) => (t > w("l", "judith") ? <Bebe /> : <Katana />) }),
    ],
    sfx: [{ t: w("l", "llora"), s: "heartbeat", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "judith") - 0.2} text="🤕 MICHONNE, *HERIDA*" />
        <Card t={t} t0={w("l", "judith") - 0.2} t1={D("l") + 0.2} text="😢 LLORA *CON JUDITH*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Prision t={t} walkers={1} dusk />,
    chars: [
      C("rick4", "Rick", 300, [{ t: 0.3, walk: 520, dur: 2 }, { t: w("m", "quemados") - 0.2, expr: "surprise" }, { t: w("m", "alguien"), expr: "anger" }], { holding: () => <Pistola /> }),
    ],
    fx: ({ t }) => (t > w("m", "patio") ? <W><g stroke="#141418" strokeWidth={4}><ellipse cx={760} cy={1600} rx={110} ry={26} fill="#2a2a2a" /><ellipse cx={900} cy={1612} rx={110} ry={26} fill="#2a2a2a" />{[0, 1, 2].map((i) => <path key={i} d={`M ${740 + i * 70} 1580 q ${10 + Math.sin(t * 3 + i) * 10} -60 0 -120`} stroke="#8a8a8a" strokeWidth={8} fill="none" opacity={0.5} />)}</g></W> : null),
    sfx: [{ t: w("m", "quemados"), s: "fire", v: 0.5 }, { t: w("m", "alguien"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "karen") - 0.2} text="🩸 UN *RASTRO*" color={RED} />
        <Card t={t} t0={w("m", "karen") - 0.2} t1={w("m", "alguien") - 0.2} text="🔥 KAREN Y DAVID, *QUEMADOS*" color={RED} />
        <Card t={t} t0={w("m", "alguien") - 0.2} t1={D("m") + 0.2} text="❓ ¿QUIÉN *LOS MATÓ*?" />
      </>
    ),
  },
};

export const w4c2: HorrorDef = {
  id: "w4c2",
  audio: T.audio,
  scenes,
  hook: "Un muerto despertó ADENTRO de la prisión… mientras todos dormían.",
  hookScene: "b",
  hookAt: w("b", "ataca"),
  hookSfx: "roar",
  question: "¿Carol hizo bien en enseñarles a pelear a los chicos? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 3 👆",
  part: "T4 · CAP 2",
  dyn: true,
};
