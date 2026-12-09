import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Ballesta, Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, hide, lie, showAt } from "../twd3/kit";
import { Alexandria, Baston, CasaAlex, Hospital, RutaSeca } from "../twd5/sets6";
import { CasaRodante, Nota } from "./sets7";
import data from "../data/w6c15.audio.json";

const T = tools(data, "w6c15");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [C("daryl3", "Daryl", 540, [{ t: w("a", "carta"), pose: "hold", dur: 99 }, { t: 0, expr: "sadness" }], { holding: () => <Nota /> })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={w("a", "carta") - 0.2} text="🚪 *CAROL YA NO ESTÁ*" />
        <Card t={t} t0={w("a", "carta") - 0.2} t1={D("a") + 0.2} text="📝 «*NO PUEDO MATAR MÁS*»" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [
      C("rick5", "Rick", 380, [{ t: 0, expr: "focus" }]),
      C("morgan5", "Morgan", 640, [{ t: w("b", "morgan", 1) - 0.1, talk: 3 }, { t: 0, expr: "focus" }], { facing: -1, holding: () => <Baston /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "morgan", 1) - 0.2} text="🔎 *SALEN A BUSCARLA*" />
        <Card t={t} t0={w("b", "morgan", 1) - 0.2} t1={D("b") + 0.2} text="🤍 «*TENÉS QUE SER MÁS HUMANO*»" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [
      C("carol5", "Carol", 360, [{ t: 0, pose: "cower", dur: w("c", "distraen") }, { t: 0, expr: "surprise" }, { t: w("c", "distraen"), expr: "anger" }, { t: w("c", "vence"), pose: "point", dur: 99 }], { holding: (t) => (t > w("c", "distraen") ? <Rifle /> : null) }),
      C("salv1", "", 640, [{ t: 0, expr: "joy" }, { ...lie(-90), t: w("c", "vence") + 0.2 }], { facing: -1 }),
      C("salv2", "", 820, [{ t: 0, expr: "joy" }, { ...lie(-90), t: w("c", "vence") + 0.5 }], { facing: -1 }),
    ],
    sfx: [{ t: w("c", "vence"), s: "shot", v: 0.8 }, { t: w("c", "vence") + 0.4, s: "shot", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "distraen") - 0.2} text="😨 *CAROL FINGE MIEDO*" />
        <Card t={t} t0={w("c", "distraen") - 0.2} t1={D("c") + 0.2} text="💥 *Y LOS VENCE A TODOS*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [C("carol5", "Carol", 540, [{ t: 0.2, walk: 900, dur: 4 }, { t: 0, expr: "sadness" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "sigue") - 0.2} text="🩹 *CAROL, HERIDA*" />
        <Card t={t} t0={w("d", "sigue") - 0.2} t1={D("d") + 0.2} text="🚶 *YA NO QUIERE VOLVER*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Alexandria t={t} gate={1} />,
    chars: [
      C("daryl3", "Daryl", 200, [{ t: 0.2, walk: -200, run: true, dur: 2 }, { t: 0, expr: "anger" }]),
      C("glenn4", "Glenn", 500, [{ t: w("e", "glenn"), walk: 100, run: true, dur: 1.6 }]),
      C("michonne", "Michonne", 680, [{ t: w("e", "michonne"), walk: 200, run: true, dur: 1.6 }]),
      C("rosita", "Rosita", 860, [{ t: w("e", "rosita"), walk: 300, run: true, dur: 1.6 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "quiere") - 0.2} text="😤 *DARYL VA POR DWIGHT*" color={RED} />
        <Card t={t} t0={w("e", "quiere") - 0.2} t1={D("e") + 0.2} text="🏃 *LOS DEMÁS LO SIGUEN*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Alexandria t={t} gate={1} />,
    chars: [C("rick5", "Rick", 540, [{ t: 0.2, talk: 1.6 }, { t: 0.2, pose: "point", dur: 1.4 }, { t: w("f", "tarde"), expr: "sadness" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "tarde") - 0.2} text="✋ «*NO PODEMOS SALIR TODOS*»" />
        <Card t={t} t0={w("f", "tarde") - 0.2} t1={D("f") + 0.2} text="⏰ *YA ES TARDE*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [
      C("carol5", "Carol", 400, [{ t: 0, pose: "sit", dur: 99 }, { t: w("g", "dice") - 0.1, talk: 1.2 }, { t: 0, expr: "sadness" }], { y: 1640 }),
      C("morgan5", "Morgan", 680, [{ t: w("g", "morgan", 1), expr: "focus" }], { facing: -1, holding: () => <Baston /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "dice") - 0.2} text="🔎 *MORGAN LA ENCUENTRA*" />
        <Card t={t} t0={w("g", "dice") - 0.2} t1={D("g") + 0.2} text="🤍 *Y NO LA DEJA SOLA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("daryl3", "Daryl", 300, [{ t: 0, expr: "focus" }, { t: w("h", "trampa"), expr: "surprise" }]),
      C("dwight", "Dwight", 760, [{ t: 0, expr: "joy" }], { facing: -1, holding: () => <Ballesta /> }),
      C("salv1", "", 980, [hide(0), showAt(w("h", "rodean"))], { facing: -1, holding: () => <Rifle /> }),
      C("salv2", "", 100, [hide(0), showAt(w("h", "rodean") + 0.2)], { holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "trampa") - 0.2} text="🎯 *DARYL ENCUENTRA A DWIGHT*" />
        <Card t={t} t0={w("h", "trampa") - 0.2} t1={D("h") + 0.2} text="😱 *¡ES UNA TRAMPA!*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("dwight", "Dwight", 760, [{ t: w("i", "dispara") - 0.3, pose: "point", dur: 1 }, { t: 0, expr: "anger" }], { facing: -1, holding: () => <Pistola /> }),
      C("daryl3", "Daryl", 360, [{ ...lie(90), t: w("i", "cae") }, { t: w("i", "dispara"), expr: "surprise" }]),
    ],
    sfx: [{ t: w("i", "dispara"), s: "shot", v: 1 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "llevan") - 0.2} text="💥 *DISPARO EN EL HOMBRO*" color={RED} />
        <Card t={t} t0={w("i", "llevan") - 0.2} t1={D("i") + 0.2} text="😨 *SE LOS LLEVAN A LOS CUATRO*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Alexandria t={t} dusk gate={1} />,
    chars: [C("rick5", "Rick", 540, [{ t: 0, expr: "focus" }, { t: w("j", "sabe"), expr: "sadness" }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "rick", 1) - 0.2} text="❓ *DARYL NO APARECE*" />
        <Card t={t} t0={w("j", "rick", 1) - 0.2} t1={D("j") + 0.2} text="😟 *ALGO MALO PASÓ*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Hospital t={t} room />,
    chars: [
      C("maggie6", "Maggie", 420, [{ t: w("k", "desmaya") - 0.2, pose: "cower", dur: 99 }, { t: 0, expr: "sadness" }]),
      C("rick5", "Rick", 720, [{ t: w("k", "desmaya"), walk: 560, run: true, dur: 0.5 }, { t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: w("k", "desmaya"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "algo") - 0.2} text="😰 *MAGGIE SE DESMAYA*" color={RED} />
        <Card t={t} t0={w("k", "algo") - 0.2} t1={D("k") + 0.2} text="🏥 *TIENE QUE IR A HILLTOP*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <CasaRodante t={t} />,
    chars: [
      C("rick5", "Rick", 200, [{ t: 0.2, talk: 1.4 }, { t: 0, expr: "focus" }]),
      C("abraham", "Abraham", 900, [{ t: 0, expr: "focus" }], { facing: -1 }),
      C("carl6", "Carl", 1010, [{ t: 0, expr: "focus" }], { facing: -1 }),
    ],
    sfx: [{ t: w("l", "rodante"), s: "engine", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "rodante") - 0.2} text="🚐 *RICK DECIDE LLEVARLA*" />
        <Card t={t} t0={w("l", "rodante") - 0.2} t1={D("l") + 0.2} text="👥 *CON SU GENTE*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [C("rick5", "Rick", 540, [{ t: 0.2, look: -1 }, { t: 0, expr: "sadness" }])],
    sfx: [{ t: w("m", "peor"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "viaje") - 0.2} text="🏘️ *RICK MIRA PARA ATRÁS*" />
        <Card t={t} t0={w("m", "viaje") - 0.2} t1={D("m") + 0.2} text="⚠️ *EL PEOR VIAJE DE SU VIDA*" color={RED} />
      </>
    ),
  },
};

export const w6c15: HorrorDef = {
  id: "w6c15",
  audio: T.audio,
  scenes,
  hook: "Carol se fue… y Daryl salió a vengarse.",
  hookScene: "h",
  hookAt: w("h", "trampa"),
  hookSfx: "boom",
  question: "¿Daryl hizo bien en salir solo? SÍ o NO 👇",
  cta: "Sígueme para el FINAL de temporada 👆",
  part: "T6 · CAP 15",
  dyn: true,
};
