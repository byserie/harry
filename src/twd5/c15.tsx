import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Pistola } from "../twd/weapons";
import { C, Card, RED, W, hide, lie, showAt, zs } from "../twd3/kit";
import { Katana } from "../twd3/sets4";
import { Alexandria, CasaAlex } from "./sets6";
import data from "../data/w5c15.audio.json";

const T = tools(data, "w5c15");
const { w, D } = T;

/** Vidrio que estalla en `t0`. */
const Vidrio = ({ t, t0 }: { t: number; t0: number }) => {
  const k = Math.max(0, Math.min(1, (t - t0) / 0.6));
  return (
    <W>
      {t < t0 ? (
        <rect x={380} y={900} width={320} height={420} fill="rgba(170,215,255,0.22)" stroke="#e8f3ff" strokeWidth={8} />
      ) : (
        Array.from({ length: 14 }, (_, i) => {
          const a = (i / 14) * Math.PI * 2;
          return (
            <polygon
              key={i}
              points="0,0 26,6 10,30"
              fill="rgba(200,230,255,0.7)"
              transform={`translate(${540 + Math.cos(a) * 260 * k} ${1110 + Math.sin(a) * 200 * k + 300 * k * k}) rotate(${i * 40 + k * 200})`}
              opacity={1 - k * 0.7}
            />
          );
        })
      )}
    </W>
  );
};

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("deanna", "Deanna", 380, [{ t: 0, pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("a", "pide") - 0.1, talk: 2 }]),
      C("rick5", "Rick", 680, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🕯️ *DEANNA LLORA A AIDEN*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("glenn4", "Glenn", 360, [{ t: 0.2, talk: 2.4 }, { t: 0, expr: "anger" }]),
      C("deanna", "Deanna", 680, [{ t: w("b", "deanna", 1), pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "deanna", 1) - 0.2} text="🐍 *NICHOLAS LOS TRAICIONÓ*" color={RED} />
        <Card t={t} t0={w("b", "deanna", 1) - 0.2} t1={D("b") + 0.2} text="😔 *SU GENTE NO SABE SOBREVIVIR*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("rick5", "Rick", 380, [{ t: 0.2, talk: 3 }, { t: 0, expr: "focus" }]),
      C("jessie", "Jessie", 680, [{ t: 0, expr: "surprise" }, { t: w("c", "acepta"), expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "jessie", 1) - 0.2} text="🤫 «*SÉ LO DE PETE*»" />
        <Card t={t} t0={w("c", "jessie", 1) - 0.2} t1={D("c") + 0.2} text="😟 *JESSIE TIENE MIEDO… Y ACEPTA*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("michonne", "Michonne", 380, [{ t: 0.2, talk: 2.4 }, { t: 0.2, pose: "point", dur: 1.4 }, { t: 0, expr: "anger" }]),
      C("rick5", "Rick", 680, [{ t: w("d", "rick") - 0.1, talk: 2.4 }, { t: 0, expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "rick") - 0.2} text="✋ «*HAY REGLAS ACÁ*»" />
        <Card t={t} t0={w("d", "rick") - 0.2} t1={D("d") + 0.2} text="😤 «*LAS REGLAS NO SIRVEN*»" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("carl3", "Carl", 260, [{ t: 0.2, walk: 360, dur: 1.4 }, { t: w("e", "carl", 1), expr: "focus" }]),
      C("enid", "Enid", 420, [{ t: 0.2, walk: 520, dur: 1.4 }, { t: w("e", "ven"), expr: "surprise" }]),
      ...zs(2, 1100, 820, w("e", "ven"), 2.6, { gap: 180 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "frente") - 0.2} text="🌲 *CARL Y ENID, AFUERA DEL MURO*" />
        <Card t={t} t0={w("e", "frente") - 0.2} t1={D("e") + 0.2} text="🔤 *UNA W EN LA FRENTE*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("sasha", "Sasha", 380, [{ t: w("f", "sasha", 1), pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("f", "ya") - 0.1, talk: 1.6 }]),
      C("michonne", "Michonne", 640, [{ t: 0, expr: "sadness" }], { facing: -1, holding: () => <Katana /> }),
      C("rosita", "Rosita", 820, [{ t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "ya") - 0.2} text="🏹 *SASHA CAZA SOLA*" />
        <Card t={t} t0={w("f", "ya") - 0.2} t1={D("f") + 0.2} text="💔 «*YA NO SÉ ESTAR VIVA*»" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <CasaAlex t={t} />,
    fx: ({ t }) => <Vidrio t={t} t0={w("g", "atraviesan")} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: w("g", "explota"), walk: 470, run: true, dur: 0.6 }, { t: w("g", "explota"), expr: "anger" }, { t: w("g", "ruedan"), rot: 20, dur: 0.4 }]),
      C("peteA", "Pete", 620, [{ t: 0, pose: "angry", dur: w("g", "explota") }, { t: 0, expr: "anger" }, { t: w("g", "ruedan"), rot: -20, dur: 0.4 }], { facing: -1 }),
    ],
    sfx: [
      { t: w("g", "pelean"), s: "hit", v: 0.8 },
      { t: w("g", "atraviesan"), s: "clank", v: 1 },
      { t: w("g", "golpeándose"), s: "hit", v: 0.7 },
    ],
    shake: [[w("g", "atraviesan"), 24, 0.6]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "atraviesan") - 0.2} text="💢 *RICK EXPLOTA*" color={RED} />
        <Card t={t} t0={w("g", "atraviesan") - 0.2} t1={D("g") + 0.2} text="🪟 *¡A TRAVÉS DEL VIDRIO!*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("peteA", "Pete", 560, [{ ...lie(90), t: 0 }], { y: 1700 }),
      C("rick5", "Rick", 520, [{ t: 0, expr: "anger" }, { t: w("h", "saca"), pose: "point", dur: 99 }], { holding: (t) => (t > w("h", "saca") ? <Pistola /> : null) }),
      C("deanna", "Deanna", 200, [{ t: w("h", "grita") - 0.1, talk: 1.4 }, { t: 0, expr: "surprise" }]),
      C("aaron", "", 860, [{ t: 0, expr: "surprise" }], { facing: -1 }),
      C("woodbury1", "", 980, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "grita") - 0.2} text="👀 *TODO ALEXANDRIA MIRA*" />
        <Card t={t} t0={w("h", "grita") - 0.2} t1={D("h") + 0.2} text="🔫 *RICK APUNTA A TODOS*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("rick5", "Rick", 540, [{ t: 0.2, talk: D("i") - 0.4 }, { t: 0, expr: "anger" }, { t: 0.3, pose: "point", dur: 99 }], { holding: () => <Pistola /> })],
    sfx: [{ t: w("i", "cambiar"), s: "boom", v: 0.6 }],
    shake: [[w("i", "cambiar"), 14, 0.5]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "van") - 0.2} text="😡 «*NO SOBREVIVIRÍAN NI UN DÍA*»" color={RED} />
        <Card t={t} t0={w("i", "van") - 0.2} t1={D("i") + 0.2} text="📢 «*¡VAN A TENER QUE CAMBIAR!*»" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("carl3", "Carl", 220, [{ t: 0, expr: "sadness" }]),
      C("jessie", "Jessie", 400, [{ t: 0, expr: "surprise" }]),
      C("deanna", "Deanna", 580, [{ t: 0, expr: "surprise" }]),
      C("gabriel", "Gabriel", 820, [{ t: w("j", "gabriel"), pose: "crossed", dur: 99 }, { t: w("j", "dice") - 0.1, talk: 1.2 }, { t: 0, expr: "focus" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "gabriel") - 0.2} text="😨 *TODOS LO MIRAN CON MIEDO*" />
        <Card t={t} t0={w("j", "gabriel") - 0.2} t1={D("j") + 0.2} text="⛪ «*SE LOS DIJE*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("rick5", "Rick", 540, [{ t: 0, expr: "anger" }, { ...lie(90), t: w("k", "cae") }, { t: w("k", "cae"), expr: "sleep" }], { holding: (t) => (t < w("k", "cae") ? <Pistola /> : null) }),
      C("michonne", "Michonne", 820, [hide(0), showAt(w("k", "michonne")), { t: w("k", "michonne"), walk: 680, dur: 0.8 }, { t: w("k", "pega"), pose: "armsUp", dur: 0.6 }, { t: 0, expr: "focus" }], { facing: -1 }),
    ],
    sfx: [{ t: w("k", "pega"), s: "hit", v: 1 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "pega") - 0.2} text="⚔️ *MICHONNE, POR DETRÁS*" />
        <Card t={t} t0={w("k", "pega") - 0.2} t1={D("k") + 0.2} text="💫 *RICK, DESMAYADO*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [
      C("rick5", "Rick", 700, [{ ...lie(90), t: 0 }, { t: 0, expr: "sleep" }], { y: 1700 }),
      C("deanna", "Deanna", 360, [{ t: w("l", "dice") - 0.1, talk: 2.4 }, { t: 0, expr: "sadness" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "dice") - 0.2} text="😶 *RICK, EN EL PISO*" />
        <Card t={t} t0={w("l", "dice") - 0.2} t1={D("l") + 0.2} text="⚖️ «*TENEMOS QUE DECIDIR*»" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Alexandria t={t} dusk gate={1} />,
    chars: [...zs(1, -80, 300, w("m", "muerto"), 3, {})],
    sfx: [{ t: w("m", "alguien"), s: "creak", v: 0.7 }, { t: w("m", "preparada"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "alguien") - 0.2} text="🧟 *UN MUERTO ENTRA*" color={RED} />
        <Card t={t} t0={w("m", "alguien") - 0.2} t1={D("m") + 0.2} text="🚪 *¿QUIÉN DEJÓ LA PUERTA ABIERTA?*" color={RED} />
      </>
    ),
  },
};

export const w5c15: HorrorDef = {
  id: "w5c15",
  audio: T.audio,
  scenes,
  hook: "Rick perdió la cabeza… frente a todo Alexandria.",
  hookScene: "i",
  hookAt: w("i", "cambiar"),
  hookSfx: "boom",
  question: "¿Rick tenía razón? SÍ o NO 👇",
  cta: "Sígueme para el FINAL de temporada 👆",
  part: "T5 · CAP 15",
  dyn: true,
};
