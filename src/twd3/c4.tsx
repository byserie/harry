import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Ballesta, Cuchillo, Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, hide, lie, showAt, zs } from "./kit";
import { Bebe, Calderas, Celdas, Muleta, Negro, Pasillo, Prision } from "./sets4";
import data from "../data/w3c4.audio.json";

const T = tools(data, "w3c4");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Prision t={t} />,
    chars: [
      C("hershel3", "Hershel", 200, [{ t: 0.3, walk: 520, dur: D("a") - 1 }, { t: 0, expr: "joy" }], { holding: () => <Muleta /> }),
      C("carl3", "Carl", 760, [{ t: w("a", "hershel"), expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🦯 HERSHEL *VUELVE A CAMINAR*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Prision t={t} />,
    chars: [
      C("lori3", "Lori", 300, [{ t: 0, expr: "joy" }]),
      C("rick3", "Rick", 520, [{ t: w("b", "rick"), expr: "joy" }]),
      C("hershel3", "Hershel", 760, [{ t: 0, expr: "joy" }], { facing: -1, holding: () => <Muleta /> }),
      C("andrew", "", 1180, [{ t: 0, expr: "anger" }], { facing: -1, opacity: 0.6 }),
    ],
    sfx: [{ t: w("b", "alguien"), s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "alguien") - 0.2} text="😊 *POR UN MOMENTO*, PAZ" />
        <Card t={t} t0={w("b", "alguien") - 0.2} t1={D("b") + 0.2} text="👀 ALGUIEN *LOS MIRA*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Prision t={t} walkers={1} gateOpen={t > w("c", "deja")} sirena={t > w("c", "alarma")} />,
    chars: [
      C("andrew", "Andrew", 1300, [{ t: 0, expr: "anger" }, { t: w("c", "rompe"), pose: "armsUp", dur: 0.6 }, { t: w("c", "rompe") + 0.8, pose: "armsUp", dur: 0.6 }, { t: w("c", "deja") + 0.4, walk: 1500, dur: 1.2, run: true }], { facing: -1 }),
      ...zs(4, 1600, 1100, w("c", "deja") + 0.6, 3),
    ],
    sfx: [{ t: w("c", "rompe") + 0.2, s: "clank", v: 0.8 }, { t: w("c", "rompe") + 1, s: "clank", v: 0.8 }, { t: w("c", "alarma"), s: "siren", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "rompe") - 0.2} text="😱 ES *ANDREW*. ESTÁ VIVO" color={RED} />
        <Card t={t} t0={w("c", "rompe") - 0.2} t1={w("c", "alarma") - 0.2} text="🔓 *ABRE EL PORTÓN*" />
        <Card t={t} t0={w("c", "alarma") - 0.2} t1={D("c") + 0.2} text="🚨 *Y PRENDE LA ALARMA*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Pasillo t={t} dark={0.5} alarm />,
    chars: [
      C("glenn3", "Glenn", 200, [{ t: 0.4, walk: -300, dur: 1.2, run: true }, { t: 0, expr: "surprise" }], { facing: -1 }),
      C("carol3", "Carol", 420, [{ t: w("d", "grupo"), walk: 1300, dur: 1.4, run: true }, { t: 0, expr: "surprise" }]),
      C("lori3", "Lori", 620, [{ t: w("d", "grupo") + 0.3, walk: 1300, dur: 1.8, run: true }, { t: 0, expr: "surprise" }]),
      ...zs(3, -300, 300, w("d", "muertos"), 3),
    ],
    sfx: [{ t: 0, s: "siren", v: 0.5 }, { t: w("d", "muertos"), s: "roar", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "grupo") - 0.2} text="🚨 *LA SIRENA* NO PARA" color={RED} />
        <Card t={t} t0={w("d", "grupo") - 0.2} t1={D("d") + 0.2} text="🏃 *CADA UNO* POR SU LADO" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Prision t={t} walkers={1} gateOpen sirena />,
    chars: [
      C("rick3", "Rick", 300, [{ t: w("e", "disparan"), pose: "point", dur: 99 }, { t: 0, expr: "anger" }], { holding: () => <Pistola /> }),
      C("daryl3", "Daryl", 140, [{ t: w("e", "disparan"), pose: "point", dur: 99 }], { holding: () => <Ballesta /> }),
      C("glenn3", "Glenn", 460, [{ t: w("e", "disparan"), pose: "point", dur: 99 }, { t: w("e", "demasiados"), expr: "surprise" }], { holding: () => <Rifle /> }),
      ...zs(5, 1500, 760, 0.2, D("e") - 1, { gap: 130 }),
    ],
    sfx: [{ t: w("e", "disparan"), s: "shot", v: 0.6 }, { t: w("e", "disparan") + 0.5, s: "shot", v: 0.6 }, { t: w("e", "muertos") + 0.3, s: "shot", v: 0.6 }, { t: w("e", "alarma"), s: "siren", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "demasiados") - 0.2} text="🔫 *DEFIENDEN EL PORTÓN*" />
        <Card t={t} t0={w("e", "demasiados") - 0.2} t1={D("e") + 0.2} text="🧟 *SON DEMASIADOS*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Pasillo t={t} dark={0.6} alarm />,
    chars: [
      C("carol3", "Carol", 200, [{ t: 0.2, walk: 380, dur: 1, run: true }, { t: 0, expr: "surprise" }]),
      C("tdog", "T-Dog", 120, [{ t: 0.2, walk: 560, dur: 1.2, run: true }, { t: w("f", "muerde"), pose: "surprised", dur: 1.2 }, { t: w("f", "muerde"), expr: "surprise" }, { t: w("f", "sabe"), expr: "sadness" }]),
      C("zpreso", "", 760, [{ t: w("f", "muerde") - 0.4, walk: 660, dur: 0.4 }], { facing: -1 }),
    ],
    sfx: [{ t: w("f", "muerde"), s: "roar", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "muerde") - 0.2} text="🔦 *EL PASILLO OSCURO*" />
        <Negro t={t} t0={w("f", "muerde")} t1={w("f", "muerde") + 0.6} />
        <Card t={t} t0={w("f", "muerde") + 0.4} t1={D("f") + 0.2} text="💔 LO MORDIERON. *ESTÁ PERDIDO*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Pasillo t={t} dark={0.6} alarm />,
    chars: [
      C("carol3", "Carol", 380, [{ t: w("g", "empuja") + 0.2, walk: -200, dur: 1, run: true }, { t: 0, expr: "surprise" }, hide(w("g", "empuja") + 1.4)], { facing: -1 }),
      C("tdog", "T-Dog", 520, [{ t: w("g", "empuja"), pose: "point", dur: 0.6 }, { t: w("g", "vuelta"), face: 1 }, { t: w("g", "sonríe"), face: -1 }, { t: w("g", "sonríe"), expr: "joy" }, { t: w("g", "tira"), walk: 860, dur: 0.6, run: true }, { t: w("g", "tira"), face: 1 }]),
      ...zs(4, 1300, 960, 0, 3, { who: ["zpreso", "zguardia", "zombi1", "zombi3"] }),
    ],
    sfx: [{ t: w("g", "tira") + 0.6, s: "roar", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "sonríe") - 0.2} text="🚪 *SALVA A CAROL*" />
        <Card t={t} t0={w("g", "sonríe") - 0.2} t1={w("g", "tira") + 0.6} text="🙂 *UNA ÚLTIMA SONRISA*" />
        <Negro t={t} t0={w("g", "tira") + 0.6} t1={D("g") + 0.5} />
        <Card t={t} t0={w("g", "tira") + 0.9} t1={D("g") + 0.2} text="🕊️ ADIÓS, *T-DOG*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Calderas t={t} />,
    chars: [
      C("rick3", "Rick", 320, [{ t: 0, expr: "anger" }, { t: w("h", "golpe"), rot: -80, dur: 0.4 }, { t: w("h", "patea") - 0.6, rot: 0, dur: 0.4 }, { t: w("h", "patea"), pose: "armsUp", dur: 0.5 }, { t: w("h", "dispara"), expr: "surprise" }, { t: w("h", "confía"), expr: "focus" }], { holding: (t) => (t < w("h", "golpe") ? <Pistola /> : null) }),
      C("andrew", "Andrew", 520, [{ t: 0, expr: "anger" }, { t: w("h", "tira") - 0.1, pose: "armsUp", dur: 0.5 }, { t: w("h", "patea") + 0.1, move: { x: 860 }, dur: 0.3 }, { t: w("h", "dispara") + 0.15, rot: 90, dur: 0.4 }], { facing: -1 }),
      C("oscar", "Oscar", 1200, [{ t: w("h", "oscar") - 1, walk: 1040, dur: 0.8 }, { t: w("h", "oscar"), pose: "point", dur: 99 }, { t: 0, expr: "focus" }], { facing: -1, holding: (t) => (t > w("h", "oscar") - 0.2 ? <Pistola /> : null) }),
    ],
    sfx: [{ t: w("h", "golpe"), s: "hit", v: 0.8 }, { t: w("h", "patea"), s: "hit", v: 0.8 }, { t: w("h", "dispara"), s: "shot", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "oscar") - 0.2} text="👊 RICK VS *ANDREW*" color={RED} />
        <Negro t={t} t0={w("h", "dispara")} t1={w("h", "dispara") + 0.8} />
        <Card t={t} t0={w("h", "dispara") + 0.5} t1={D("h") + 0.2} text="🤝 RICK *CONFÍA EN OSCAR*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Pasillo t={t} dark={0.6} alarm />,
    chars: [
      C("lori3", "Lori", 420, [{ t: w("i", "dobla"), pose: "cower", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("i", "dobla"), expr: "anger" }]),
      C("maggie", "Maggie", 220, [{ t: w("i", "parto"), expr: "surprise" }, { t: w("i", "maggie"), pose: "hold", dur: 99 }]),
      C("carl3", "Carl", 640, [{ t: w("i", "parto"), expr: "surprise" }], { facing: -1, holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("i", "dobla"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("i", "dobla") - 0.2} t1={w("i", "maggie") - 0.2} text="🤰 *EMPIEZA EL PARTO*" color={RED} />
        <Card t={t} t0={w("i", "maggie") - 0.2} t1={D("i") + 0.2} text="🚪 *EN UN CUARTO OSCURO*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Celdas t={t} dark={0.6} />,
    chars: [
      C("lori3", "Lori", 460, [lie(-90), { t: 0, expr: "sadness" }, { t: w("j", "pide"), talk: 3 }], { y: 1560 }),
      C("maggie", "Maggie", 700, [{ t: 0, expr: "sadness" }, { t: w("j", "abra"), expr: "surprise" }, { t: w("j", "abra"), pose: "surprised", dur: 1 }], { facing: -1 }),
      C("carl3", "Carl", 200, [{ t: 0, expr: "sadness" }]),
    ],
    sfx: [{ t: 0, s: "heartbeat", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "pide") - 0.2} text="😰 *EL BEBÉ NO SALE*" color={RED} />
        <Card t={t} t0={w("j", "pide") - 0.2} t1={D("j") + 0.2} text="💔 «*SALVÁ AL BEBÉ*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Celdas t={t} dark={0.6} />,
    chars: [
      C("lori3", "Lori", 460, [lie(-90), { t: 0, expr: "sadness" }, { t: w("k", "dice"), talk: 4 }], { y: 1560 }),
      C("carl3", "Carl", 300, [{ t: 0, expr: "sadness" }, { t: w("k", "acaricia"), pose: "sad", dur: 99 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "dice") - 0.2} text="🫶 *LA DESPEDIDA*" />
        <Card t={t} t0={w("k", "dice") - 0.2} t1={w("k", "pide") - 0.2} text="«SOS MI *HOMBRECITO*»" />
        <Card t={t} t0={w("k", "pide") - 0.2} t1={D("k") + 0.2} text="🙏 «*NO DEJES QUE VUELVA*»" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Celdas t={t} dark={0.6} />,
    chars: [
      C("maggie", "Maggie", 560, [{ t: 0, expr: "focus" }, { t: w("l", "llanto"), expr: "joy" }, { t: w("l", "llanto"), pose: "hold", dur: 99 }], { facing: -1, holding: (t) => (t < w("l", "cuchillo") + 0.5 ? <Cuchillo /> : t > w("l", "llanto") ? <Bebe /> : null) }),
      C("carl3", "Carl", 260, [{ t: 0, expr: "sadness" }, { t: w("l", "nena"), expr: "surprise" }]),
    ],
    sfx: [{ t: w("l", "llanto"), s: "chime", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "cuchillo") + 0.4} text="😨 *LAS MANOS TEMBLANDO*" />
        <Negro t={t} t0={w("l", "cuchillo") + 0.4} t1={w("l", "llanto")} />
        <Card t={t} t0={w("l", "llanto")} t1={D("l") + 0.2} text="👶 *ES UNA NENA*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Celdas t={t} dark={0.65} />,
    chars: [
      C("lori3", "Lori", 460, [lie(-90), { t: 0, expr: "sleep" }], { y: 1560 }),
      C("maggie", "Maggie", 700, [{ t: 0, expr: "sadness" }, { t: w("m", "vaya") + 0.3, walk: 1300, dur: 1.4 }, hide(w("m", "vaya") + 1.8)], { facing: -1, holding: () => <Bebe /> }),
      C("carl3", "Carl", 260, [{ t: 0, expr: "sadness" }, { t: w("m", "pistola"), pose: "point", dur: 99 }], { holding: (t) => (t > w("m", "pistola") - 0.2 ? <Pistola /> : null) }),
    ],
    sfx: [{ t: w("m", "disparo"), s: "shot", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "carl") - 0.2} text="🕯️ LORI *YA NO RESPIRA*" color={RED} />
        <Card t={t} t0={w("m", "carl") - 0.2} t1={w("m", "disparo") - 0.2} text="😢 CARL, *CON 12 AÑOS*" />
        <Negro t={t} t0={w("m", "disparo") - 0.2} t1={D("m") + 0.5} />
      </>
    ),
  },
  n: {
    bg: ({ t }) => <Prision t={t} />,
    chars: [
      C("rick3", "Rick", -200, [{ t: 0.1, walk: 360, dur: 1.4, run: true }, { t: w("n", "busca"), look: -1 }, { t: w("n", "busca"), expr: "surprise" }, { t: w("n", "cae"), move: { y: 1680 }, dur: 0.4 }, { t: w("n", "cae"), pose: "sad", dur: 99 }, { t: w("n", "cae"), expr: "sadness" }, { t: w("n", "gritando"), talk: 3 }]),
      C("maggie", "Maggie", 620, [{ t: 0, expr: "sadness" }], { facing: -1, holding: () => <Bebe /> }),
      C("carl3", "Carl", 820, [{ t: 0, expr: "neutral" }, showAt(w("n", "carl"))], { facing: -1 }),
    ],
    sfx: [{ t: w("n", "cae"), s: "thunder", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("n", "busca") - 0.2} text="🏃 RICK *LLEGA TARDE*" />
        <Card t={t} t0={w("n", "busca") - 0.2} t1={w("n", "cae") - 0.2} text="❓ ¿DÓNDE ESTÁ *LORI*?" />
        <Card t={t} t0={w("n", "cae") - 0.2} t1={D("n") + 0.2} text="💔 *LORI NO ESTÁ*" color={RED} />
      </>
    ),
  },
};

export const w3c4: HorrorDef = {
  id: "w3c4",
  audio: T.audio,
  scenes,
  hook: "El peor día del grupo… y el NACIMIENTO de Judith.",
  hookScene: "l",
  hookAt: w("l", "llanto"),
  hookSfx: "heartbeat",
  question: "¿El capítulo más triste de la serie? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 5 👆",
  part: "T3 · CAP 4",
  dyn: true,
};
