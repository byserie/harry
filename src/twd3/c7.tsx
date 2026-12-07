import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { CasaVacia } from "../twd/sets";
import { Bosque } from "../twd/sets2";
import { Ballesta, Pistola, Rifle } from "../twd/weapons";
import { C, Card, RED, W, hide, lie, zs } from "./kit";
import { Antorcha, Bebe, Celdas, CuartoTortura, Katana, MuroWoodbury, Negro, Prision } from "./sets4";
import { INK } from "../characters/cast";
import data from "../data/w3c7.audio.json";

const T = tools(data, "w3c7");
const { w, D } = T;

const Canasta = () => <g stroke={INK} strokeWidth={3}><path d="M 0 -30 L 60 -30 L 52 10 L 8 10 Z" fill="#c8a060" /><path d="M 6 -30 q 24 -40 48 0" fill="none" /><rect x={14} y={-46} width={12} height={18} fill="#f4f4f4" /><rect x={32} y={-46} width={12} height={18} fill="#f4f4f4" /></g>;
const Mapa: React.FC = () => <W><g stroke="#f4f0e0" strokeWidth={6} fill="none"><rect x={420} y={1640} width={240} height={140} /><path d="M 440 1700 L 520 1660 L 620 1720 M 480 1760 l 40 -10" /><circle cx={600} cy={1680} r={12} fill="#ff6a6a" /></g></W>;
const Silla: React.FC<{ on?: boolean }> = ({ on = true }) => (on ? <W><g stroke={INK} strokeWidth={6}><rect x={470} y={1380} width={30} height={200} fill="#5a4a3a" /><rect x={480} y={1560} width={170} height={24} fill="#7a5a3a" /><line x1={490} y1={1584} x2={490} y2={1660} strokeWidth={10} /><line x1={640} y1={1584} x2={640} y2={1660} strokeWidth={10} /></g></W> : null);
const Pata = () => <g stroke={INK} strokeWidth={3}><rect x={0} y={-8} width={120} height={16} rx={4} fill="#8a6a40" /></g>;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [C("michonne", "Michonne", 100, [{ t: 0.4, walk: 700, dur: D("a") - 1 }, { t: 0, expr: "sadness" }, { t: w("a", "canasta"), pose: "hold", dur: 99 }], { holding: (t) => (t > w("a", "canasta") - 0.2 ? <Canasta /> : <Katana />) })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🩹 MICHONNE, *HERIDA*" color={RED} />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Prision t={t} walkers={1} />,
    chars: [
      C("michonne", "Michonne", 820, [{ t: 0, expr: "sadness" }, { t: w("b", "caer"), rot: -90, dur: 0.6 }, { t: w("b", "caer"), expr: "sleep" }], { facing: -1, holding: () => <Canasta /> }),
      ...zs(3, 1500, 1020, 0.2, 2.5),
      C("rick3", "Rick", 200, [{ t: w("b", "rick"), walk: 420, dur: 1, run: true }, { t: w("b", "matarlos"), pose: "point", dur: 1.6 }], { holding: () => <Pistola /> }),
      C("carl3", "Carl", 40, [{ t: w("b", "rick"), walk: 280, dur: 1, run: true }, { t: w("b", "matarlos") + 0.3, pose: "point", dur: 1.3 }], { holding: () => <Pistola /> }),
    ],
    sfx: [{ t: w("b", "matarlos"), s: "shot", v: 0.6 }, { t: w("b", "matarlos") + 0.4, s: "shot", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "rick") - 0.2} text="🧟 *RODEADA*" color={RED} />
        <Card t={t} t0={w("b", "ven") - 0.2} t1={D("b") + 0.2} text="😵 *SE DESMAYA*" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [
      C("michonne", "Michonne", 520, [{ t: 0, expr: "anger" }, { t: 0, pose: "sit", dur: 99 }, { t: w("c", "dice") - 0.1, talk: 3 }], { facing: -1 }),
      C("rick3", "Rick", 260, [{ t: 0, pose: "point", dur: w("c", "pregunta") }, { t: w("c", "pregunta") - 0.1, talk: 2 }, { t: w("c", "woodbury"), expr: "surprise" }], { holding: () => <Pistola /> }),
      C("daryl3", "Daryl", 800, [{ t: 0, pose: "point", dur: 99 }, { t: w("c", "woodbury"), expr: "surprise" }], { facing: -1, holding: (t) => (t > w("c", "espada") ? <Katana /> : <Ballesta />) }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "pregunta") - 0.2} text="🤐 *ELLA NO HABLA*" />
        <Card t={t} t0={w("c", "dice") - 0.2} t1={D("c") + 0.2} text="😱 «GLENN Y MAGGIE, *EN WOODBURY*»" color={RED} />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Celdas t={t} />,
    under: () => <Mapa />,
    chars: [
      C("michonne", "Michonne", 440, [{ t: 0, pose: "point", dur: 99 }, { t: 0.4, talk: D("d") - 2 }, { t: 0, expr: "focus" }]),
      C("rick3", "Rick", 720, [{ t: 0, expr: "focus" }, { t: w("d", "rick"), pose: "crossed", dur: 99 }], { facing: -1 }),
      C("daryl3", "Daryl", 880, [], { facing: -1, holding: () => <Ballesta /> }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "cuenta") - 0.2} text="🗺️ *UN MAPA EN EL PISO*" />
        <Card t={t} t0={w("d", "cuenta") - 0.2} t1={D("d") + 0.2} text="🧱 MUROS, *HOMBRES ARMADOS*" color={RED} />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <CuartoTortura t={t} />,
    under: () => <Silla />,
    chars: [
      C("glenn3", "Glenn", 560, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "anger" }, { t: w("e", "pega") + 0.2, look: -1 }, { t: w("e", "pega") + 0.6, look: null }, { t: w("e", "vez", 1) + 0.1, look: -1 }, { t: w("e", "vez", 1) + 0.5, look: null }], { y: 1640 }),
      C("merle3", "Merle", 260, [{ t: 0, expr: "anger" }, { t: w("e", "pega"), pose: "armsUp", dur: 0.4 }, { t: w("e", "vez", 1) - 0.1, pose: "armsUp", dur: 0.4 }, { t: w("e", "quiere"), talk: 2 }]),
    ],
    sfx: [{ t: w("e", "pega") + 0.2, s: "hit", v: 0.7 }, { t: w("e", "vez", 1) + 0.1, s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "merle") - 0.2} text="🪑 GLENN, *ATADO A UNA SILLA*" />
        <Card t={t} t0={w("e", "merle") - 0.2} t1={w("e", "glenn", 1) - 0.2} text="👊 «¿*DÓNDE ESTÁN*?»" color={RED} />
        <Card t={t} t0={w("e", "glenn", 1) - 0.2} t1={D("e") + 0.2} text="🤐 *GLENN NO HABLA*" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <CuartoTortura t={t} />,
    under: () => <Silla />,
    chars: [
      C("glenn3", "Glenn", 560, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "anger" }, { t: w("f", "muerto"), expr: "surprise" }], { y: 1640 }),
      C("merle3", "Merle", 260, [{ t: 0, expr: "joy" }, { t: w("f", "abre"), walk: -300, dur: 0.8 }, hide(w("f", "cierra") + 0.4)], { facing: -1 }),
      C("zombi3", "", -300, [hide(0), { t: w("f", "muerto"), show: true }, { t: w("f", "muerto"), walk: 160, dur: 1.6 }]),
    ],
    sfx: [{ t: w("f", "abre"), s: "creak", v: 0.6 }, { t: w("f", "cierra"), s: "clank", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "muerto") - 0.2} text="😤 *MERLE SE CANSA*" />
        <Card t={t} t0={w("f", "muerto") - 0.2} t1={D("f") + 0.2} text="🔒 *LO ENCIERRA CON UN MUERTO*" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <CuartoTortura t={t} />,
    under: ({ t }) => <Silla on={t < w("g", "piso") + 0.2} />,
    chars: [
      C("glenn3", "Glenn", 560, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "surprise" }, { t: w("g", "piso"), rot: -80, dur: 0.4 }, { t: w("g", "piso"), move: { y: 1560 }, dur: 0.4 }, { t: w("g", "rueda"), move: { x: 700 }, dur: 0.5 }, { t: w("g", "patea"), expr: "anger" }], { y: 1640 }),
      C("zombi3", "", 200, [{ t: w("g", "muerto"), walk: 480, dur: 0.6 }, { t: w("g", "patea"), move: { x: 420 }, dur: 0.2 }, { t: w("g", "patea") + 0.5, walk: 600, dur: 1 }]),
    ],
    sfx: [{ t: w("g", "muerto"), s: "roar", v: 0.7 }, { t: w("g", "piso"), s: "crash", v: 0.6 }, { t: w("g", "patea"), s: "hit", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "piso") - 0.2} text="🧟 *SE LE TIRA ENCIMA*" color={RED} />
        <Card t={t} t0={w("g", "es") - 0.2} t1={D("g") + 0.2} text="💥 *LA PELEA DE SU VIDA*" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <CuartoTortura t={t} />,
    chars: [
      C("glenn3", "Glenn", 560, [{ t: 0, rot: -80, dur: 0.01 }, { t: w("h", "rompe"), rot: 0, dur: 0.4 }, { t: w("h", "rompe"), move: { y: 1600 }, dur: 0.4 }, { t: w("h", "agarra"), pose: "hold", dur: 0.6 }, { t: w("h", "clava"), pose: "armsUp", dur: 0.5 }, { t: w("h", "queda"), pose: "sit", dur: 99 }, { t: w("h", "queda"), move: { y: 1640 }, dur: 0.3 }, { t: 0, expr: "anger" }, { t: w("h", "respirando"), expr: "sadness" }], { y: 1560, holding: (t) => (t > w("h", "agarra") && t < w("h", "queda") ? <Pata /> : null) }),
      C("zombi3", "", 820, [{ t: 0, walk: 700, dur: 1 }, { t: w("h", "clava") + 0.3, rot: 90, dur: 0.4 }], { facing: -1 }),
    ],
    sfx: [{ t: w("h", "rompe"), s: "crash", v: 0.8 }, { t: w("h", "clava") + 0.2, s: "hit", v: 0.9 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "clava") - 0.2} text="🪑 *ROMPE LA SILLA*" />
        <Negro t={t} t0={w("h", "clava") + 0.2} t1={w("h", "clava") + 0.9} />
        <Card t={t} t0={w("h", "queda") - 0.2} t1={D("h") + 0.2} text="😮‍💨 *GLENN SOBREVIVE*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <CuartoTortura t={t} />,
    chars: [
      C("maggie", "Maggie", 420, [{ t: 0, expr: "anger" }, { t: w("i", "camisa"), expr: "sadness" }, { t: w("i", "camisa"), pose: "crossed", dur: 99 }]),
      C("gob", "Gobernador", 900, [{ t: 0.2, walk: 620, dur: 1.6 }, { t: w("i", "habla"), talk: 3 }, { t: 0, expr: "neutral" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "camisa") - 0.2} text="😨 *EL GOBERNADOR ENTRA*" color={RED} />
        <Negro t={t} t0={w("i", "camisa") + 0.4} t1={D("i") + 0.5} />
        <Card t={t} t0={w("i", "maggie", 1) - 0.2} t1={D("i") + 0.2} text="💪 *NO DICE NI UNA PALABRA*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <CuartoTortura t={t} />,
    under: () => <Silla />,
    chars: [
      C("glenn3", "Glenn", 560, [{ t: 0, pose: "sit", dur: 99 }, { t: 0, expr: "anger" }], { y: 1640 }),
      C("gob", "Gobernador", 760, [{ t: w("j", "pistola"), pose: "point", dur: 99 }, { t: 0, expr: "anger" }], { facing: -1, holding: () => <Pistola /> }),
      C("maggie", "Maggie", 260, [{ t: 0, expr: "surprise" }, { t: w("j", "confiesa"), talk: 2.4 }, { t: w("j", "confiesa"), expr: "sadness" }]),
    ],
    sfx: [{ t: w("j", "pistola"), s: "clank", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "confiesa") - 0.2} text="🔫 *UNA PISTOLA A GLENN*" color={RED} />
        <Card t={t} t0={w("j", "confiesa") - 0.2} t1={D("j") + 0.2} text="😢 «*ESTÁN EN LA PRISIÓN*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Prision t={t} />,
    chars: [
      C("rick3", "Rick", 300, [{ t: 0.2, talk: 2 }, { t: 0, expr: "focus" }], { holding: () => <Pistola /> }),
      C("daryl3", "Daryl", 120, [], { holding: () => <Ballesta /> }),
      C("oscar", "Oscar", 480, [], { holding: () => <Rifle /> }),
      C("michonne", "Michonne", 640, [{ t: 0, expr: "focus" }], { facing: -1, holding: () => <Katana /> }),
      C("hershel3", "Hershel", 860, [{ t: w("k", "hershel") - 0.1, talk: 2.4 }, { t: w("k", "hershel"), expr: "sadness" }], { facing: -1 }),
    ],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "hershel") - 0.2} text="🎯 *EQUIPO DE RESCATE*" />
        <Card t={t} t0={w("k", "hershel") - 0.2} t1={D("k") + 0.2} text="🙏 «*TRAEME A MI HIJA*»" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <CasaVacia t={t} albums={false} />,
    chars: [
      C("rick3", "Rick", 260, [{ t: 0, expr: "focus" }, { t: w("l", "gritar"), pose: "point", dur: 1.5 }, { t: w("l", "dejan"), expr: "sadness" }], { holding: () => <Pistola /> }),
      C("daryl3", "Daryl", 100, [], { holding: () => <Ballesta /> }),
      C("woodbury2", "Ermitaño", 640, [{ t: w("l", "descubre"), expr: "surprise" }, { t: w("l", "gritar"), pose: "armsUp", dur: 99 }, { t: w("l", "gritar"), talk: 2 }, { t: w("l", "dejan"), walk: 1300, dur: 1.4 }], { facing: -1 }),
      ...zs(3, 1600, 1250, w("l", "muertos") , 3),
    ],
    sfx: [{ t: w("l", "gritar"), s: "roar", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "gritar") - 0.2} text="🏚️ *UNA CABAÑA*" />
        <Card t={t} t0={w("l", "gritar") - 0.2} t1={D("l") + 0.2} text="😬 *LO DEJAN AFUERA*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <MuroWoodbury t={t} />,
    chars: [
      C("soldado3", "Guardia", 420, [{ t: 0, expr: "focus" }], { y: 1080, holding: (t) => <Antorcha t={t} /> }),
      C("soldado3", "Guardia", 860, [{ t: 0, expr: "focus" }], { y: 1080, facing: -1, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: 0.3, s: "fire", v: 0.3 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "adentro") - 0.2} text="🔥 *LOS MUROS DE WOODBURY*" />
        <Card t={t} t0={w("m", "adentro") - 0.2} t1={D("m") + 0.2} text="💛 *Y ADENTRO, SUS AMIGOS*" />
      </>
    ),
  },
  n: {
    bg: ({ t }) => <Bosque t={t} />,
    chars: [
      C("daryl3", "Daryl", 120, [{ t: 0, expr: "focus" }], { holding: () => <Ballesta /> }),
      C("rick3", "Rick", 340, [{ t: 0, expr: "focus" }, { t: w("n", "revisa"), pose: "hold", dur: 2 }, { t: w("n", "vamos") - 0.1, talk: 1.6 }, { t: w("n", "vamos"), expr: "anger" }], { holding: () => <Pistola /> }),
      C("oscar", "Oscar", 560, [], { holding: () => <Rifle /> }),
      C("michonne", "Michonne", 760, [{ t: 0, expr: "focus" }], { holding: () => <Katana /> }),
    ],
    sfx: [{ t: w("n", "revisa"), s: "clank", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("n", "vamos") - 0.2} text="🌲 *LOS CUATRO, LISTOS*" />
        <Card t={t} t0={w("n", "vamos") - 0.2} t1={D("n") + 0.2} text="🔥 «*VAMOS A BUSCARLOS*»" color={RED} />
      </>
    ),
  },
};
void [Bebe, lie];

export const w3c7: HorrorDef = {
  id: "w3c7",
  audio: T.audio,
  scenes,
  hook: "Lo encerraron con un muerto… y una SILLA.",
  hookScene: "g",
  hookAt: w("g", "muerto"),
  hookSfx: "roar",
  question: "¿Glenn es el más valiente del grupo? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 8 👆",
  part: "T3 · CAP 7",
  dyn: true,
};
