import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Pistola } from "../twd/weapons";
import { C, Card, RED, hide, lie, showAt, zs } from "../twd3/kit";
import { Negro } from "../twd3/sets4";
import { Alexandria, Baston, CasaAlex } from "../twd5/sets6";
import data from "../data/w6c8.audio.json";

const T = tools(data, "w6c8");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Alexandria t={t} wall={false} />,
    chars: [
      ...zs(5, -250, 300, 0.2, 3, { gap: 120 }),
      C("woodbury1", "", 700, [{ t: w("a", "corre"), walk: 1200, run: true, dur: 1.4 }]),
      C("woodbury2", "", 860, [{ t: w("a", "corre") + 0.2, walk: 1300, run: true, dur: 1.4 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🧟 *LOS MUERTOS ENTRAN*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Alexandria t={t} wall={false} />,
    chars: [
      C("deanna", "Deanna", 460, [{ ...lie(90), t: w("b", "cae") }, { t: w("b", "levanta"), rot: 0, dur: 0.6 }, { t: 0, expr: "surprise" }, { t: w("b", "esconden"), walk: 900, dur: 1.4 }]),
      C("rick5", "Rick", 680, [{ t: w("b", "rick") - 0.2, walk: 560, run: true, dur: 0.6 }, { t: w("b", "esconden"), walk: 1000, dur: 1.4 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "rick") - 0.2} text="🩹 *DEANNA SE LASTIMA*" />
        <Card t={t} t0={w("b", "rick") - 0.2} t1={D("b") + 0.2} text="🏠 *SE ESCONDEN EN LO DE JESSIE*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [
      C("carl6", "Carl", 520, [{ t: 0.2, walk: 680, run: true, dur: 1.4 }, { t: 0, expr: "focus" }]),
      C("ronA", "Ron", 260, [{ t: 0.2, walk: 380, run: true, dur: 1.4 }, { t: w("c", "apunta"), pose: "point", dur: 2 }, { t: w("c", "apunta"), expr: "anger" }], { holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("c", "apunta"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "apunta") - 0.2} text="🏃 *CARL Y RON CORREN*" />
        <Card t={t} t0={w("c", "apunta") - 0.2} t1={D("c") + 0.2} text="😨 *RON LE APUNTA… PERO NO DISPARA*" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("deanna", "Deanna", 420, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640 }),
      C("rick5", "Rick", 700, [{ t: w("d", "mordida"), expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: w("d", "mordida"), s: "heartbeat", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "mordida") - 0.2} text="😟 *NO ES UN CORTE…*" />
        <Card t={t} t0={w("d", "mordida") - 0.2} t1={D("d") + 0.2} text="💔 *ES UNA MORDIDA*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("deanna", "Deanna", 380, [{ t: 0, pose: "sit", dur: 99 }, { t: 0.2, talk: D("e") - 0.6 }, { t: 0, expr: "sadness" }], { y: 1640 }),
      C("michonne", "Michonne", 640, [{ t: 0, expr: "sadness" }], { facing: -1 }),
      C("rick5", "Rick", 860, [{ t: w("e", "rick"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "rick") - 0.2} text="🤝 «*CUIDÁ ALEXANDRIA*»" />
        <Card t={t} t0={w("e", "rick") - 0.2} t1={D("e") + 0.2} text="👶 «*JUDITH ES TUYA*»" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("carol5", "Carol", 360, [{ t: w("f", "carol"), expr: "anger" }, { t: w("f", "pelean"), pose: "armsUp", dur: 1 }]),
      C("morgan5", "Morgan", 640, [{ t: w("f", "frena"), pose: "point", dur: 1 }, { t: 0, expr: "focus" }], { facing: -1, holding: () => <Baston /> }),
      C("lobo", "", 900, [{ t: 0, pose: "sit", dur: 99 }], { facing: -1, y: 1640 }),
    ],
    sfx: [{ t: w("f", "pelean"), s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "frena") - 0.2} text="😠 *CAROL QUIERE TERMINARLO*" color={RED} />
        <Card t={t} t0={w("f", "frena") - 0.2} t1={D("f") + 0.2} text="🥊 *CAROL VS MORGAN*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <CasaAlex t={t} night />,
    chars: [
      C("carol5", "Carol", 360, [{ t: 0.3, pose: "armsUp", dur: 0.5 }, { ...lie(90), t: w("g", "inconsciente") }, { t: w("g", "inconsciente"), expr: "sleep" }]),
      C("morgan5", "Morgan", 620, [{ t: 0.6, pose: "armsUp", dur: 0.5 }, { t: 0, expr: "sadness" }], { facing: -1, holding: () => <Baston /> }),
      C("lobo", "", 900, [{ t: w("g", "escapa"), walk: 760, run: true, dur: 0.6 }, { t: 0, expr: "anger" }], { facing: -1 }),
      C("denise", "Denise", 1000, [hide(0), showAt(w("g", "denise")), { t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.6, s: "hit", v: 0.6 }, { t: w("g", "inconsciente"), s: "hit", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "escapa") - 0.2} text="💫 *MORGAN LA DEJA INCONSCIENTE*" />
        <Card t={t} t0={w("g", "escapa") - 0.2} t1={D("g") + 0.2} text="😱 *EL LOBO TOMA A DENISE*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Alexandria t={t} dusk wall={false} />,
    chars: [
      C("lobo", "Lobo", 400, [{ t: 0.2, walk: 560, dur: 2 }, { t: w("h", "dudar"), expr: "sadness" }]),
      C("denise", "Denise", 560, [{ t: 0.2, walk: 720, dur: 2 }, { t: w("h", "convence") - 0.1, talk: 2 }, { t: 0, expr: "focus" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "convence") - 0.2} text="🚶 *EL LOBO SALE CON DENISE*" />
        <Card t={t} t0={w("h", "convence") - 0.2} t1={D("h") + 0.2} text="🤔 *EL LOBO EMPIEZA A DUDAR*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Alexandria t={t} dusk wall={false} />,
    chars: [
      C("deanna", "Deanna", 420, [{ t: 0.3, pose: "point", dur: 99 }, { t: w("i", "grita") - 0.1, talk: 1 }, { t: 0, expr: "anger" }], { holding: () => <Pistola /> }),
      ...zs(4, 1100, 700, 0.4, 3, {}),
    ],
    sfx: [{ t: 1, s: "shot", v: 0.6 }, { t: 1.8, s: "shot", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("i", "pantalla") - 0.1} t1={D("i") + 0.2} />
        <Card t={t} t0={0.2} t1={w("i", "grita") - 0.2} text="🔫 *DEANNA, SOLA CONTRA TODOS*" color={RED} />
        <Card t={t} t0={w("i", "grita") - 0.2} t1={w("i", "pantalla") - 0.1} text="🕊️ «*¡VIVAN!*»" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CasaAlex t={t} />,
    chars: [
      C("rick5", "Rick", 380, [{ t: 0.2, talk: 2 }, { t: 0.2, pose: "pointUp", dur: 1.4 }, { t: 0, expr: "focus" }]),
      C("carl6", "Carl", 640, [{ t: 0, expr: "surprise" }], { facing: -1 }),
      C("jessie", "Jessie", 860, [{ t: 0, expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "huelen") - 0.2} text="💡 *COMO EN LA PRIMERA TEMPORADA*" />
        <Card t={t} t0={w("j", "huelen") - 0.2} t1={D("j") + 0.2} text="🤢 *OLER COMO ELLOS*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Alexandria t={t} dusk wall={false} />,
    chars: [
      ...["rick5", "carl6", "michonne", "jessie", "sam", "gabriel"].map((who, i) =>
        C(who as "rick5", "", 120 + i * 150, [{ t: 0.3, walk: 260 + i * 150, dur: 6 }, { t: 0, expr: "focus" }])
      ),
      ...zs(3, 1100, 1000, 0.2, 2, {}),
    ],
    sfx: [{ t: 0.4, s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "caminan") - 0.2} text="🤝 *TOMADOS DE LA MANO*" />
        <Card t={t} t0={w("k", "caminan") - 0.2} t1={D("k") + 0.2} text="🤫 *ENTRE LOS MUERTOS*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Alexandria t={t} dusk wall={false} />,
    chars: [
      C("sam", "Sam", 540, [{ t: 0, pose: "cower", dur: 99 }, { t: 0, expr: "surprise" }, { t: w("l", "mamá") - 0.1, talk: 0.6 }]),
      ...zs(2, 1100, 900, 0.2, 2, {}),
      ...zs(2, -100, 160, 0.4, 2, {}),
    ],
    sfx: [{ t: w("l", "tiembla"), s: "heartbeat", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "mamá") - 0.3} text="😰 *SAM SE QUEDA QUIETO*" />
        <Card t={t} t0={w("l", "mamá") - 0.3} t1={D("l") + 0.2} text="🤫 «*MAMÁ*»" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Alexandria t={t} night wall={false} />,
    chars: [C("jessie", "Jessie", 540, [{ t: 0, expr: "surprise" }]), ...zs(3, 1100, 860, w("m", "muertos") - 0.2, 0.8, {})],
    sfx: [{ t: w("m", "muertos"), s: "heartbeat", v: 1 }],
    overlay: ({ t }) => (
      <>
        <Negro t={t} t0={w("m", "capítulo") - 0.1} t1={D("m") + 0.2} />
        <Card t={t} t0={0.2} t1={w("m", "capítulo") - 0.1} text="😱 *LOS MUERTOS SE DAN VUELTA*" color={RED} />
      </>
    ),
  },
};

export const w6c8: HorrorDef = {
  id: "w6c8",
  audio: T.audio,
  scenes,
  hook: "El muro se rompió… y los muertos entraron a Alexandria.",
  hookScene: "a",
  hookAt: w("a", "entran"),
  hookSfx: "boom",
  question: "¿Rick tendría que haberse ido de Alexandria? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 9 👆",
  part: "T6 · CAP 8",
  dyn: true,
};
