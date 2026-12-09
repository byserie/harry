import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Hacha, Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, W, lie, zs } from "../twd3/kit";
import { Katana, Negro } from "../twd3/sets4";
import { Alexandria, Hospital, RutaSeca } from "../twd5/sets6";
import { Lago, Lanzacohetes } from "./sets7";
import data from "../data/w6c9.audio.json";

const T = tools(data, "w6c9");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Alexandria t={t} night wall={false} />,
    chars: [...zs(3, 1100, 640, 0.3, 1.6, {})],
    sfx: [{ t: w("a", "atrapan"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("a", "pantalla") - 0.1} t1={D("a") + 0.2} />
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={w("a", "pantalla") - 0.1} text="💔 *LOS MUERTOS LO ESCUCHAN*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Alexandria t={t} night wall={false} />,
    chars: [
      C("jessie", "Jessie", 520, [{ t: 0.2, talk: 1 }, { t: 0, expr: "surprise" }, { t: w("b", "atrapan"), pose: "armsUp", dur: 99 }]),
      C("carl6", "Carl", 720, [{ t: 0, expr: "surprise" }], { facing: -1 }),
      C("rick5", "Rick", 300, [{ t: w("b", "soltarla"), walk: 640, run: true, dur: 0.5 }, { t: w("b", "soltarla"), expr: "sadness" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("b", "pero") - 0.1} t1={w("b", "pero") + 0.3} />
        <Card t={t} t0={0.2} t1={w("b", "pero") - 0.1} text="😱 *JESSIE GRITA*" color={RED} />
        <Card t={t} t0={w("b", "rick") - 0.2} t1={D("b") + 0.2} text="💔 *RICK SALVA A CARL*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Alexandria t={t} night wall={false} />,
    chars: [
      C("ronA", "Ron", 640, [{ t: w("c", "saca"), pose: "point", dur: 99 }, { t: 0, expr: "anger" }], { facing: -1, holding: () => <Pistola /> }),
      C("rick5", "Rick", 300, [{ t: 0, expr: "surprise" }]),
      C("michonne", "Michonne", 860, [{ t: w("c", "michonne") - 0.3, walk: 740, run: true, dur: 0.4 }, { t: w("c", "frena"), pose: "armsUp", dur: 0.6 }], { facing: -1, holding: () => <Katana /> }),
    ],
    sfx: [{ t: w("c", "dispara"), s: "shot", v: 1 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "michonne") - 0.2} text="🔫 *RON LE APUNTA A RICK*" color={RED} />
        <Card t={t} t0={w("c", "michonne") - 0.2} t1={D("c") + 0.2} text="⚔️ *MICHONNE LO FRENA… PERO DISPARA*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Alexandria t={t} night wall={false} />,
    chars: [C("carl6", "Carl", 540, [{ t: w("d", "papá") - 0.1, talk: 0.6 }, { t: 0, expr: "surprise" }])],
    sfx: [{ t: w("d", "papá"), s: "heartbeat", v: 1 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("d", "cae") - 0.05} t1={D("d") + 0.2} />
        <Card t={t} t0={0.2} t1={w("d", "cae") - 0.05} text="😢 «*¿PAPÁ?*»" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Hospital t={t} room />,
    chars: [
      C("rick5", "Rick", 300, [{ t: 0, expr: "sadness" }, { t: 0.2, pose: "sad", dur: 99 }]),
      C("carl6", "", 520, [{ ...lie(90), t: 0 }, { t: 0, expr: "sleep" }], { y: 1450 }),
      C("denise", "Denise", 780, [{ t: w("e", "operarlo"), pose: "hold", dur: 99 }, { t: 0, expr: "focus" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "denise") - 0.2} text="🏥 *A LA ENFERMERÍA*" />
        <Card t={t} t0={w("e", "denise") - 0.2} t1={D("e") + 0.2} text="🩺 *DENISE TIENE QUE OPERAR*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [
      C("daryl3", "Daryl", 260, [{ t: 0, expr: "focus" }]),
      C("abraham", "Abraham", 440, [{ t: 0, expr: "anger" }]),
      C("salv1", "", 760, [{ t: w("f", "dicen") - 0.1, talk: 3 }, { t: 0, expr: "joy" }], { facing: -1, holding: () => <Rifle /> }),
      C("salv2", "", 920, [{ t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "negan") - 0.2} text="🏍️ *LOS PARAN EN LA RUTA*" />
        <Card t={t} t0={w("f", "negan") - 0.2} t1={D("f") + 0.2} text="😈 «*TODO ES DE NEGAN*»" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <RutaSeca t={t} />,
    chars: [
      C("daryl3", "Daryl", 300, [{ t: w("g", "saca"), pose: "hold", dur: 99 }, { t: 0, expr: "focus" }], { holding: (t) => (t > w("g", "saca") ? <Lanzacohetes /> : null) }),
      C("salv1", "", 760, [{ t: w("g", "boom"), alpha: 0 }], { facing: -1 }),
      C("salv2", "", 920, [{ t: w("g", "boom"), alpha: 0 }], { facing: -1 }),
    ],
    sfx: [{ t: w("g", "boom"), s: "boom", v: 1 }],
    shake: [[w("g", "boom"), 40, 1]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "boom") - 0.2} text="🚀 *¡UN LANZACOHETES!*" />
        <Card t={t} t0={w("g", "boom") - 0.2} t1={D("g") + 0.2} text="💥 *BOOM*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Alexandria t={t} night wall={false} />,
    chars: [C("rick5", "Rick", 300, [{ t: w("h", "agarra"), walk: 560, dur: 2 }, { t: 0, expr: "anger" }], { holding: (t) => (t > w("h", "agarra") ? <Hacha /> : null) }), ...zs(3, 1100, 800, 0.3, 2, {})],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "agarra") - 0.2} text="😤 *RICK MIRA A LA HORDA*" />
        <Card t={t} t0={w("h", "agarra") - 0.2} t1={D("h") + 0.2} text="🪓 *Y SALE SOLO A PELEAR*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Alexandria t={t} night wall={false} />,
    chars: [
      C("rick5", "Rick", 540, [{ t: 0.3, pose: "armsUp", dur: 0.6 }, { t: 0, expr: "anger" }], { holding: () => <Hacha /> }),
      C("spencer", "Spencer", 340, [hide0(0), show0(w("i", "uno"))]),
      C("gabriel", "Gabriel", 180, [hide0(0), show0(w("i", "uno") + 0.5)]),
      C("woodbury1", "", 760, [hide0(0), show0(w("i", "tenían"))], { facing: -1 }),
      C("woodbury2", "", 920, [hide0(0), show0(w("i", "nunca"))], { facing: -1 }),
    ],
    sfx: [{ t: w("i", "salen"), s: "cheer", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "tenían") - 0.2} text="🔥 *TODOS SALEN A PELEAR*" />
        <Card t={t} t0={w("i", "tenían") - 0.2} t1={D("i") + 0.2} text="💪 *HASTA LOS QUE TENÍAN MIEDO*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Alexandria t={t} night />,
    chars: [
      C("glenn4", "Glenn", 440, [{ t: 0, expr: "surprise" }, { t: w("j", "llegan"), expr: "joy" }]),
      C("enid", "Enid", 600, [{ t: 0, expr: "surprise" }]),
      C("sasha", "Sasha", 1000, [{ t: w("j", "llegan"), walk: 780, run: true, dur: 0.8 }], { facing: -1, holding: () => <Rifle /> }),
      C("abraham", "Abraham", 1080, [{ t: w("j", "llegan") + 0.2, walk: 920, run: true, dur: 0.8 }], { facing: -1 }),
      ...zs(2, -100, 220, 0.2, 2, { hideAt: w("j", "salvan") }),
    ],
    sfx: [{ t: w("j", "salvan"), s: "shot", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "llegan") - 0.2} text="😨 *GLENN Y ENID, RODEADOS*" color={RED} />
        <Card t={t} t0={w("j", "llegan") - 0.2} t1={D("j") + 0.2} text="🙌 *SASHA Y ABRAHAM LOS SALVAN*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Lago t={t} fire={t > w("k", "prende") ? Math.min(1, (t - w("k", "prende")) / 0.8) : 0} />,
    chars: [C("daryl3", "Daryl", 300, [{ t: w("k", "prende") - 0.4, pose: "point", dur: 1 }, { t: 0, expr: "focus" }]), ...zs(3, 1100, 780, w("k", "luz"), 3, {})],
    sfx: [{ t: w("k", "prende"), s: "fire", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "muertos") - 0.2} text="🔥 *DARYL PRENDE FUEGO EL LAGO*" />
        <Card t={t} t0={w("k", "muertos") - 0.2} t1={D("k") + 0.2} text="🧟 *VAN HACIA LA LUZ*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Alexandria t={t} dusk wall={false} />,
    chars: [
      C("rick5", "Rick", 300, [{ t: w("l", "ganaron"), pose: "cheer", dur: 1.4 }, { t: 0, expr: "joy" }]),
      C("michonne", "Michonne", 520, [{ t: w("l", "ganaron"), pose: "cheer", dur: 1.4 }, { t: 0, expr: "joy" }]),
      C("glenn4", "Glenn", 740, [{ t: w("l", "ganaron"), pose: "cheer", dur: 1.4 }, { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: w("l", "ganaron"), s: "cheer", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "están") - 0.2} text="🌅 *TODA LA NOCHE PELEANDO*" />
        <Card t={t} t0={w("l", "están") - 0.2} t1={D("l") + 0.2} text="🏆 *¡GANARON!*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Hospital t={t} room />,
    chars: [
      C("carl6", "Carl", 540, [{ ...lie(90), t: 0 }, { t: 0, expr: "sleep" }, { t: w("m", "despierta"), expr: "neutral" }], { y: 1450 }),
      C("rick5", "Rick", 820, [{ t: 0, pose: "sit", dur: 99 }, { t: w("m", "dice") - 0.1, talk: 2.4 }, { t: 0, expr: "joy" }], { facing: -1, y: 1640 }),
    ],
    sfx: [{ t: w("m", "aprieta"), s: "chime", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "dice") - 0.2} text="🥹 *CARL SE DESPIERTA*" />
        <Card t={t} t0={w("m", "dice") - 0.2} t1={D("m") + 0.2} text="🌍 «*EL NUEVO MUNDO*»" />
      </>
    ),
  },
};

function hide0(t: number) {
  return { t, show: false } as const;
}
function show0(t: number) {
  return { t, show: true } as const;
}
void W;

export const w6c9: HorrorDef = {
  id: "w6c9",
  audio: T.audio,
  scenes,
  hook: "Caminaban entre los muertos… y un nene dijo «mamá».",
  hookScene: "d",
  hookAt: w("d", "papá"),
  hookSfx: "boom",
  question: "¿Es el capítulo más fuerte de la serie? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 10 👆",
  part: "T6 · CAP 9",
  dyn: true,
};
