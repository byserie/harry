import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bosque } from "../twd/sets2";
import { Ruta } from "../twd/sets3";
import { Ballesta, Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, lie } from "./kit";
import { Bebe, Calderas, Celdas, Katana, Negro, Pasillo, Telefono, Woodbury } from "./sets4";
import data from "../data/w3c6.audio.json";

const T = tools(data, "w3c6");
const { w, D } = T;

const tel = () => <Telefono />;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Calderas t={t} ring={t < w("a", "levanta")} />,
    chars: [C("rick3", "Rick", 560, [{ t: 0, expr: "sadness" }, { t: w("a", "levanta"), pose: "hold", dur: 99 }, { t: w("a", "contesta"), expr: "surprise" }], { holding: (t) => (t > w("a", "levanta") ? tel() : null) })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="📞 *ALGUIEN CONTESTA*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Calderas t={t} />,
    chars: [
      C("rick3", "Rick", 360, [{ t: 0, expr: "surprise" }, { t: 0, pose: "hold", dur: 99 }, { t: w("b", "pregunta") - 0.1, talk: 1.4 }], { holding: tel }),
      C("vecina", "Voz", 820, [{ t: 0, alpha: 0.45, dur: 0.01 }, { t: 0.2, talk: 3 }, { t: w("b", "perdió") - 1, talk: 2 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "rick") - 0.2} text="👩 *UNA MUJER*" />
        <Card t={t} t0={w("b", "rick") - 0.2} t1={D("b") + 0.2} text="❓ «¿QUÉ *PERDISTE* VOS?»" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Calderas t={t} />,
    chars: [
      C("rick3", "Rick", 240, [{ t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "sadness" }], { holding: tel }),
      C("jim", "Jim", 520, [{ t: 0, alpha: 0, dur: 0.01 }, { t: w("c", "jim"), alpha: 0.5, dur: 0.4 }], { facing: -1 }),
      C("vecina", "Jacqui", 700, [{ t: 0, alpha: 0, dur: 0.01 }, { t: w("c", "jacqui"), alpha: 0.5, dur: 0.4 }], { facing: -1 }),
      C("amy", "Amy", 880, [{ t: 0, alpha: 0, dur: 0.01 }, { t: w("c", "amy"), alpha: 0.5, dur: 0.4 }], { facing: -1 }),
    ],
    sfx: [{ t: w("c", "jim"), s: "static", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "jim") - 0.2} text="👻 *GENTE QUE YA NO ESTÁ*" color={RED} />
        <Card t={t} t0={w("c", "jim") - 0.2} t1={D("c") + 0.2} text="JIM · JACQUI · *AMY*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Calderas t={t} />,
    chars: [
      C("rick3", "Rick", 360, [{ t: 0.3, pose: "stand", dur: 0.6 }, { t: 1, pose: "hold", dur: 99 }, { t: w("d", "decidir"), expr: "focus" }], { holding: tel }),
      C("dale", "Voz", 820, [{ t: 0, alpha: 0.45, dur: 0.01 }, { t: w("d", "hombre"), talk: 3 }], { facing: -1 }),
    ],
    sfx: [{ t: 0.3, s: "clank", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "dice") - 0.2} text="👨 *AHORA UN HOMBRE*" />
        <Card t={t} t0={w("d", "dice") - 0.2} t1={D("d") + 0.2} text="⚖️ «VOS *DECIDÍS*»" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Woodbury t={t} />,
    chars: [
      C("gob", "Gobernador", 300, [{ t: 0.2, talk: 2 }, { t: 0.2, pose: "point", dur: 1.6 }, { t: w("e", "muerta") - 0.2, talk: 1.2 }]),
      C("merle3", "Merle", 600, [{ t: 0, expr: "joy" }, { t: w("e", "sale"), walk: 1400, dur: 2 }], { facing: -1, holding: () => <Rifle /> }),
      C("woodbury1", "", 820, [{ t: w("e", "sale"), walk: 1500, dur: 2 }], { facing: -1 }),
    ],
    sfx: [{ t: w("e", "camioneta"), s: "engine", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "merle", 1) - 0.2} text="🎯 *CAZAR A MICHONNE*" color={RED} />
        <Card t={t} t0={w("e", "merle", 1) - 0.2} t1={D("e") + 0.2} text="☠️ «*TRAÉLA MUERTA*»" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("michonne", "Michonne", 420, [{ t: 0, expr: "focus" }, { t: w("f", "pelea"), pose: "armsUp", dur: 0.5 }, { t: w("f", "mata"), pose: "armsUp", dur: 0.5 }, { t: w("f", "roza"), expr: "anger" }, { t: w("f", "escapa"), walk: -400, dur: 1.4, run: true }], { holding: () => <Katana /> }),
      C("woodbury1", "", 640, [{ t: w("f", "pelea") + 0.3, rot: 90, dur: 0.4 }], { facing: -1 }),
      C("woodbury2", "", 820, [{ t: w("f", "mata") + 0.3, rot: 90, dur: 0.4 }], { facing: -1 }),
      C("merle3", "Merle", 1060, [{ t: w("f", "bala") - 0.4, pose: "point", dur: 1.4 }], { facing: -1, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("f", "pelea") + 0.2, s: "whoosh", v: 0.7 }, { t: w("f", "mata") + 0.2, s: "whoosh", v: 0.7 }, { t: w("f", "bala"), s: "shot", v: 0.8 }, { t: w("f", "río"), s: "splash", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "bala") - 0.2} text="⚔️ *SOLA CONTRA TODOS*" />
        <Card t={t} t0={w("f", "bala") - 0.2} t1={D("f") + 0.2} text="🌊 *SALTA AL RÍO*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("merle3", "Merle", 420, [{ t: 0, expr: "anger" }, { t: w("g", "dice"), talk: 2 }, { t: w("g", "mataron"), expr: "joy" }], { holding: () => <Rifle /> }),
      C("woodbury1", "", 680, [{ t: w("g", "mataron"), expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "dice") - 0.2} text="😤 *CON LAS MANOS VACÍAS*" />
        <Card t={t} t0={w("g", "dice") - 0.2} t1={D("g") + 0.2} text="🤥 *MERLE MIENTE*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("glenn3", "Glenn", 300, [{ t: 0, expr: "joy" }, { t: w("h", "apunta"), expr: "surprise" }, { t: w("h", "apunta"), pose: "armsUp", dur: 99 }]),
      C("maggie", "Maggie", 140, [{ t: 0, expr: "joy" }, { t: w("h", "apunta"), expr: "surprise" }, { t: w("h", "apunta"), pose: "armsUp", dur: 99 }]),
      C("merle3", "Merle", 1300, [{ t: w("h", "reconoce") - 1, walk: 700, dur: 1 }, { t: w("h", "reconoce"), expr: "joy" }, { t: w("h", "apunta"), pose: "point", dur: 99 }], { facing: -1, holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("h", "apunta"), s: "clank", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "reconoce") - 0.2} text="🥫 GLENN Y MAGGIE *BUSCAN COMIDA*" />
        <Card t={t} t0={w("h", "reconoce") - 0.2} t1={D("h") + 0.2} text="🔫 *MERLE LOS ENCUENTRA*" color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("merle3", "Merle", 620, [{ t: 0.2, talk: 1.6 }, { t: 0, pose: "point", dur: 99 }, { t: 0, expr: "anger" }], { facing: -1, holding: () => <Pistola /> }),
      C("glenn3", "Glenn", 360, [{ t: 0, expr: "anger" }, { t: 0, pose: "crossed", dur: 99 }, { t: w("i", "sube"), walk: -400, dur: 1.6 }]),
      C("maggie", "Maggie", 200, [{ t: 0, expr: "surprise" }, { t: w("i", "sube"), walk: -500, dur: 1.6 }]),
    ],
    sfx: [{ t: w("i", "camioneta"), s: "engine", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "sube") - 0.2} text="🤐 GLENN *NO HABLA*" />
        <Card t={t} t0={w("i", "sube") - 0.2} t1={D("i") + 0.2} text="🪢 *ATADOS, A WOODBURY*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("carl3", "Carl", 420, [{ t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "joy" }, { t: w("j", "dice") - 0.1, talk: 2.5 }], { holding: () => <Bebe /> }),
      C("rick3", "Rick", 160, [{ t: 0, expr: "sadness" }, { t: w("j", "judith"), expr: "joy" }]),
      C("daryl3", "Daryl", 700, [{ t: w("j", "daryl"), expr: "joy" }, { t: w("j", "daryl") + 0.4, talk: 2.4 }], { facing: -1 }),
      C("hershel3", "Hershel", 880, [{ t: w("j", "judith"), expr: "joy" }], { facing: -1 }),
    ],
    sfx: [{ t: w("j", "judith"), s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "judith") - 0.2} text="👶 *UN NOMBRE*" />
        <Card t={t} t0={w("j", "judith") - 0.2} t1={w("j", "daryl") - 0.2} text="💛 SE VA A LLAMAR *JUDITH*" />
        <Card t={t} t0={w("j", "daryl") - 0.2} t1={D("j") + 0.2} text="💪 «*PEQUEÑA PATEA TRASEROS*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Pasillo t={t} dark={0.6} />,
    chars: [C("daryl3", "Daryl", 100, [{ t: 0.2, walk: 600, dur: w("k", "escucha") - 0.4 }, { t: w("k", "ruido"), expr: "surprise" }, { t: w("k", "abre"), pose: "point", dur: 1 }], { holding: () => <Ballesta /> })],
    sfx: [{ t: w("k", "ruido"), s: "knock", v: 0.7 }, { t: w("k", "abre"), s: "creak", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "escucha") - 0.2} text="🔦 *BUSCANDO A CAROL*" />
        <Card t={t} t0={w("k", "escucha") - 0.2} t1={D("k") + 0.2} text="🚪 *UN RUIDO*…" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Celdas t={t} dark={0.5} />,
    chars: [
      C("carol3", "Carol", 560, [lie(-90), { t: 0, expr: "sleep" }, { t: w("l", "levanta"), rot: 0, dur: 0.7 }, { t: w("l", "levanta") + 0.7, move: { x: 420, y: 1600 }, dur: 0.4 }, { t: w("l", "levanta") + 0.7, expr: "sadness" }, { t: w("l", "levanta") + 0.7, pose: "sad", dur: 99 }], { y: 1560 }),
      C("daryl3", "Daryl", 300, [{ t: 0, expr: "surprise" }, { t: w("l", "viva"), expr: "joy" }, { t: w("l", "levanta"), pose: "hold", dur: 99 }]),
    ],
    sfx: [{ t: w("l", "viva"), s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "viva") + 0.2} text="😮 *¡CAROL ESTÁ VIVA!*" />
        <Card t={t} t0={w("l", "viva") + 0.2} t1={D("l") + 0.2} text="🔒 *SE ENCERRÓ SOLA*" />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Calderas t={t} />,
    chars: [
      C("rick3", "Rick", 360, [{ t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "neutral" }, { t: w("m", "destroza"), expr: "sadness" }], { holding: tel }),
      C("lorib", "Lori", 780, [{ t: 0, alpha: 0, dur: 0.01 }, { t: w("m", "lori") - 0.1, alpha: 0.6, dur: 0.6 }, { t: w("m", "pide"), talk: 3.5 }, { t: 0, expr: "sadness" }], { facing: -1 }),
    ],
    sfx: [{ t: w("m", "lori"), s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "lori") - 0.2} text="💔 *LA VOZ QUE LO DESTROZA*" color={RED} />
        <Card t={t} t0={w("m", "lori") - 0.1} t1={D("m") + 0.2} text="👻 *ES LORI*" />
      </>
    ),
  },
  n: {
    bg: ({ t }) => <Calderas t={t} cut={1} />,
    chars: [
      C("rick3", "Rick", 400, [{ t: 0, expr: "sadness" }, { t: w("n", "cable"), look: -1 }, { t: w("n", "sale"), walk: -400, dur: 2 }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("n", "nunca") - 0.2} text="✂️ *EL CABLE ESTÁ CORTADO*" color={RED} />
        <Card t={t} t0={w("n", "nunca") - 0.2} t1={w("n", "sale") - 0.2} text="📵 *NUNCA FUNCIONÓ*" />
        <Card t={t} t0={w("n", "sale") - 0.2} t1={D("n") + 0.2} text="👶 *A CARGAR A SU HIJA*" />
        <Negro t={t} t0={D("n") - 0.4} t1={D("n") + 0.6} />
      </>
    ),
  },
};

export const w3c6: HorrorDef = {
  id: "w3c6",
  audio: T.audio,
  scenes,
  hook: "Rick hablaba por teléfono… con los MUERTOS.",
  hookScene: "m",
  hookAt: w("m", "lori"),
  hookSfx: "heartbeat",
  question: "¿Rick estaba loco o era real? 👇",
  cta: "Sígueme para el Capítulo 7 👆",
  part: "T3 · CAP 6",
  dyn: true,
};
