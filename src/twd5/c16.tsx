import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Tumba } from "../twd/sets3";
import { Pistola } from "../twd/weapons";
import { C, Card, RED, W, hide, lie, showAt, zs } from "../twd3/kit";
import { Katana, Negro } from "../twd3/sets4";
import { Alexandria, Baston, CampoAutos, CasaAlex } from "./sets6";
import data from "../data/w5c16.audio.json";

const T = tools(data, "w5c16");
const { w, D } = T;

const Lata = () => (
  <W>
    <g transform="translate(540 1400)">
      <rect x={-50} y={-70} width={100} height={130} rx={10} fill="#b8bcc4" stroke="#141418" strokeWidth={6} />
      <text x={0} y={20} textAnchor="middle" fontSize={80} fontWeight={900} fill="#c0392b">W</text>
    </g>
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("rick5", "Rick", 380, [{ ...lie(90), t: 0 }, { t: 0, expr: "sleep" }, { t: w("a", "despierta"), rot: 0, dur: 0.8 }, { t: w("a", "despierta"), expr: "neutral" }], { y: 1500 }),
      C("michonne", "Michonne", 720, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1, y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🛏️ *RICK SE DESPIERTA*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [
      C("deanna", "Deanna", 380, [{ t: 0.2, talk: 3 }, { t: 0, expr: "focus" }]),
      C("rick5", "Rick", 680, [{ t: w("b", "rick") - 0.1, talk: 1.6 }, { t: 0, expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "rick") - 0.2} text="🗳️ *¿RICK SE QUEDA O SE VA?*" />
        <Card t={t} t0={w("b", "rick") - 0.2} t1={D("b") + 0.2} text="😤 «*NO ME VOY A IR*»" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("nicholas", "Nicholas", 700, [{ t: w("c", "dispara") - 0.3, pose: "point", dur: 1 }, { t: 0, expr: "anger" }, { ...lie(-90), t: w("c", "atrapa") }, { t: w("c", "perdona"), expr: "sadness" }], { facing: -1, holding: (t) => (t < w("c", "atrapa") ? <Pistola /> : null) }),
      C("glenn4", "Glenn", 360, [{ t: w("c", "dispara"), pose: "cower", dur: 2 }, { t: w("c", "dispara"), expr: "surprise" }, { t: w("c", "atrapa"), walk: 560, run: true, dur: 0.6 }, { t: w("c", "atrapa"), expr: "anger" }, { t: w("c", "perdona"), expr: "sadness" }]),
    ],
    sfx: [{ t: w("c", "dispara"), s: "shot", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "glenn", 2) - 0.2} text="🔫 *NICHOLAS LE DISPARA A GLENN*" color={RED} />
        <Card t={t} t0={w("c", "glenn", 2) - 0.2} t1={D("c") + 0.2} text="🤍 *GLENN LO PERDONA*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CampoAutos t={t} />,
    chars: [
      C("daryl3", "Daryl", 200, [{ t: 0.2, walk: 440, dur: 3 }, { t: w("d", "trampa"), expr: "surprise" }]),
      C("aaron", "Aaron", 60, [{ t: 0.2, walk: 280, dur: 3 }, { t: w("d", "trampa"), expr: "surprise" }]),
    ],
    sfx: [{ t: w("d", "trampa"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "llegan") - 0.2} text="🕵️ *SIGUEN AL HOMBRE DEL PONCHO*" />
        <Card t={t} t0={w("d", "llegan") - 0.2} t1={w("d", "trampa") - 0.2} text="🥫 *¿COMIDA GRATIS?*" />
        <Card t={t} t0={w("d", "trampa") - 0.2} t1={D("d") + 0.2} text="🪤 *¡ES UNA TRAMPA!*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <CampoAutos t={t} />,
    fx: ({ t }) => (t < w("e", "autos") ? <Lata /> : null),
    chars: [
      C("daryl3", "Daryl", 420, [{ t: w("e", "autos"), expr: "surprise" }, { t: w("e", "encerrados"), walk: 520, run: true, dur: 0.6 }]),
      C("aaron", "Aaron", 640, [{ t: w("e", "autos"), expr: "surprise" }, { t: w("e", "encerrados"), walk: 560, run: true, dur: 0.6 }], { facing: -1 }),
      ...zs(3, 1100, 820, w("e", "autos"), 2, {}),
      ...zs(2, -100, 220, w("e", "autos") + 0.3, 2, {}),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "autos") - 0.2} text="🔤 *OTRA VEZ LA W*" color={RED} />
        <Card t={t} t0={w("e", "autos") - 0.2} t1={D("e") + 0.2} text="🚗 *ENCERRADOS EN UN AUTO*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <CampoAutos t={t} />,
    chars: [
      C("morgan5", "Morgan", 760, [hide(0), showAt(w("f", "alguien")), { t: w("f", "morgan") - 0.1, expr: "joy" }, { t: w("f", "hola") - 0.1, talk: 3 }], { facing: -1, holding: () => <Baston /> }),
      C("daryl3", "Daryl", 420, [{ t: 0, expr: "surprise" }]),
      C("aaron", "Aaron", 240, [{ t: 0, expr: "surprise" }]),
    ],
    sfx: [{ t: w("f", "abre"), s: "creak", v: 0.7 }, { t: w("f", "morgan"), s: "chime", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "morgan") - 0.2} text="🚪 *ALGUIEN LOS SALVA*" />
        <Card t={t} t0={w("f", "morgan") - 0.2} t1={D("f") + 0.2} text="🦯 *¡ES MORGAN!*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <CampoAutos t={t} />,
    chars: [
      C("morgan5", "Morgan", 540, [{ t: 0.3, pose: "armsUp", dur: 0.5 }, { t: 1.2, pose: "point", dur: 0.5 }, { t: 0, expr: "focus" }, { t: w("g", "dice") - 0.1, talk: 2.6 }, { t: w("g", "dice"), expr: "joy" }], { holding: () => <Baston /> }),
      C("zombi1", "", 760, [{ ...lie(-90), t: 0.6 }], { facing: -1 }),
      C("zombi2", "", 320, [{ ...lie(90), t: 1.5 }]),
    ],
    sfx: [{ t: 0.6, s: "hit", v: 0.7 }, { t: 1.5, s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "dice") - 0.2} text="🥋 *PELEA SIN MATAR*" />
        <Card t={t} t0={w("g", "dice") - 0.2} t1={D("g") + 0.2} text="🕊️ «*TODA VIDA ES PRECIOSA*»" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    fx: () => (
      <W>
        <Tumba x={230} y={1560} />
        <Tumba x={850} y={1560} />
      </W>
    ),
    chars: [
      C("sasha", "Sasha", 480, [{ ...lie(90), t: 0.2 }, { t: 0, expr: "sadness" }, { t: w("h", "decide"), rot: 0, dur: 0.8 }, { t: w("h", "decide"), expr: "focus" }], { y: 1650 }),
      C("gabriel", "Gabriel", 780, [hide(0), showAt(w("h", "gabriel")), { t: w("h", "pide") - 0.1, talk: 1.6 }, { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "gabriel") - 0.2} text="🪦 *SASHA, ENTRE LAS TUMBAS*" />
        <Card t={t} t0={w("h", "gabriel") - 0.2} t1={D("h") + 0.2} text="🤍 *LOS DOS ELIGEN VIVIR*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Alexandria t={t} night gate={1} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0.2, walk: 700, run: true, dur: 2.4 }, { t: 0, expr: "focus" }], { holding: () => <Pistola /> }),
      ...zs(2, 1100, 900, 0.2, 2.4, {}),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "está") - 0.2} text="⏰ *RICK NO LLEGA A LA REUNIÓN*" />
        <Card t={t} t0={w("i", "está") - 0.2} t1={D("i") + 0.2} text="🚪 *GABRIEL DEJÓ LA PUERTA ABIERTA*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [
      C("rick5", "Rick", 540, [{ t: 0.2, walk: 540, dur: 0.1 }, { t: w("j", "tira"), pose: "point", dur: 99 }, { t: w("j", "dice") - 0.1, talk: 3 }, { t: 0, expr: "anger" }]),
      C("zombi3", "", 520, [{ t: 0, alpha: 0.85 }, { ...lie(90), t: w("j", "tira") }], { y: 1250 }),
      C("deanna", "Deanna", 180, [{ t: 0, expr: "surprise" }]),
      C("jessie", "", 880, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: w("j", "tira"), s: "hit", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "dice") - 0.2} text="😳 *RICK LLEGA CON UN MUERTO*" color={RED} />
        <Card t={t} t0={w("j", "dice") - 0.2} t1={D("j") + 0.2} text="⚠️ «*AFUERA, ELLOS VIENEN*»" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [
      C("peteA", "Pete", 700, [{ t: 0.2, walk: 600, dur: 1.4 }, { t: w("k", "grita") - 0.1, talk: 1 }, { t: 0, expr: "anger" }], { facing: -1, holding: () => <Katana /> }),
      C("reg", "Reg", 420, [{ t: 0, expr: "surprise" }]),
      C("deanna", "Deanna", 200, [{ t: 0, expr: "surprise" }]),
    ],
    sfx: [{ t: w("k", "pantalla"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("k", "accidente") - 0.05} t1={D("k") + 0.2} />
        <Card t={t} t0={0.2} t1={w("k", "accidente") - 0.1} text="🍺 *PETE, BORRACHO, CON LA ESPADA*" color={RED} />
        <Card t={t} t0={w("k", "reg") - 0.2} t1={D("k") + 0.2} text="🕯️ *ADIÓS, REG*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [
      C("deanna", "Deanna", 200, [{ t: 0, expr: "sadness" }, { t: w("l", "dice") - 0.1, talk: 1.6 }]),
      C("rick5", "Rick", 460, [{ t: w("l", "dispara") - 0.3, pose: "point", dur: 99 }, { t: 0, expr: "focus" }], { holding: () => <Pistola /> }),
      C("peteA", "Pete", 820, [{ t: 0, expr: "anger" }, hide(w("l", "dispara") + 0.1)], { facing: -1 }),
    ],
    sfx: [{ t: w("l", "dispara"), s: "shot", v: 1 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("l", "dispara") - 0.02} t1={w("l", "dispara") + 0.5} />
        <Card t={t} t0={0.2} t1={w("l", "dispara") - 0.1} text="😶 «*RICK… HACELO*»" color={RED} />
        <Card t={t} t0={w("l", "todos") - 0.2} t1={D("l") + 0.2} text="🤐 *SILENCIO TOTAL*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Alexandria t={t} night gate={1} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, pose: "hold", dur: 99 }, { t: w("m", "rick") - 0.2, expr: "surprise" }], { holding: () => <Pistola /> }),
      C("daryl3", "Daryl", 980, [{ t: 0.2, walk: 820, dur: 1.4 }], { facing: -1 }),
      C("aaron", "Aaron", 1100, [{ t: 0.5, walk: 960, dur: 1.4 }], { facing: -1 }),
      C("morgan5", "Morgan", 1150, [hide(0), showAt(w("m", "morgan")), { t: w("m", "morgan"), walk: 660, dur: 1.6 }, { t: w("m", "rick") - 0.1, talk: 0.8 }, { t: 0, expr: "surprise" }], { facing: -1, holding: () => <Baston /> }),
    ],
    sfx: [{ t: w("m", "rick"), s: "boom", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "morgan", 1) - 0.2} text="🚪 *LLEGAN DARYL, AARON… Y MORGAN*" />
        <Card t={t} t0={w("m", "morgan", 1) - 0.2} t1={D("m") + 0.2} text="😮 «*¿RICK?*»" />
      </>
    ),
  },
};

export const w5c16: HorrorDef = {
  id: "w5c16",
  audio: T.audio,
  scenes,
  hook: "Deanna le dio una orden a Rick… y Rick disparó.",
  hookScene: "l",
  hookAt: w("l", "dispara"),
  hookSfx: "shot",
  question: "¿Rick hizo bien en disparar? SÍ o NO 👇",
  cta: "Sígueme para la TEMPORADA 6 👆",
  part: "T5 · CAP 16",
  dyn: true,
};
