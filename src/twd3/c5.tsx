import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Ballesta, Cuchillo, Hacha, Pala } from "../twd/weapons";
import { C, Card, RED, hide, lie } from "./kit";
import { Antorcha, Arena, Bebe, Calderas, Celdas, Deposito, Guarderia, Katana, Mamadera, Negro, Pasillo, Prision, Telefono, Woodbury } from "./sets4";
import data from "../data/w3c5.audio.json";

const T = tools(data, "w3c5");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Prision t={t} />,
    chars: [
      C("rick3", "Rick", 480, [{ t: 0, expr: "neutral" }, { t: w("a", "shock"), expr: "sadness" }, { t: w("a", "shock"), pose: "sad", dur: 99 }]),
      C("daryl3", "Daryl", 200, [{ t: w("a", "shock"), expr: "sadness" }], { holding: () => <Ballesta /> }),
      C("glenn3", "Glenn", 760, [{ t: w("a", "shock"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="😶 RICK, *EN SHOCK*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Prision t={t} />,
    chars: [
      C("rick3", "Rick", 460, [{ t: 0, expr: "anger" }, { t: w("b", "entra"), walk: 1300, dur: 2.4 }, hide(w("b", "entra") + 2.5)], { holding: () => <Hacha /> }),
      C("daryl3", "Daryl", 160, [{ t: w("b", "grita"), talk: 1.6 }, { t: w("b", "grita"), pose: "point", dur: 1.6 }, { t: w("b", "vuelta"), expr: "sadness" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "daryl") - 0.2} text="🪓 *SOLO, A LOS TÚNELES*" color={RED} />
        <Card t={t} t0={w("b", "daryl") - 0.2} t1={D("b") + 0.2} text="🙉 *NO ESCUCHA A NADIE*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Pasillo t={t} dark={0.55} />,
    chars: [
      C("rick3", "Rick", 100, [{ t: 0, expr: "anger" }, { t: 0.4, walk: 700, dur: D("c") - 2 }, { t: 1.2, pose: "armsUp", dur: 0.4 }, { t: 3, pose: "armsUp", dur: 0.4 }, { t: w("c", "encuentra", 1), expr: "surprise" }], { holding: () => <Hacha /> }),
      C("zombi1", "", 360, [{ t: 1.4, rot: 90, dur: 0.4 }], { facing: -1 }),
      C("zpreso", "", 600, [{ t: 3.2, rot: 90, dur: 0.4 }], { facing: -1 }),
      C("zguardia", "", 940, [lie(90), { t: 0, expr: "sleep" }], { y: 1560 }),
    ],
    sfx: [{ t: 1.4, s: "hit", v: 0.7 }, { t: 3.2, s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "busca") - 0.2} text="😠 *UNO TRAS OTRO*" color={RED} />
        <Card t={t} t0={w("c", "busca") - 0.2} t1={w("c", "encuentra", 1) - 0.2} text="🔦 BUSCA *A LORI*" />
        <Card t={t} t0={w("c", "encuentra", 1) - 0.2} t1={D("c") + 0.2} text="😨 *SOLO UN MUERTO*…" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Pasillo t={t} dark={0.65} />,
    chars: [
      C("rick3", "Rick", 520, [{ t: 0, expr: "surprise" }, { t: w("d", "clava") - 0.3, expr: "anger" }, { t: w("d", "clava"), pose: "armsUp", dur: 0.4 }, { t: w("d", "clava") + 0.7, pose: "armsUp", dur: 0.4 }, { t: w("d", "gritando"), pose: "armsUp", dur: 0.4 }, { t: w("d", "fuerzas"), pose: "sad", dur: 99 }, { t: w("d", "fuerzas"), expr: "sadness" }], { holding: () => <Cuchillo /> }),
      C("zguardia", "", 760, [lie(90), { t: 0, expr: "sleep" }], { y: 1560 }),
    ],
    sfx: [{ t: w("d", "clava") + 0.2, s: "hit", v: 0.6 }, { t: w("d", "clava") + 0.9, s: "hit", v: 0.6 }, { t: w("d", "gritando") + 0.2, s: "hit", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "clava") - 0.2} text="💔 *ENTIENDE LO QUE PASÓ*" />
        <Negro t={t} t0={w("d", "clava") + 0.4} t1={w("d", "clava") + 1.6} />
        <Card t={t} t0={w("d", "fuerzas") - 0.2} t1={D("d") + 0.2} text="😭 *SIN FUERZAS*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("beth", "Beth", 420, [{ t: 0, expr: "sadness" }, { t: 0, pose: "hold", dur: 99 }], { holding: () => <Bebe /> }),
      C("daryl3", "Daryl", 160, [{ t: w("e", "daryl"), expr: "focus" }], { holding: () => <Ballesta /> }),
      C("maggie", "Maggie", 700, [{ t: w("e", "leche"), expr: "sadness" }, { t: w("e", "salen"), walk: 1300, dur: 2 }], { facing: -1 }),
    ],
    sfx: [{ t: 0.2, s: "heartbeat", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "noche") + 0.2} text="🍼 *NO HAY LECHE*" color={RED} />
        <Card t={t} t0={w("e", "noche") + 0.2} t1={D("e") + 0.2} text="🚗 DARYL Y MAGGIE *SALEN*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Guarderia t={t} />,
    chars: [
      C("daryl3", "Daryl", 240, [{ t: w("f", "muerto") - 0.2, pose: "point", dur: 1.4 }, { t: 0, expr: "focus" }], { holding: () => <Ballesta /> }),
      C("maggie", "Maggie", 80, [{ t: w("f", "encuentran"), pose: "hold", dur: 99 }, { t: w("f", "encuentran"), expr: "joy" }], { holding: (t) => (t > w("f", "encuentran") ? <Mamadera /> : null) }),
      C("zombi2", "", 900, [hide(0), { t: w("f", "muerto") - 0.5, show: true }, { t: w("f", "muerto") - 0.5, walk: 760, dur: 0.6 }, { t: w("f", "baja"), rot: 90, dur: 0.4 }], { facing: -1 }),
    ],
    sfx: [{ t: w("f", "muerto") - 0.5, s: "creak", v: 0.6 }, { t: w("f", "baja"), s: "arrow", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "muerto") - 0.3} text="🧸 *UNA GUARDERÍA VACÍA*" />
        <Card t={t} t0={w("f", "muerto") - 0.3} t1={w("f", "encuentran") - 0.2} text="🎯 *UN DISPARO*" color={RED} />
        <Card t={t} t0={w("f", "encuentran") - 0.2} t1={D("f") + 0.2} text="🍼 *¡LECHE EN POLVO!*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("daryl3", "Daryl", 440, [{ t: 0, expr: "focus" }, { t: w("g", "agarra"), pose: "hold", dur: 99 }, { t: w("g", "sonríe"), expr: "joy" }], { holding: (t) => (t > w("g", "agarra") ? <Bebe /> : null) }),
      C("beth", "Beth", 700, [{ t: 0.2, pose: "hold", dur: w("g", "agarra") - 0.2 }, { t: w("g", "calma"), expr: "joy" }], { facing: -1, holding: (t) => (t < w("g", "agarra") ? <Bebe /> : null) }),
      C("carl3", "Carl", 180, [{ t: w("g", "sonríe"), expr: "joy" }]),
    ],
    sfx: [{ t: w("g", "calma"), s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "calma") - 0.2} text="🍼 DARYL *LE DA LA MAMADERA*" />
        <Card t={t} t0={w("g", "calma") - 0.2} t1={D("g") + 0.2} text="😊 *DARYL SONRÍE*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("daryl3", "Daryl", 440, [{ t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "joy" }, { t: 0.2, talk: 2.6 }], { holding: () => <Bebe /> }),
      C("carl3", "Carl", 200, [{ t: w("h", "carl"), expr: "joy" }]),
      C("glenn3", "Glenn", 700, [{ t: w("h", "ríen"), expr: "joy" }], { facing: -1 }),
      C("hershel3", "Hershel", 880, [{ t: w("h", "ríen"), expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: w("h", "ríen"), s: "cheer", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "ríen") - 0.2} text="💪 «*PEQUEÑA PATEA TRASEROS*»" />
        <Card t={t} t0={w("h", "nena") - 0.2} t1={D("h") + 0.2} text="❓ *TODAVÍA SIN NOMBRE*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Prision t={t} dusk />,
    chars: [
      C("glenn3", "Glenn", 360, [{ t: 0.3, pose: "armsUp", dur: 0.5 }, { t: 1.3, pose: "armsUp", dur: 0.5 }, { t: 2.3, pose: "armsUp", dur: 0.5 }, { t: 0, expr: "sadness" }], { holding: () => <Pala /> }),
      C("daryl3", "Daryl", 760, [{ t: 0, expr: "sadness" }, { t: w("i", "cuchillo"), pose: "hold", dur: 2 }], { facing: -1, holding: (t) => (t > w("i", "encuentra") ? <Cuchillo /> : null) }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "creen") - 0.2} text="⚰️ *TRES TUMBAS*" />
        <Card t={t} t0={w("i", "creen") - 0.2} t1={D("i") + 0.2} text="🔪 EL CUCHILLO *DE CAROL*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Deposito t={t} door={t > w("j", "entra") ? 1 : 0} />,
    chars: [
      C("michonne", "Michonne", 100, [{ t: w("j", "entra"), walk: 420, dur: 1.4 }, { t: w("j", "encuentra"), pose: "hold", dur: 99 }, { t: w("j", "descubre"), expr: "surprise" }, { t: 0, expr: "focus" }], { holding: (t) => (t > w("j", "encuentra") ? <Katana /> : null) }),
      C("zombi3", "", 780, [{ t: 0, expr: "anger" }], { facing: -1 }),
      C("zombi4", "", 960, [], { facing: -1 }),
    ],
    sfx: [{ t: w("j", "desenvaina"), s: "whoosh", v: 0.7 }, { t: w("j", "descubre"), s: "roar", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "encuentra") - 0.2} text="🌙 *DE NOCHE*, AL DEPÓSITO" />
        <Card t={t} t0={w("j", "encuentra") - 0.2} t1={w("j", "descubre") - 0.2} text="⚔️ *RECUPERA SU ESPADA*" />
        <Card t={t} t0={w("j", "descubre") - 0.2} t1={D("j") + 0.2} text="🧟 *MUERTOS EN JAULAS*" color={RED} />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Arena t={t} />,
    chars: [
      C("merle3", "Merle", 140, [{ t: w("k", "ríe") - 0.1, talk: 2 }, { t: 0, expr: "joy" }, { t: w("k", "ríe"), pose: "cheer", dur: 99 }]),
      C("woodbury1", "", 480, [{ t: w("k", "peleando"), pose: "armsUp", dur: 0.5 }, { t: w("k", "peleando") + 1, pose: "armsUp", dur: 0.5 }, { t: 0, expr: "anger" }]),
      C("woodbury2", "", 640, [{ t: w("k", "peleando") + 0.5, pose: "armsUp", dur: 0.5 }, { t: 0, expr: "anger" }], { facing: -1 }),
      C("gob", "Gobernador", 900, [{ t: 0.2, pose: "cheer", dur: 1.5 }, { t: 0, expr: "joy" }], { facing: -1, holding: (t) => <Antorcha t={t} /> }),
    ],
    sfx: [{ t: w("k", "arena"), s: "cheer", v: 0.6 }, { t: w("k", "peleando") + 0.2, s: "hit", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "arena") - 0.2} text="🎪 *UN SHOW* PARA EL PUEBLO" />
        <Card t={t} t0={w("k", "arena") - 0.2} t1={D("k") + 0.2} text="🔥 ANTORCHAS Y *MUERTOS ENCADENADOS*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Woodbury t={t} />,
    chars: [
      C("michonne", "Michonne", 600, [{ t: 0, expr: "focus" }, { t: w("l", "va", 1), face: 1 }, { t: w("l", "va", 1), walk: 1400, dur: 2.5 }], { facing: -1, holding: () => <Katana /> }),
      C("andrea", "Andrea", 300, [{ t: w("l", "andrea"), expr: "sadness" }, { t: w("l", "andrea"), pose: "crossed", dur: 99 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "andrea") - 0.2} text="🚪 MICHONNE *SE VA*" />
        <Card t={t} t0={w("l", "andrea") - 0.2} t1={D("l") + 0.2} text="💔 ANDREA *SE QUEDA*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Woodbury t={t} />,
    chars: [
      C("merle3", "Merle", 360, [{ t: 0.2, talk: 2.4 }, { t: 0, expr: "joy" }]),
      C("gob", "Gobernador", 700, [{ t: w("m", "da") - 0.2, talk: 1.2 }, { t: w("m", "michonne"), expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "michonne") - 0.2} text="🎯 MERLE VA *A CAZARLA*" color={RED} />
        <Card t={t} t0={w("m", "michonne") - 0.2} t1={D("m") + 0.2} text="🤫 *SABE DEMASIADO*" />
      </>
    ),
  },
  n: {
    bg: ({ t }) => <Calderas t={t} ring={t > w("n", "sonar") - 0.2} />,
    chars: [
      C("rick3", "Rick", 260, [{ t: 0, expr: "sadness" }, { t: w("n", "teléfono"), expr: "surprise" }, { t: w("n", "levanta") - 1.2, walk: 560, dur: 1 }, { t: w("n", "levanta"), pose: "hold", dur: 99 }], { holding: (t) => (t > w("n", "levanta") ? <Telefono /> : <Hacha />) }),
    ],
    sfx: [{ t: w("n", "sonar"), s: "doorbell", v: 0.6 }, { t: w("n", "riiing"), s: "doorbell", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("n", "sonar") - 0.2} text="🤫 *SILENCIO TOTAL*" />
        <Card t={t} t0={w("n", "sonar") - 0.2} t1={D("n") + 0.2} text="📞 *¿QUIÉN LLAMA?*" color={RED} />
      </>
    ),
  },
};

export const w3c5: HorrorDef = {
  id: "w3c5",
  audio: T.audio,
  scenes,
  hook: "Rick ENLOQUECIÓ… y Daryl se convirtió en papá.",
  hookScene: "g",
  hookAt: w("g", "agarra"),
  hookSfx: "heartbeat",
  question: "¿Daryl es el mejor papá de la serie? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 6 👆",
  part: "T3 · CAP 5",
  dyn: true,
};
