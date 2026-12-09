import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Granada, Rifle, Pistola } from "../twd/weapons";
import { C, Card, RED, W, hide, lie, showAt, zs } from "../twd3/kit";
import { Deposito, Negro } from "../twd3/sets4";
import { Alexandria, CasaAlex, IglesiaAdentro } from "./sets6";
import data from "../data/w5c14.audio.json";

const T = tools(data, "w5c14");
const { w, D } = T;

/** Puerta giratoria de vidrio, vista de frente; gira despacio a partir de `spin`. */
const Giratoria = ({ t, spin = 99 }: { t: number; spin?: number }) => {
  const a = t > spin ? Math.min(1, (t - spin) / 1.2) * 45 : 0;
  const k = Math.cos((a * Math.PI) / 180);
  return (
    <W>
      <rect x={180} y={700} width={720} height={1000} fill="#2b3340" stroke="#151820" strokeWidth={10} />
      <rect x={200} y={720} width={680} height={60} fill="#3d4757" />
      <g stroke="#cfe6ff" strokeWidth={8} fill="rgba(170,215,255,0.16)">
        <rect x={540 - 300 * k} y={790} width={300 * k} height={890} />
        <rect x={540} y={790} width={300 * k} height={890} />
      </g>
      <line x1={540} y1={790} x2={540} y2={1680} stroke="#9aa7b8" strokeWidth={14} />
      <path d="M 260 900 L 330 1000 M 760 1200 L 820 1290" stroke="#ffffff" strokeWidth={4} opacity={0.6} />
    </W>
  );
};

const Reja = () => (
  <W>
    <g stroke="#3a3a42" strokeWidth={10}>
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={560 + i * 50} y1={1000} x2={560 + i * 50} y2={1700} />
      ))}
      <line x1={540} y1={1040} x2={980} y2={1040} />
      <line x1={540} y1={1400} x2={980} y2={1400} />
    </g>
  </W>
);

