import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Arroyo, Escuela, Iglesia, Ruta } from "../twd/sets3";
import { Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, lie, zs } from "../twd3/kit";
import { Bebe, Katana } from "../twd3/sets4";
import { Hospital, IglesiaAdentro, Ruinas } from "./sets6";
import data from "../data/w5c7.audio.json";

const T = tools(data, "w5c7");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <IglesiaAdentro t={t} />,
    chars: [
      C("rick4", "Rick", 400, [{ t: w("a", "ahora"), talk: 3 }, { t: 0, expr: "focus" }]),
      C("daryl3", "Daryl", 700, [{ t: 0, expr: "focus" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🗺️ *EL PLAN DE RESCATE*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <IglesiaAdentro t={t} />,
    chars: [
      C("rick4", "Rick", 340, [{ t: 0.2, talk: 2 }, { t: 0, expr: "anger" }]),
      C("tyreese", "Tyreese", 680, [{ t: w("b", "tyreese") - 0.1, talk: 3 }, { t: 0, expr: "focus" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "tyreese") - 0.2} text="💢 RICK *QUIERE ATACAR*" color={RED} />
        <Card t={t} t0={w("b", "tyreese") - 0.2} t1={D("b") + 0.2} text="🤝 TYREESE: *REHENES, SIN SANGRE*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Iglesia t={t} statue={false} />,
    chars: [
      C("michonne", "Michonne", 300, [], { holding: () => <Katana /> }),
      C("carl3", "Carl", 480, [{ t: 0, pose: "hold", dur: 99 }], { holding: () => <Bebe /> }),
      C("gabriel", "Gabriel", 720, [{ t: w("c", "nervioso"), expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "michonne") - 0.2} text="🚗 *VAN A ATLANTA*" />
        <Card t={t} t0={w("c", "michonne") - 0.2} t1={D("c") + 0.2} text="😰 GABRIEL *ESTÁ NERVIOSO*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Ruinas t={t} />,
    chars: [
      C("rick4", "Rick", 200, [{ t: 0, pose: "cower", dur: 99 }, { t: 0, expr: "focus" }], { holding: () => <Rifle /> }),
      C("daryl3", "Daryl", 380, [{ t: 0, pose: "cower", dur: 99 }]),
      C("sasha", "Sasha", 560, [{ t: 0, pose: "cower", dur: 99 }], { holding: () => <Rifle /> }),
      C("noah", "Noah", 760, [{ t: w("d", "noah") - 0.1, talk: 2 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "noah") - 0.2} text="🪤 *PREPARAN UNA TRAMPA*" />
        <Card t={t} t0={w("d", "noah") - 0.2} t1={D("d") + 0.2} text="🗺️ NOAH *CONOCE LA RUTA*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Ruinas t={t} />,
    chars: [
      C("lamson", "Lamson", 520, [{ t: w("e", "atrapan"), pose: "armsUp", dur: 99 }, { t: 0, expr: "surprise" }], { facing: -1 }),
      C("gorman", "", 700, [{ t: w("e", "atrapan"), pose: "armsUp", dur: 99 }], { facing: -1 }),
      C("dawn", "", 880, [{ t: w("e", "escapar"), run: true, walk: 1300, dur: 1 }, { t: w("e", "pelean"), alpha: 1, dur: 0.1 }], { facing: -1 }),
      C("rick4", "Rick", 200, [{ t: w("e", "grita") - 0.1, talk: 1.4 }, { t: w("e", "grita"), pose: "point", dur: 99 }, { t: 0, expr: "anger" }], { holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("e", "pelean"), s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "atrapan") - 0.2} text="🔫 «*¡RÍNDANSE!*»" />
        <Card t={t} t0={w("e", "atrapan") - 0.2} t1={D("e") + 0.2} text="👮 *TRES POLICÍAS ATRAPADOS*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("abraham", "Abraham", 420, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }], { y: 1640 }),
      C("rosita", "Rosita", 680, [{ t: w("f", "pide") - 0.1, talk: 2 }, { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "pide") - 0.2} text="😶 *ABRAHAM NO SE MUEVE*" />
        <Card t={t} t0={w("f", "pide") - 0.2} t1={D("f") + 0.2} text="🙏 «*LEVANTATE*»" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Arroyo t={t} hole={false} />,
    chars: [
      C("glenn4", "Glenn", 360, [{ t: w("g", "pescan"), pose: "hold", dur: 3 }, { t: w("g", "ríen"), expr: "joy" }]),
      C("tara", "Tara", 620, [{ t: w("g", "ríen"), pose: "cheer", dur: 1 }, { t: w("g", "ríen"), expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "pescan") - 0.2} text="💧 *BUSCAN AGUA*" />
        <Card t={t} t0={w("g", "pescan") - 0.2} t1={D("g") + 0.2} text="🎣 *PESCAN Y SE RÍEN*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("eugene", "Eugene", 620, [lie(90), { t: 0, expr: "sleep" }], { y: 1620 }),
      C("abraham", "Abraham", 300, [{ t: 0, pose: "sit", dur: w("h", "levanta") }, { t: w("h", "pide") - 0.1, talk: 3 }, { t: 0, expr: "sadness" }], { y: 1640 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "pide") - 0.2} text="🧍 *ABRAHAM SE LEVANTA*" />
        <Card t={t} t0={w("h", "pide") - 0.2} t1={D("h") + 0.2} text="🙏 «*NO TE MERECÍAS ESTO*»" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("gabriel", "Gabriel", 300, [{ t: w("i", "corre"), run: true, walk: 900, dur: 2 }, { t: w("i", "pincha"), pose: "cower", dur: 1 }, { t: w("i", "pincha"), expr: "sadness" }])],
    sfx: [{ t: w("i", "arranca"), s: "creak", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "corre") - 0.2} text="🕳️ *GABRIEL SE ESCAPA*" />
        <Card t={t} t0={w("i", "corre") - 0.2} t1={D("i") + 0.2} text="🩸 *SE PINCHA CON UN CLAVO*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Escuela t={t} truck={false} />,
    chars: [C("gabriel", "Gabriel", 540, [{ t: w("j", "llora"), pose: "sad", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("j", "perdón") - 0.1, talk: 1.4 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "llora") - 0.2} text="🏫 *LA GENTE QUE DEJÓ AFUERA*" />
        <Card t={t} t0={w("j", "llora") - 0.2} t1={D("j") + 0.2} text="😭 «*PERDÓN*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      ...zs(5, 1400, 760, w("k", "manada") - 0.4, 3),
      C("gabriel", "Gabriel", 500, [{ t: w("k", "encuentran"), run: true, walk: 360, dur: 1 }, { t: 0, expr: "surprise" }]),
      C("michonne", "Michonne", 200, [{ t: w("k", "manada"), expr: "anger" }], { holding: () => <Katana /> }),
      C("carl3", "Carl", 60, [{ t: w("k", "manada"), expr: "surprise" }], { holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("k", "manada"), s: "roar", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "manada") - 0.2} text="🔎 *LO BUSCAN*" />
        <Card t={t} t0={w("k", "manada") - 0.2} t1={D("k") + 0.2} text="🧟 *Y TRAE UNA MANADA*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Ruinas t={t} dusk />,
    chars: [
      C("lamson", "Lamson", 640, [{ t: 0.2, talk: 5 }, { t: 0, expr: "sadness" }], { facing: -1 }),
      C("rick4", "Rick", 340, [{ t: 0, expr: "focus" }], { holding: () => <Pistola /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "problema") - 0.2} text="👮 «*DAWN NO ES MALA*»" />
        <Card t={t} t0={w("l", "problema") - 0.2} t1={D("l") + 0.2} text="😨 «*LOS DEMÁS LE TIENEN MIEDO*»" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Hospital t={t} />,
    chars: [C("beth4", "Beth", 540, [{ t: w("m", "beth"), expr: "focus" }, { t: w("m", "plan"), pose: "hold", dur: 99 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "beth") - 0.2} text="🌅 *MAÑANA ENTRAN*" />
        <Card t={t} t0={w("m", "beth") - 0.2} t1={D("m") + 0.2} text="🧠 BETH *TIENE SU PROPIO PLAN*" />
      </>
    ),
  },
};

export const w5c7: HorrorDef = {
  id: "w5c7",
  audio: T.audio,
  scenes,
  hook: "Tenían que rescatar a Beth… sin una sola bala.",
  hookScene: "e",
  hookAt: w("e", "atrapan"),
  hookSfx: "shot",
  question: "¿El plan de Rick iba a funcionar? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 8 👆",
  part: "T5 · CAP 7",
  dyn: true,
};
