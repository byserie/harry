import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Pistola, Rifle } from "../twd/weapons";
import { Alexandria } from "../twd5/sets6";
import { C, Card, RED, hide, showAt, zs } from "../twd3/kit";
import { Katana } from "../twd3/sets4";
import { Bate } from "../twd6/sets7";
import { CeldaOscura, Oceanside } from "./sets8";
import data from "../data/w7c15.audio.json";

const T = tools(data, "w7c15");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("tara", "Tara", 360, [{ t: 0, expr: "sadness" }, { t: w("a", "cuenta"), talk: 2.4 }]),
      C("rick5", "Rick", 720, [{ t: 0, expr: "neutral" }, { t: w("a", "oceanside"), expr: "surprise" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🤫 *TARA CUENTA EL SECRETO*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [
      C("rick5", "Rick", 600, [{ t: 0, expr: "focus" }, { t: w("b", "decide"), pose: "point", dur: 1.4 }]),
      C("tara", "Tara", 260, [{ t: 0, expr: "sadness" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "rick") - 0.2} text="🔫 *OCEANSIDE TIENE ARMAS*" />
        <Card t={t} t0={w("b", "tara") - 0.2} t1={D("b") + 0.2} text="😔 *TARA SE SIENTE CULPABLE*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Oceanside t={t} night fireworks={t > w("c", "fuegos") ? 1 : 0} />,
    chars: [...zs(3, 1100, 800, w("c", "muertos"), 3, { gap: 140 })],
    sfx: [{ t: w("c", "fuegos"), s: "boom", v: 0.6 }, { t: w("c", "fuegos") + 0.5, s: "boom", v: 0.5 }, { t: w("c", "fuegos") + 1, s: "boom", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "fuegos") - 0.2} text="🌙 *LLEGAN DE NOCHE*" />
        <Card t={t} t0={w("c", "fuegos") - 0.2} t1={D("c") + 0.2} text="🎆 *¡FUEGOS ARTIFICIALES!*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Oceanside t={t} night />,
    chars: [
      C("natania", "", 360, [{ t: 0, expr: "surprise" }, { t: w("d", "quitan"), pose: "armsUp", dur: 99 }]),
      C("cyndie", "", 540, [{ t: 0, expr: "surprise" }, { t: w("d", "quitan"), pose: "armsUp", dur: 99 }]),
      C("rick5", "Rick", 860, [{ t: 0, expr: "focus" }, { t: 0.3, pose: "point", dur: 99 }], { facing: -1, holding: () => <Pistola /> }),
      C("michonne", "", 160, [{ t: 0, expr: "focus" }], { holding: () => <Katana /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "quitan") - 0.2} text="🫸 *SIN LASTIMAR A NADIE*" />
        <Card t={t} t0={w("d", "quitan") - 0.2} t1={D("d") + 0.2} text="🔫 *LES QUITAN LAS ARMAS*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Oceanside t={t} night />,
    chars: [
      C("tara", "Tara", 380, [{ t: 0, expr: "sadness" }, { t: 0.2, talk: D("e") - 0.6 }]),
      C("cyndie", "Cyndie", 720, [{ t: 0, expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "necesitamos") - 0.2} text="🙏 «*PERDÓN*»" />
        <Card t={t} t0={w("e", "necesitamos") - 0.2} t1={D("e") + 0.2} text="🤝 «*NECESITAMOS AYUDA*»" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Oceanside t={t} night />,
    chars: [
      C("natania", "Natania", 380, [{ t: 0, expr: "anger" }, { t: w("f", "intenta"), pose: "point", dur: 1 }, { t: w("f", "frena"), pose: "armsUp", dur: 99 }, { t: w("f", "frena"), expr: "surprise" }], { holding: (t) => (t < w("f", "frena") ? <Pistola /> : null) }),
      C("rick5", "Rick", 780, [{ t: 0, expr: "surprise" }], { facing: -1 }),
      C("michonne", "Michonne", 120, [{ t: w("f", "michonne") - 0.4, walk: 260, run: true, dur: 0.4 }, { t: 0, expr: "focus" }], { holding: () => <Katana /> }),
    ],
    sfx: [{ t: w("f", "frena"), s: "clank", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "michonne") - 0.2} text="⚠️ *NATANIA ATACA A RICK*" color={RED} />
        <Card t={t} t0={w("f", "michonne") - 0.2} t1={D("f") + 0.2} text="⚔️ *MICHONNE LA FRENA*" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Oceanside t={t} night />,
    chars: [
      ...zs(4, 1100, 700, 0.3, 3, { gap: 130 }),
      C("rick5", "Rick", 260, [{ t: 0, expr: "focus" }, { t: w("g", "pelean"), pose: "point", dur: 99 }], { holding: () => <Pistola /> }),
      C("cyndie", "Cyndie", 440, [{ t: 0, expr: "focus" }, { t: w("g", "pelean"), pose: "point", dur: 99 }], { holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("g", "pelean"), s: "shot", v: 0.5 }, { t: w("g", "pelean") + 0.5, s: "shot", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "pelean") - 0.2} text="🧟 *¡MUERTOS EN LA PLAYA!*" color={RED} />
        <Card t={t} t0={w("g", "pelean") - 0.2} t1={D("g") + 0.2} text="🤝 *PELEAN TODOS JUNTOS*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Oceanside t={t} />,
    chars: [
      C("cyndie", "Cyndie", 700, [{ t: 0, expr: "neutral" }, { t: w("h", "dice"), talk: 2.4 }, { t: w("h", "llévense"), pose: "point", dur: 1 }], { facing: -1 }),
      C("tara", "Tara", 360, [{ t: 0, expr: "neutral" }, { t: w("h", "llévense"), expr: "joy" }]),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "llévense") - 0.2} text="🙅 «*NO VAMOS A PELEAR*»" />
        <Card t={t} t0={w("h", "llévense") - 0.2} t1={D("h") + 0.2} text="🔫 «*LLÉVENSE LAS ARMAS*»" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CeldaOscura t={t} open={t > w("i", "negan") ? 1 : 0} />,
    chars: [
      C("sasha", "Sasha", 340, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("i", "negan"), expr: "anger" }], { y: 1640 }),
      C("negan", "Negan", 760, [hide(0), showAt(w("i", "negan")), { t: 0, expr: "joy" }], { facing: -1, holding: () => <Bate /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "negan") - 0.2} text="⛓️ *SASHA, ENCERRADA*" color={RED} />
        <Card t={t} t0={w("i", "negan") - 0.2} t1={D("i") + 0.2} text="😈 *NEGAN LA VISITA*" color={RED} />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CeldaOscura t={t} open={1} />,
    chars: [
      C("sasha", "Sasha", 340, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "anger" }], { y: 1640 }),
      C("negan", "Negan", 760, [{ t: 0, expr: "joy" }, { t: 0.2, talk: 1.4 }, { t: w("j", "va"), walk: 1150, dur: 1.2 }], { facing: -1, holding: () => <Bate /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "ella") - 0.2} text="😈 «*ÚNETE A NOSOTROS*»" />
        <Card t={t} t0={w("j", "ella") - 0.2} t1={D("j") + 0.2} text="🤐 *SASHA NO RESPONDE*" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <CeldaOscura t={t} open={1} />,
    chars: [
      C("sasha", "Sasha", 340, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "focus" }, { t: w("k", "pide"), talk: 1.4 }], { y: 1640 }),
      C("eugene7", "Eugene", 740, [{ t: 0, expr: "surprise" }, { t: w("k", "otra"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "eugene", 1) - 0.2} text="🔪 *SASHA PIDE UN CUCHILLO*" />
        <Card t={t} t0={w("k", "eugene", 1) - 0.2} t1={D("k") + 0.2} text="💊 *EUGENE LE TRAE OTRA COSA*" color={RED} />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [
      C("rick5", "Rick", 160, [{ t: 0.2, walk: 420, dur: 1.4 }, { t: 0, expr: "joy" }, { t: w("l", "encuentra"), expr: "surprise" }], { holding: () => <Rifle /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "encuentra") - 0.2} text="🔫 *RICK VUELVE CON LAS ARMAS*" />
        <Card t={t} t0={w("l", "encuentra") - 0.2} t1={D("l") + 0.2} text="👀 *ALGUIEN LO ESPERA*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Alexandria t={t} dusk />,
    chars: [
      C("dwight", "Dwight", 540, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "sadness" }, { t: w("m", "dice"), talk: 1.4 }], { y: 1640 }),
      C("rosita", "Rosita", 260, [{ t: 0, expr: "anger" }, { t: 0, pose: "point", dur: 99 }], { holding: () => <Pistola /> }),
      C("rick5", "Rick", 840, [{ t: 0, expr: "anger" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "dice") - 0.2} text="🧎 *DWIGHT, DE RODILLAS*" color={RED} />
        <Card t={t} t0={w("m", "dice") - 0.2} t1={D("m") + 0.2} text="🤨 *NADIE LE CREE*" />
      </>
    ),
  },
};

export const w7c15: HorrorDef = {
  id: "w7c15",
  audio: T.audio,
  scenes,
  hook: "Tara rompió su promesa… para ganar la guerra.",
  hookScene: "a",
  hookAt: w("a", "oceanside"),
  hookSfx: "boom",
  question: "¿Tara hizo bien en romper la promesa? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 16 👆",
  part: "T7 · CAP 15",
  dyn: true,
};
