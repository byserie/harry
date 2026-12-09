import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Ballesta, Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, W } from "../twd3/kit";
import { Katana, Negro } from "../twd3/sets4";
import { Fogata } from "../twd3/c1";
import { Reloj, Terminus, Vagon, Vias } from "./sets5";
import data from "../data/w4c16.audio.json";

const T = tools(data, "w4c16");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Vias t={t} />,
    chars: [
      C("rick4", "Rick", 260, [{ t: w("a", "ahora"), walk: 460, dur: 4 }], { holding: () => <Pistola /> }),
      C("carl3", "Carl", 420, [{ t: w("a", "ahora"), walk: 620, dur: 4 }]),
      C("michonne", "Michonne", 600, [{ t: w("a", "ahora"), walk: 800, dur: 4 }], { holding: () => <Katana /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🛤️ RICK, CARL Y MICHONNE, *CERCA*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Vias t={t} dusk />,
    chars: [
      C("rick4", "Rick", 380, [{ t: 0.2, talk: 4 }, { t: 0, expr: "sadness" }]),
      C("michonne", "Michonne", 680, [{ t: w("b", "dice") - 0.1, talk: 2 }, { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "michonne", 1) - 0.2} text="💭 RICK *HABLA DE LORI*" />
        <Card t={t} t0={w("b", "michonne", 1) - 0.2} t1={D("b") + 0.2} text="🤍 «*HACÉS LO MEJOR POSIBLE*»" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Vias t={t} night />,
    fx: ({ t }) => <W><g transform="translate(540 1640)"><Fogata t={t} x={0} y={0} /></g></W>,
    chars: [
      C("rick4", "Rick", 300, [{ t: w("c", "apunta"), pose: "cower", dur: 99 }, { t: w("c", "apunta"), expr: "anger" }]),
      C("joe", "Joe", 460, [{ t: w("c", "reclamadores") - 0.3, walk: 420, dur: 0.6 }, { t: w("c", "apunta"), pose: "point", dur: 99 }, { t: 0, expr: "joy" }], { facing: -1, holding: () => <Pistola /> }),
      C("reclamador", "", 760, [{ t: w("c", "reclamadores"), walk: 700, dur: 0.6 }], { facing: -1, holding: () => <Rifle /> }),
      C("daryl3", "Daryl", 940, [{ t: 0, alpha: 0 }, { t: w("c", "daryl") - 0.2, alpha: 1, dur: 0.3 }, { t: 0, expr: "surprise" }], { facing: -1, holding: () => <Ballesta /> }),
    ],
    sfx: [{ t: w("c", "apunta"), s: "clank", v: 0.6 }, { t: w("c", "daryl"), s: "boom", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "daryl") - 0.2} text="🔫 *JOE LE APUNTA A RICK*" color={RED} />
        <Card t={t} t0={w("c", "daryl") - 0.2} t1={D("c") + 0.2} text="😱 *Y ENTRE ELLOS, DARYL*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Vias t={t} night />,
    fx: ({ t }) => <W><g transform="translate(540 1640)"><Fogata t={t} x={0} y={0} /></g></W>,
    chars: [
      C("daryl3", "Daryl", 600, [{ t: 0.2, talk: 3 }, { t: 0.2, pose: "point", dur: 2 }, { t: w("d", "pegan"), pose: "cower", dur: 99 }, { t: w("d", "pegan"), expr: "sadness" }], { facing: -1 }),
      C("reclamador", "", 820, [{ t: w("d", "pegan"), pose: "armsUp", dur: 0.4 }, { t: w("d", "pegan") + 0.6, pose: "armsUp", dur: 0.4 }], { facing: -1 }),
      C("len", "", 380, [{ t: w("d", "pegan") + 0.3, pose: "armsUp", dur: 0.4 }]),
    ],
    sfx: [{ t: w("d", "pegan"), s: "hit", v: 0.7 }, { t: w("d", "pegan") + 0.6, s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "pegan") - 0.2} text="✋ «*RICK ES UN BUEN HOMBRE*»" />
        <Card t={t} t0={w("d", "pegan") - 0.2} t1={D("d") + 0.2} text="👊 *LE PEGAN A DARYL*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Vias t={t} night />,
    fx: ({ t }) => <W><g transform="translate(540 1640)"><Fogata t={t} x={0} y={0} /></g></W>,
    chars: [
      C("carl3", "Carl", 760, [{ t: w("e", "agarra"), pose: "cower", dur: 99 }, { t: 0, expr: "surprise" }], { facing: -1 }),
      C("reclamador", "", 900, [{ t: w("e", "agarra") - 0.3, walk: 840, dur: 0.3 }, { t: w("e", "agarra"), pose: "hold", dur: 99 }], { facing: -1 }),
      C("joe", "Joe", 460, [{ t: w("e", "ríe"), pose: "cheer", dur: 1 }, { t: w("e", "ríe") + 0.4, talk: 3 }, { t: 0, expr: "joy" }], { holding: () => <Pistola /> }),
      C("rick4", "Rick", 240, [{ t: 0, pose: "cower", dur: 99 }, { t: w("e", "enciende"), expr: "anger" }]),
    ],
    sfx: [{ t: w("e", "enciende"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "rick", 1) - 0.2} text="😨 *AGARRAN A CARL*" color={RED} />
        <Card t={t} t0={w("e", "rick", 1) - 0.2} t1={D("e") + 0.2} text="🔥 *ALGO SE LE ENCIENDE*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Vias t={t} night />,
    chars: [
      C("rick4", "Rick", 440, [{ t: w("f", "cabezazo"), pose: "armsUp", dur: 0.4 }, { t: w("f", "ruedan"), pose: "cower", dur: 99 }, { t: 0, expr: "anger" }]),
      C("joe", "Joe", 620, [{ t: w("f", "cabezazo") + 0.2, expr: "surprise" }, { t: w("f", "agarrado"), pose: "hold", dur: 99 }], { facing: -1 }),
    ],
    sfx: [{ t: w("f", "cabezazo"), s: "hit", v: 0.9 }, { t: w("f", "salvaje"), s: "roar", v: 0.4 }],
    shake: [[w("f", "cabezazo"), 0.6, 0.3]],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("f", "salvaje") + 0.2} t1={D("f") + 0.3} />
        <Card t={t} t0={0.2} t1={w("f", "entonces") - 0.2} text="💥 *UN CABEZAZO*" />
        <Card t={t} t0={w("f", "entonces") - 0.2} t1={w("f", "salvaje") + 0.2} text="😳 *ALGO SALVAJE*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Vias t={t} night />,
    chars: [
      C("rick4", "Rick", 420, [{ t: 0, pose: "sad", dur: 99 }, { t: 0, expr: "anger" }]),
      C("michonne", "Michonne", 160, [{ t: w("g", "michonne"), expr: "surprise" }], { holding: () => <Katana /> }),
      C("carl3", "Carl", 700, [{ t: w("g", "carl"), expr: "surprise" }], { facing: -1 }),
      C("daryl3", "Daryl", 880, [{ t: w("g", "daryl"), expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "michonne") - 0.2} text="😶 *LA MIRADA PERDIDA*" color={RED} />
        <Card t={t} t0={w("g", "michonne") - 0.2} t1={D("g") + 0.2} text="👀 *TODOS LO MIRAN*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Vias t={t} night />,
    fx: ({ t }) => <W><g transform="translate(540 1640)"><Fogata t={t} x={0} y={0} /></g></W>,
    chars: [
      C("rick4", "Rick", 380, [{ t: w("h", "dice") - 0.1, talk: 2 }, { t: 0, expr: "sadness" }]),
      C("carl3", "Carl", 660, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1660, facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "dice") - 0.2} text="🌙 *NADIE DUERME*" />
        <Card t={t} t0={w("h", "dice") - 0.2} t1={D("h") + 0.2} text="💔 «*PERDÓN POR LO QUE VISTE*»" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Terminus t={t} />,
    chars: [
      C("rick4", "Rick", 160, [{ t: w("i", "entran"), walk: 300, dur: 1.4 }, { t: 0, expr: "focus" }], { holding: () => <Pistola /> }),
      C("carl3", "Carl", 40, [{ t: w("i", "entran"), walk: 160, dur: 1.4 }]),
      C("mary", "Mary", 760, [{ t: w("i", "ofrece"), pose: "hold", dur: 2 }, { t: w("i", "bienvenidos") - 0.2, talk: 1 }, { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "mary") - 0.2} text="🚪 *ENTRAN POR ATRÁS*" />
        <Card t={t} t0={w("i", "mary") - 0.2} t1={D("i") + 0.2} text="🍖 «*BIENVENIDOS*»" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Terminus t={t} />,
    fx: ({ t }) => (t > w("j", "reloj") && t < w("j", "armadura") ? <W><g transform="translate(760 1300) scale(2.4)"><Reloj /></g></W> : null),
    chars: [
      C("gareth", "", 760, [{ t: 0, expr: "joy" }], { facing: -1 }),
      C("rick4", "Rick", 320, [{ t: w("j", "raras"), expr: "focus" }, { t: w("j", "saca"), pose: "point", dur: 99 }, { t: w("j", "saca"), expr: "anger" }], { holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("j", "reloj"), s: "heartbeat", v: 0.7 }, { t: w("j", "saca"), s: "clank", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "reloj") + 0.6} text="⌚ *EL RELOJ DE HERSHEL*" color={RED} />
        <Card t={t} t0={w("j", "reloj") + 0.6} t1={w("j", "saca") - 0.2} text="🛡️ ARMADURA DE GLENN, *PONCHO DE MAGGIE*" color={RED} />
        <Card t={t} t0={w("j", "saca") - 0.2} t1={D("j") + 0.2} text="🔫 RICK *SACA LA PISTOLA*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Terminus t={t} candles />,
    chars: [
      C("rick4", "Rick", 300, [{ t: 0.2, run: true, walk: 1200, dur: 3 }], { holding: () => <Pistola /> }),
      C("carl3", "Carl", 160, [{ t: 0.3, run: true, walk: 1060, dur: 3 }]),
      C("michonne", "Michonne", 40, [{ t: 0.4, run: true, walk: 940, dur: 3 }], { holding: () => <Katana /> }),
    ],
    sfx: [{ t: 0.2, s: "shot", v: 0.7 }, { t: 0.7, s: "shot", v: 0.7 }, { t: 1.3, s: "shot", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "velas") - 0.2} text="💥 *EMPIEZAN LOS DISPAROS*" color={RED} />
        <Card t={t} t0={w("k", "velas") - 0.2} t1={w("k", "empujan") - 0.2} text="🕯️ «*NUNCA MÁS CONFÍEN*»" />
        <Card t={t} t0={w("k", "empujan") - 0.2} t1={D("k") + 0.2} text="🚃 *HACIA UN VAGÓN*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Vagon t={t} />,
    chars: [
      C("rick4", "Rick", 200, [{ t: 0, expr: "anger" }]),
      C("carl3", "Carl", 330, [{ t: 0, expr: "sadness" }]),
      C("daryl3", "Daryl", 460, [{ t: 0, expr: "focus" }]),
      C("glenn4", "Glenn", 680, [{ t: 0, alpha: 0 }, { t: w("l", "glenn") - 0.2, alpha: 1, dur: 0.3 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("maggie", "Maggie", 820, [{ t: 0, alpha: 0 }, { t: w("l", "maggie") - 0.2, alpha: 1, dur: 0.3 }, { t: 0, expr: "joy" }], { facing: -1 }),
      C("abraham", "Abraham", 960, [{ t: 0, alpha: 0 }, { t: w("l", "abraham") - 0.2, alpha: 1, dur: 0.3 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "solos") - 0.2} text="🔒 *LOS ENCIERRAN*" color={RED} />
        <Card t={t} t0={w("l", "solos") - 0.2} t1={D("l") + 0.2} text="🫂 *¡ESTÁN TODOS!*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Vagon t={t} />,
    chars: [C("rick4", "Rick", 540, [{ t: 0.2, walk: 640, dur: 1 }, { t: w("m", "dice") - 0.1, talk: 4 }, { t: 0, expr: "focus" }])],
    sfx: [{ t: w("m", "continuará"), s: "boom", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "continuará") - 0.2} text="😏 «SE VAN A SENTIR *MUY TONTOS*»" />
        <Card t={t} t0={w("m", "continuará") - 0.2} t1={D("m") + 0.2} text="⏭️ CONTINUARÁ EN LA *TEMPORADA 5*" />
      </>
    ),
  },
};

export const w4c16: HorrorDef = {
  id: "w4c16",
  audio: T.audio,
  scenes,
  hook: "Llegaron a Terminus… y era una trampa.",
  hookScene: "j",
  hookAt: w("j", "reloj"),
  hookSfx: "boom",
  question: "¿El mejor final de temporada? SÍ o NO 👇",
  cta: "Sígueme para la Temporada 5 👆",
  part: "T4 · CAP 16",
  dyn: true,
};
