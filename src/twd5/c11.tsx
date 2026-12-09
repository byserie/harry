import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Auto, CasaRodante, Ruta } from "../twd/sets3";
import { Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, W, lie, zs } from "../twd3/kit";
import { Bebe, Foto, Katana } from "../twd3/sets4";
import { Alexandria, Granero } from "./sets6";
import data from "../data/w5c11.audio.json";

const T = tools(data, "w5c11");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Granero t={t} storm={false} />,
    chars: [
      C("aaron", "Aaron", 640, [{ t: 0, expr: "joy" }, { ...lie(90), t: w("a", "piña") }], { facing: -1, y: 1600 }),
      C("rick4", "Rick", 300, [{ t: w("a", "pega") - 0.3, walk: 480, dur: 0.3 }, { t: w("a", "pega"), pose: "armsUp", dur: 0.5 }, { t: 0, expr: "anger" }]),
    ],
    sfx: [{ t: w("a", "piña"), s: "hit", v: 1 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="👊 *RICK LE PEGA UNA PIÑA*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Granero t={t} storm={false} />,
    chars: [
      C("aaron", "Aaron", 640, [{ t: 0, pose: "sit", dur: 99 }, { t: w("b", "muestra"), pose: "hold", dur: 99 }, { t: w("b", "dice") - 0.1, talk: 2 }, { t: 0, expr: "joy" }], { facing: -1, y: 1640, holding: () => <Foto /> }),
      C("rick4", "Rick", 320, [{ t: 0, expr: "focus" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "alexandria") - 0.2} text="📸 *FOTOS DE UN BARRIO*" />
        <Card t={t} t0={w("b", "alexandria") - 0.2} t1={D("b") + 0.2} text="🏘️ *ALEXANDRIA*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Granero t={t} storm={false} />,
    chars: [
      C("rick4", "Rick", 320, [{ t: 0.2, talk: 3 }, { t: 0.2, pose: "point", dur: 2 }, { t: 0, expr: "anger" }]),
      C("aaron", "Aaron", 680, [{ t: w("c", "aaron") - 0.1, talk: 2 }, { t: 0, expr: "joy" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "aaron") - 0.2} text="🤨 «*TENÉS UN EJÉRCITO AFUERA*»" />
        <Card t={t} t0={w("c", "aaron") - 0.2} t1={D("c") + 0.2} text="🙂 «*ESTOY SOLO. BUENO, CON UN AMIGO*»" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Ruta t={t} />,
    chars: [
      C("michonne", "Michonne", 640, [{ t: w("d", "michonne") - 0.1, talk: 3 }, { t: 0, expr: "focus" }], { facing: -1, holding: () => <Katana /> }),
      C("rick4", "Rick", 340, [{ t: 0, expr: "anger" }, { t: w("d", "confiar"), expr: "neutral" }], { holding: () => <Pistola /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "michonne") - 0.2} text="🚗 *A VER LOS AUTOS*" />
        <Card t={t} t0={w("d", "michonne") - 0.2} t1={D("d") + 0.2} text="🤝 «*TENEMOS QUE INTENTAR CONFIAR*»" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Ruta t={t} night speed={1} />,
    fx: ({ t }) => <W><CasaRodante x={500} y={1600} t={t} s={1.2} /></W>,
    chars: [...zs(4, 1300, 760, w("e", "muertos"), 2)],
    sfx: [{ t: w("e", "muertos"), s: "roar", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "ruta") - 0.2} text="🚐 *VIAJAN DE NOCHE*" />
        <Card t={t} t0={w("e", "ruta") - 0.2} t1={D("e") + 0.2} text="🧟 *LOS AUTOS SE SEPARAN*" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Ruta t={t} night />,
    chars: [
      C("eric", "Eric", 700, [lie(90), { t: 0, expr: "sadness" }, { t: w("f", "abraza"), rot: 0, dur: 0.4 }, { t: w("f", "abraza"), expr: "joy" }], { facing: -1, y: 1620 }),
      C("aaron", "Aaron", 420, [{ t: w("f", "abraza"), move: { x: 560 }, dur: 0.5 }, { t: w("f", "abraza"), pose: "hold", dur: 99 }, { t: 0, expr: "joy" }]),
      C("glenn4", "Glenn", 160, [{ t: 0, expr: "joy" }]),
    ],
    fx: ({ t }) => (t > w("f", "besa") && t < w("f", "besa") + 2 ? <W><text x={620} y={1000} fontSize={90} textAnchor="middle">❤️</text></W> : null),
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "abraza") - 0.2} text="🔎 *BUSCAN A ERIC*" />
        <Card t={t} t0={w("f", "abraza") - 0.2} t1={D("f") + 0.2} text="💑 *SON PAREJA*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Ruta t={t} night />,
    fx: ({ t }) => <W><CasaRodante x={700} y={1600} t={t} steam={1} s={1.2} /></W>,
    chars: [
      C("abraham", "Abraham", 260, [{ t: w("g", "abraham") - 0.1, talk: 2 }, { t: 0, expr: "joy" }], { holding: () => <Rifle /> }),
      C("rick4", "Rick", 460, [{ t: 0, expr: "sadness" }, { t: w("g", "arreglan"), expr: "joy" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "abraham") - 0.2} text="🚐 *LA CASA RODANTE SE ROMPE*" />
        <Card t={t} t0={w("g", "abraham") - 0.2} t1={D("g") + 0.2} text="🔧 «*YA PASAMOS COSAS PEORES*»" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Ruta t={t} night />,
    fx: () => <W><Auto x={700} y={1620} c="#5a6a8a" s={1.3} open /></W>,
    chars: [
      C("rick4", "Rick", 300, [{ t: w("h", "piensa"), expr: "sadness" }, { t: w("h", "aparecen"), expr: "joy" }]),
      C("michonne", "Michonne", 1200, [{ t: w("h", "aparecen"), walk: 840, dur: 1 }], { facing: -1, holding: () => <Katana /> }),
      C("glenn4", "Glenn", 1400, [{ t: w("h", "aparecen") + 0.2, walk: 1000, dur: 1 }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "aparecen") - 0.2} text="😨 *EL AUTO, DESTRUIDO*" color={RED} />
        <Card t={t} t0={w("h", "aparecen") - 0.2} t1={D("h") + 0.2} text="😮‍💨 *¡ESTÁN BIEN!*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Alexandria t={t} wall />,
    chars: [],
    sfx: [{ t: w("i", "risas"), s: "cheer", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "escuchan") - 0.2} text="🧱 *LOS MUROS DE ALEXANDRIA*" />
        <Card t={t} t0={w("i", "escuchan") - 0.2} t1={D("i") + 0.2} text="🎶 *CHICOS JUGANDO, RISAS*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("rick4", "Rick", 400, [{ t: 0, expr: "focus" }], { holding: () => <Pistola /> }),
      C("carl3", "Carl", 640, [{ t: w("j", "dice") - 0.1, talk: 1.4 }, { t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "joy" }], { facing: -1, holding: () => <Bebe /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "carl") - 0.2} text="🔫 *RICK, PISTOLA EN MANO*" />
        <Card t={t} t0={w("j", "carl") - 0.2} t1={D("j") + 0.2} text="🙂 «*PAPÁ, YA LLEGAMOS*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("rick4", "Rick", 400, [{ t: w("k", "respira"), expr: "sadness" }]),
      C("carl3", "Carl", 640, [{ t: 0, pose: "hold", dur: 99 }, { t: 0, expr: "joy" }], { facing: -1, holding: () => <Bebe /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "respira") - 0.2} text="👶 *JUDITH Y CARL*" />
        <Card t={t} t0={w("k", "respira") - 0.2} t1={D("k") + 0.2} text="🏡 *HACE AÑOS QUE NO VE ALGO ASÍ*" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("michonne", "Michonne", 640, [{ t: 0.2, talk: 1 }, { t: 0, expr: "joy" }], { facing: -1, holding: () => <Katana /> }),
      C("rick4", "Rick", 380, [{ t: w("l", "guarda"), pose: "hold", dur: 1 }, { t: 0, expr: "focus" }], { holding: () => <Pistola /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "guarda") - 0.2} text="🚶 «*VAMOS*»" />
        <Card t={t} t0={w("l", "guarda") - 0.2} t1={D("l") + 0.2} text="🔫 *GUARDA LA PISTOLA… MÁS O MENOS*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Alexandria t={t} gate={Math.min(1, Math.max(0, (t - w("m", "abre")) * 1.2))} />,
    chars: [
      C("deanna", "Deanna", 200, [{ t: 0, alpha: 0 }, { t: w("m", "mujer") - 0.2, alpha: 1, dur: 0.4 }, { t: w("m", "mujer"), pose: "wave", dur: 1.4 }, { t: 0, expr: "joy" }]),
      C("rick4", "Rick", 760, [{ t: 0, expr: "focus" }], { facing: -1 }),
    ],
    sfx: [{ t: w("m", "abre"), s: "creak", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "mujer") - 0.2} text="🚪 *SE ABRE LA PUERTA*" />
        <Card t={t} t0={w("m", "deanna") - 0.4} t1={D("m") + 0.2} text="👩‍💼 *DEANNA*" />
      </>
    ),
  },
};

export const w5c11: HorrorDef = {
  id: "w5c11",
  audio: T.audio,
  scenes,
  hook: "Un desconocido les ofreció un hogar… y Rick le pegó.",
  hookScene: "a",
  hookAt: w("a", "piña"),
  hookSfx: "hit",
  question: "¿Rick tenía razón en desconfiar? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 12 👆",
  part: "T5 · CAP 11",
  dyn: true,
};
