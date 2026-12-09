import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Cuchillo } from "../twd/weapons";
import { C, Card, RED, W, hide, lie, showAt, zs } from "../twd3/kit";
import { Katana, Negro } from "../twd3/sets4";
import { CasaAlex, Hospital, RutaSeca } from "../twd5/sets6";
import { Hilltop } from "./sets7";
import data from "../data/w6c11.audio.json";

const T = tools(data, "w6c11");
const { w, D } = T;

const Eco = () => (
  <W>
    <g transform="translate(540 1460)" stroke="#141418" strokeWidth={4}>
      <rect x={-130} y={-100} width={260} height={180} fill="#1a1a1a" />
      <path d="M -80 50 Q 0 -110 80 50" fill="#3a3a3a" />
      <ellipse cx={0} cy={0} rx={30} ry={22} fill="#9a9a9a" />
    </g>
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("jesus", "Jesús", 360, [{ t: 0.2, talk: D("a") - 0.6 }, { t: 0, expr: "joy" }]),
      C("rick5", "Rick", 680, [{ t: w("a", "comunidad"), expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🏘️ *HAY OTRA COMUNIDAD*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [
      C("jesus", "Jesús", 160, [{ t: 0.2, walk: 300, dur: 2 }]),
      C("rick5", "Rick", 300, [{ t: 0.2, walk: 440, dur: 2 }]),
      C("michonne", "Michonne", 440, [{ t: 0.2, walk: 580, dur: 2 }], { holding: () => <Katana /> }),
      C("glenn4", "Glenn", 580, [{ t: 0.2, walk: 720, dur: 2 }]),
      C("maggie6", "Maggie", 720, [{ t: 0.2, walk: 860, dur: 2 }]),
      C("daryl3", "Daryl", 860, [{ t: 0.2, walk: 1000, dur: 2 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "rescatan") - 0.2} text="🚐 *VAN CON JESÚS*" />
        <Card t={t} t0={w("b", "rescatan") - 0.2} t1={D("b") + 0.2} text="🦸 *RESCATAN A SUS AMIGOS*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("rick5", "Rick", 320, [{ t: w("c", "parece"), expr: "surprise" }]),
      C("maggie6", "Maggie", 520, [{ t: w("c", "parece"), expr: "joy" }]),
      C("woodbury1", "", 860, [{ t: 0, pose: "hold", dur: 99 }], { facing: -1 }),
    ],
    sfx: [{ t: w("c", "parece"), s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "casa") - 0.2} text="⛰️ *HILLTOP*" />
        <Card t={t} t0={w("c", "casa") - 0.2} t1={D("c") + 0.2} text="🌾 *PARECE OTRO MUNDO*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("gregory", "Gregory", 380, [{ t: w("d", "arrogante"), pose: "crossed", dur: 99 }, { t: w("d", "dice") - 0.1, talk: 1.4 }, { t: 0, expr: "joy" }]),
      C("maggie6", "Maggie", 700, [{ t: w("d", "querida"), expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "arrogante") - 0.2} text="🎩 *GREGORY, EL JEFE*" />
        <Card t={t} t0={w("d", "arrogante") - 0.2} t1={D("d") + 0.2} text="🙄 «*QUERIDA*»" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("ethan", "Ethan", 900, [{ t: 0.3, walk: 600, dur: 2 }, { t: w("e", "negan") - 0.1, talk: 1.4 }, { t: w("e", "ataca"), pose: "point", dur: 0.6 }, { t: 0, expr: "anger" }], { facing: -1, holding: (t) => (t > w("e", "quiere") ? <Cuchillo /> : null) }),
      C("gregory", "Gregory", 400, [{ t: 0, expr: "joy" }, { t: w("e", "ataca"), expr: "surprise" }, { ...lie(90), t: w("e", "ataca") + 0.4 }]),
    ],
    sfx: [{ t: w("e", "ataca"), s: "hit", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "negan") - 0.2} text="🚶 *VUELVE ETHAN*" />
        <Card t={t} t0={w("e", "negan") - 0.2} t1={D("e") + 0.2} text="😱 «*NEGAN QUIERE MÁS*»" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("rick5", "Rick", 380, [{ t: 0.2, walk: 480, run: true, dur: 0.5 }, { t: 0.8, pose: "armsUp", dur: 0.6 }, { t: 0, expr: "anger" }]),
      C("ethan", "Ethan", 640, [{ t: 0.8, pose: "armsUp", dur: 0.6 }, { t: 0, expr: "anger" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.8, s: "hit", v: 0.8 }, { t: 1.6, s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("f", "pantalla") - 0.1} t1={D("f") + 0.2} />
        <Card t={t} t0={0.2} t1={w("f", "casi") - 0.2} text="🥊 *RICK VS ETHAN*" color={RED} />
        <Card t={t} t0={w("f", "casi") - 0.2} t1={w("f", "pantalla") - 0.1} text="😨 *CASI LO MATA*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("rick5", "Rick", 540, [{ t: 0, pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }]),
      C("woodbury1", "", 200, [{ t: 0, expr: "surprise" }]),
      C("woodbury2", "", 880, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "delante") - 0.2} text="😶 *RICK, CUBIERTO DE TIERRA*" />
        <Card t={t} t0={w("g", "delante") - 0.2} t1={D("g") + 0.2} text="🤐 *TODOS LO MIRAN*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Hilltop t={t} night />,
    chars: [
      C("jesus", "Jesús", 360, [{ t: 0.2, talk: D("h") - 0.6 }, { t: 0, expr: "sadness" }]),
      C("rick5", "Rick", 680, [{ t: w("h", "negan"), expr: "focus" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "negan") - 0.2} text="⚠️ *LOS SALVADORES*" color={RED} />
        <Card t={t} t0={w("h", "negan") - 0.2} t1={D("h") + 0.2} text="😈 *SU LÍDER: NEGAN*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Hilltop t={t} night />,
    chars: [C("jesus", "Jesús", 540, [{ t: 0, pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }])],
    sfx: [{ t: w("i", "mató"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "ya") - 0.2} text="⚠️ *SI NO PAGAN…*" color={RED} />
        <Card t={t} t0={w("i", "ya") - 0.2} t1={D("i") + 0.2} text="💔 *DAN EL EJEMPLO*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("rick5", "Rick", 360, [{ t: w("j", "dice") - 0.1, talk: 1.6 }, { t: 0, expr: "focus" }]),
      C("gregory", "Gregory", 680, [{ t: 0, pose: "crossed", dur: 99 }, { t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "dice") - 0.2} text="🥕 *COMIDA* + 💪 *PELEA*" />
        <Card t={t} t0={w("j", "dice") - 0.2} t1={D("j") + 0.2} text="🤝 «*HAGAMOS UN TRATO*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [
      C("rick5", "Rick", 400, [{ t: w("k", "acepta"), pose: "point", dur: 1 }, { t: 0, expr: "focus" }]),
      C("gregory", "Gregory", 640, [{ t: w("k", "acepta"), pose: "point", dur: 1 }, { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: w("k", "acepta"), s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "si") - 0.2} text="🤝 *GREGORY ACEPTA*" />
        <Card t={t} t0={w("k", "si") - 0.2} t1={D("k") + 0.2} text="⚖️ *NEGAN A CAMBIO DE COMIDA*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Hospital t={t} room />,
    fx: () => <Eco />,
    chars: [
      C("maggie6", "Maggie", 360, [{ t: w("l", "ve"), expr: "joy" }]),
      C("glenn4", "Glenn", 700, [{ t: w("l", "glenn"), pose: "hold", dur: 99 }, { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: w("l", "ve"), s: "heartbeat", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "ve") - 0.2} text="🩺 *UNA ECOGRAFÍA*" />
        <Card t={t} t0={w("l", "ve") - 0.2} t1={D("l") + 0.2} text="👶 *EL BEBÉ POR PRIMERA VEZ*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [C("rick5", "Rick", 540, [{ t: 0.2, pose: "point", dur: 1.4 }, { t: 0, expr: "anger" }]), C("glenn4", "", 260, [hide(0), showAt(0.5)]), C("daryl3", "", 820, [hide(0), showAt(0.7)], { facing: -1 })],
    sfx: [{ t: w("m", "desafiando"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "van") - 0.2} text="🗺️ *RICK TIENE UN PLAN*" />
        <Card t={t} t0={w("m", "van") - 0.2} t1={D("m") + 0.2} text="⚔️ *ATACAR A LOS SALVADORES*" color={RED} />
      </>
    ),
  },
};

void zs;

export const w6c11: HorrorDef = {
  id: "w6c11",
  audio: T.audio,
  scenes,
  hook: "Llegaron a un lugar llamado Hilltop… y escucharon un nombre: Negan.",
  hookScene: "h",
  hookAt: w("h", "negan"),
  hookSfx: "boom",
  question: "¿Rick hizo bien en aceptar el trato? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 12 👆",
  part: "T6 · CAP 11",
  dyn: true,
};