const Panel = () => (
  <W>
    <g transform="translate(700 1500) rotate(-12)">
      <rect x={0} y={0} width={220} height={130} fill="#1d3b6a" stroke="#141418" strokeWidth={6} />
      {[1, 2, 3].map((i) => <line key={i} x1={i * 55} y1={0} x2={i * 55} y2={130} stroke="#7fa6e0" strokeWidth={3} />)}
      <line x1={0} y1={65} x2={220} y2={65} stroke="#7fa6e0" strokeWidth={3} />
    </g>
  </W>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Alexandria t={t} gate={1} />,
    fx: () => <Panel />,
    chars: [
      C("glenn4", "Glenn", 220, [{ t: w("a", "ahora"), walk: 380, dur: 3 }]),
      C("tara", "Tara", 380, [{ t: w("a", "ahora"), walk: 540, dur: 3 }]),
      C("eugene", "Eugene", 540, [{ t: w("a", "ahora"), walk: 700, dur: 3 }]),
      C("aiden", "Aiden", 700, [{ t: 0, expr: "joy" }], { holding: () => <Rifle /> }),
      C("noah", "Noah", 860, [{ t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="☀️ *MISIÓN: PANELES SOLARES*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Deposito t={t} />,
    chars: [
      C("aiden", "Aiden", 320, [{ t: w("b", "dispara") - 0.2, pose: "point", dur: 1.4 }, { t: 0, expr: "joy" }, { t: w("b", "granada"), expr: "surprise" }], { holding: () => <Rifle /> }),
      C("zombi1", "", 760, [{ t: 0, pose: "armsUp", dur: 99 }], { facing: -1, holding: () => <Granada /> }),
    ],
    sfx: [
      { t: w("b", "dispara"), s: "shot", v: 0.8 },
      { t: w("b", "explota"), s: "boom", v: 1 },
    ],
    shake: [[w("b", "explota"), 30, 0.8]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "granada") - 0.2} text="😎 *AIDEN SE HACE EL VALIENTE*" />
        <Card t={t} t0={w("b", "granada") - 0.2} t1={D("b") + 0.2} text="💥 *¡TENÍA UNA GRANADA!*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Deposito t={t} />,
    fx: () => <Reja />,
    chars: [
      C("aiden", "Aiden", 760, [{ t: 0, expr: "sadness" }, { t: 0, pose: "armsUp", dur: 99 }]),
      C("tara", "Tara", 300, [{ ...lie(90), t: 0 }], { y: 1700 }),
      C("glenn4", "Glenn", 500, [{ t: w("c", "glenn"), talk: 1.4 }, { t: 0, expr: "anger" }]),
      C("nicholas", "Nicholas", 160, [{ t: w("c", "nicholas"), walk: -200, run: true, dur: 1.5 }, { t: 0, expr: "surprise" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "glenn") - 0.2} text="⛓️ *AIDEN, ATRAPADO EN LA REJA*" color={RED} />
        <Card t={t} t0={w("c", "glenn") - 0.2} t1={D("c") + 0.2} text="🏃 *NICHOLAS SOLO QUIERE CORRER*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Deposito t={t} />,
    chars: [
      C("eugene", "Eugene", 320, [{ t: w("d", "levanta"), walk: 760, dur: 4 }, { t: w("d", "primera"), expr: "focus" }]),
      C("tara", "", 320, [{ t: 0, alpha: 0 }, { t: w("d", "levanta"), alpha: 1 }, { ...lie(90), t: w("d", "levanta") }, { t: w("d", "levanta"), walk: 760, dur: 4 }], { y: 1250 }),
    ],
    sfx: [{ t: w("d", "valiente"), s: "chime", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "primera") - 0.2} text="🦸 *EUGENE CARGA A TARA*" />
        <Card t={t} t0={w("d", "primera") - 0.2} t1={D("d") + 0.2} text="💪 *EUGENE, VALIENTE*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Deposito t={t} />,
    fx: () => <Reja />,
    chars: [
      C("glenn4", "Glenn", 420, [{ t: 0.3, walk: 600, dur: 1.4 }, { t: w("e", "muere"), walk: 360, dur: 1 }, { t: w("e", "muere"), expr: "sadness" }]),
      C("aiden", "Aiden", 760, [{ t: 0, pose: "armsUp", dur: 99 }, hide(w("e", "muere"))]),
      ...zs(3, 1000, 820, w("e", "muertos"), 1.6, { hideAt: w("e", "muere") + 0.6 }),
    ],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("e", "muere") - 0.05} t1={w("e", "nicholas") - 0.1} />
        <Card t={t} t0={0.2} t1={w("e", "muere") - 0.2} text="🧟 *LOS MUERTOS LLEGAN PRIMERO*" color={RED} />
        <Card t={t} t0={w("e", "nicholas") - 0.1} t1={D("e") + 0.2} text="🐔 *NICHOLAS HUYE COBARDE*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Deposito t={t} />,
    under: ({ t }) => <Giratoria t={t} />,
    chars: [
      C("glenn4", "Glenn", 400, [{ t: 0, expr: "surprise" }]),
      C("noah", "Noah", 540, [{ t: 0, expr: "surprise" }]),
      C("nicholas", "Nicholas", 680, [{ t: 0, expr: "surprise" }], { facing: -1 }),
      ...zs(2, 1080, 900, w("f", "afuera"), 1, {}),
      ...zs(2, -100, 140, w("f", "afuera") + 0.4, 1, {}),
    ],
    sfx: [
      { t: w("f", "golpean"), s: "knock", v: 0.7 },
      { t: w("f", "golpean") + 0.5, s: "knock", v: 0.7 },
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "afuera") - 0.2} text="🚪 *ATRAPADOS EN LA PUERTA GIRATORIA*" />
        <Card t={t} t0={w("f", "afuera") - 0.2} t1={D("f") + 0.2} text="😱 *MUERTOS POR LOS DOS LADOS*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Deposito t={t} />,
    under: ({ t }) => <Giratoria t={t} spin={w("g", "empuja")} />,
    chars: [
      C("nicholas", "Nicholas", 680, [{ t: w("g", "empuja"), walk: 1000, run: true, dur: 1.2 }, { t: 0, expr: "surprise" }], { facing: -1 }),
      C("noah", "Noah", 540, [{ t: w("g", "noah"), expr: "surprise" }, { t: w("g", "glenn"), pose: "point", dur: 99 }], { facing: -1 }),
      C("glenn4", "Glenn", 380, [{ t: w("g", "glenn"), pose: "point", dur: 99 }, { t: 0, expr: "surprise" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "noah") - 0.2} text="😡 *NICHOLAS EMPUJA PARA ESCAPAR*" color={RED} />
        <Card t={t} t0={w("g", "noah") - 0.2} t1={D("g") + 0.2} text="🤝 *GLENN QUIERE AGARRAR A NOAH*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Deposito t={t} />,
    under: ({ t }) => <Giratoria t={t} />,
    chars: [
      C("glenn4", "Glenn", 360, [{ t: 0, expr: "surprise" }, { t: w("h", "glenn", 1), expr: "sadness" }]),
      C("noah", "Noah", 700, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: w("h", "pantalla"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("h", "atrapan") + 0.4} t1={w("h", "glenn", 1) - 0.1} />
        <Card t={t} t0={0.2} t1={w("h", "atrapan") + 0.3} text="💔 *ADIÓS, NOAH*" color={RED} />
        <Card t={t} t0={w("h", "glenn", 1) - 0.1} t1={D("h") + 0.2} text="😢 *GLENN LLORA*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Alexandria t={t} gate={1} />,
    chars: [
      C("glenn4", "Glenn", 200, [{ t: 0.2, walk: 480, run: true, dur: 1.4 }, { t: w("i", "pega"), pose: "point", dur: 0.5 }, { t: 0, expr: "anger" }]),
      C("nicholas", "Nicholas", 640, [{ t: w("i", "pega") + 0.2, rot: -90, dur: 0.3 }, { t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: w("i", "pega"), s: "hit", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "pero") - 0.2} text="👊 *GLENN LO ALCANZA*" />
        <Card t={t} t0={w("i", "pero") - 0.2} t1={D("i") + 0.2} text="😮 *PERO NO LO MATA*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("gabriel", "Gabriel", 360, [{ t: w("j", "dice") - 0.1, talk: 4 }, { t: 0, expr: "surprise" }]),
      C("deanna", "Deanna", 700, [{ t: w("j", "peligroso"), expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "peligroso") - 0.2} text="⛪ *GABRIEL VA CON DEANNA*" />
        <Card t={t} t0={w("j", "peligroso") - 0.2} t1={D("j") + 0.2} text="🗣️ «*NO SON BUENAS PERSONAS*»" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("carol5", "Carol", 380, [{ t: w("k", "marcas"), expr: "surprise" }, { t: w("k", "entiende"), expr: "anger" }]),
      C("sam", "Sam", 680, [{ t: w("k", "sam"), talk: 1.6 }, { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "marcas") - 0.2} text="🔫 «*¿CÓMO CONSIGO UN ARMA?*»" />
        <Card t={t} t0={w("k", "marcas") - 0.2} t1={D("k") + 0.2} text="😠 *PETE LE PEGA A JESSIE*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("carol5", "Carol", 360, [{ t: 0.2, talk: 3 }, { t: 0, expr: "anger" }]),
      C("rick5", "Rick", 680, [{ t: w("l", "entonces") - 0.1, talk: 2 }, { t: w("l", "entonces"), expr: "anger" }], { facing: -1, holding: (t) => (t > w("l", "matarlo") ? <Pistola /> : null) }),
    ],
    sfx: [{ t: w("l", "matarlo"), s: "boom", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "entonces") - 0.2} text="🤫 *CAROL LE CUENTA A RICK*" />
        <Card t={t} t0={w("l", "entonces") - 0.2} t1={D("l") + 0.2} text="😨 «*VOY A TENER QUE MATARLO*»" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Alexandria t={t} dusk gate={1} />,
    chars: [
      C("glenn4", "Glenn", 360, [{ t: 0.2, walk: 440, dur: 1.4 }, { t: w("m", "mira"), talk: 1.6 }, { t: 0, expr: "anger" }]),
      C("nicholas", "Nicholas", 660, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: w("m", "romperse"), s: "rumble", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "alexandria", 1) - 0.2} text="👁️ «*SÉ LO QUE HICISTE*»" color={RED} />
        <Card t={t} t0={w("m", "alexandria", 1) - 0.2} t1={D("m") + 0.2} text="🏘️ *ALEXANDRIA SE ROMPE*" />
      </>
    ),
  },
};

void IglesiaAdentro;
void showAt;

export const w5c14: HorrorDef = {
  id: "w5c14",
  audio: T.audio,
  scenes,
  hook: "Una puerta giratoria… y un cobarde que lo arruinó todo.",
  hookScene: "g",
  hookAt: w("g", "empuja"),
  hookSfx: "boom",
  question: "¿Glenn tendría que haber dejado a Nicholas afuera? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 15 👆",
  part: "T5 · CAP 14",
  dyn: true,
};
