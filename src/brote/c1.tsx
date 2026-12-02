import { SceneSpec } from "../engine/types";
import { kf } from "../lib/pose";
import { HorrorDef, Scare } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Bateria, Camion, Espejo, Gallina, Musica, NotifBZ, Parada } from "./sets";
import data from "../data/bz1.audio.json";

const T = tools(data, "bz1");
const { w, D } = T;
const SIT = 1330; // y de los personajes sentados
const yo = (extra: SceneSpec["chars"][number]["acts"] = []): SceneSpec["chars"][number] => ({ who: "yobz", x: 760, y: SIT, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "sleep" }, ...extra] });

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Parada t={t} />,
    chars: [{ who: "yobz", x: 540, y: 1520, acts: [{ t: w("a", "audifonos"), pose: "hold", dur: 1.2 }, { t: w("a", "subes"), expr: "joy" }] }],
    overlay: ({ t }) => <Musica k={kf(t, [w("a", "subes") - 0.2, w("a", "subes"), D("a") - 0.3, D("a")], [0, 1, 1, 0])} />,
  },
  b: {
    bg: ({ t }) => (t < w("b", "pagas") - 0.3 ? <Parada t={t} bus={kf(t, [0, 1.6], [0, 1])} /> : <Camion t={t} speed={0.4} />),
    chars: [
      { who: "pancho", x: 300, y: 1050, s: 0.7, show: false, acts: [{ t: 1.4, show: true }, { t: w("b", "saluda"), pose: "wave", dur: 1.6 }, { t: 0, expr: "joy" }, { t: w("b", "pagas") - 0.3, show: false }] },
      { who: "yobz", x: 540, y: 1520, acts: [{ t: w("b", "pagas") - 0.3, move: { x: 760, y: SIT }, dur: 0.01 }, { t: w("b", "pagas") - 0.3, pose: "sit" }, { t: w("b", "cierras"), expr: "sleep" }] },
    ],
    sfx: [{ t: 0.3, s: "engine", v: 0.4 }],
  },
  c: {
    bg: ({ t }) => <Camion t={t} o={{ runners: kf(t, [0.3, 1.2], [0, 1]), crashAt: 900, smoke: 0.6 }} />,
    chars: [yo()],
    sfx: [{ t: w("c", "sirenas"), s: "siren", v: 0.3 }, { t: w("c", "vibra"), s: "vibrate", v: 0.5 }],
    overlay: ({ t }) => <NotifBZ t={t} at={w("c", "alerta")} kind="gov" title="ALERTA GOBIERNO" text="Permanezca en su domicilio." />,
  },
  d: {
    bg: ({ t }) => <Camion t={t} o={{ runners: 0.5 }} />,
    chars: [
      yo(),
      { who: "mayra", x: -60, y: 1520, show: false, acts: [{ t: w("d", "enfermera") - 0.3, show: true }, { t: w("d", "enfermera") - 0.3, walk: 120, dur: 0.8 }] },
      { who: "ramos", x: -60, y: 1520, show: false, acts: [{ t: w("d", "policia") - 0.3, show: true }, { t: w("d", "policia") - 0.3, walk: 300, dur: 0.8 }, { t: 0, expr: "focus" }] },
      { who: "tere", x: -60, y: 1520, show: false, acts: [{ t: w("d", "senora") - 0.3, show: true }, { t: w("d", "senora") - 0.3, walk: 470, dur: 0.8 }, { t: 0, pose: "hold" }, { t: 0, expr: "joy" }] },
      { who: "kevin", x: -60, y: 1520, show: false, acts: [{ t: w("d", "chavo") - 0.3, show: true }, { t: w("d", "chavo") - 0.3, walk: 960, dur: 1.2 }, { t: 0, pose: "hold" }, { t: 0, expr: "joy" }] },
    ],
    fx: ({ t }) => (t > w("d", "gallina") - 0.2 ? <Gallina x={470} y={1250} t={t} s={1.2} /> : null),
    sfx: [{ t: w("d", "gallina"), s: "cluck", v: 0.7 }],
    overlay: ({ t }) => <Scare t={t} t0={w("d", "gallina")} t1={w("d", "chavo")} text="🐔" size={160} top={330} />,
  },
  e: {
    bg: ({ t }) => <Camion t={t} door={kf(t, [0, 0.3, 1.6, 2], [0, 1, 1, 0])} o={{ runners: 0.6 }} />,
    chars: [
      yo(),
      { who: "tere", x: 120, y: 1520, acts: [{ t: 0, pose: "hold" }, { t: w("e", "chamarra"), look: 1 }] },
      { who: "chamarra", x: 1500, y: 1520, facing: -1, acts: [{ t: 0.2, walk: 500, dur: 1.6 }, { t: 0, pose: "hold" }, { t: 0, expr: "sadness" }, { t: w("e", "enfrente") - 0.4, move: { x: 420, y: SIT }, dur: 0.6 }, { t: w("e", "enfrente"), pose: "sit" }, { t: w("e", "enfrente"), face: 1 }] },
    ],
    fx: ({ t }) => <Gallina x={180} y={1250} t={t} s={1.2} look={1} />,
    sfx: [{ t: 0.1, s: "hiss", v: 0.5 }],
    overlay: ({ t }) => <Scare t={t} t0={w("e", "sudando")} t1={D("e") + 0.2} text="💦" size={140} top={330} />,
  },
  f: {
    bg: ({ t }) => <Camion t={t} o={{ runners: 0.8, smoke: 1 }} />,
    chars: [yo([{ t: w("f", "familia"), expr: "joy" }]), { who: "chamarra", x: 420, y: SIT, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "sadness" }] }],
    fx: ({ t }) => <Gallina x={180} y={1250} t={t} s={1.2} look={1} />,
    sfx: [{ t: w("f", "vibra"), s: "vibrate", v: 0.5 }, { t: w("f", "otra"), s: "vibrate", v: 0.5 }, { t: w("f", "otra", 1), s: "vibrate", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <NotifBZ t={t} at={w("f", "vibra")} kind="msg" title="Mamá" text="mijo dónde estás" slot={0} />
        <NotifBZ t={t} at={w("f", "otra")} kind="msg" title="Paty" text="CONTESTA" slot={1} />
        <NotifBZ t={t} at={w("f", "otra", 1)} kind="gov" title="ALERTA GOBIERNO" text="Evite el transporte público." slot={2} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Camion t={t} speed={0.7} o={{ patrolAt: 700, walker: true, runners: 0.4, smoke: 1 }} />,
    chars: [
      yo([{ t: 0, expr: "joy" }]),
      { who: "chamarra", x: 420, y: SIT, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "sadness" }] },
      { who: "mayra", x: 120, y: 1520, acts: [{ t: w("g", "ventana"), face: -1 }, { t: 0, expr: "surprise" }] },
      { who: "kevin", x: 980, y: 1520, facing: -1, acts: [{ t: 0, pose: "hold" }, { t: 0, expr: "surprise" }] },
    ],
    fx: ({ t }) => <Gallina x={260} y={1250} t={t} s={1.2} look={1} />,
    sfx: [{ t: w("g", "patrulla"), s: "siren", v: 0.25 }],
  },
  h: {
    bg: ({ t }) => <Camion t={t} speed={0.5} o={{ runners: 0.3, smoke: 1 }} />,
    chars: [
      yo([{ t: w("h", "quitas"), pose: "hold", dur: 1 }, { t: w("h", "quitas") + 0.4, expr: "neutral" }, { t: w("h", "silencio") - 0.3, expr: "surprise" }]),
      { who: "chamarra", x: 420, y: SIT, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "sadness" }, { t: w("h", "mirando"), look: 1 }] },
      { who: "mayra", x: 120, y: 1520, acts: [{ t: w("h", "mirando"), expr: "focus" }] },
      { who: "tere", x: 260, y: 1520, acts: [{ t: 0, pose: "hold" }, { t: w("h", "mirando"), expr: "focus" }] },
      { who: "kevin", x: 980, y: 1520, facing: -1, acts: [{ t: 0, pose: "hold" }, { t: w("h", "mirando"), expr: "focus" }] },
    ],
    fx: ({ t }) => <Gallina x={330} y={1250} t={t} s={1.2} look={1} />,
    overlay: ({ t }) => <Scare t={t} t0={w("h", "mirando")} t1={D("h") + 0.2} text="👀👀👀" size={140} top={330} />,
  },
  i: {
    bg: ({ t }) => (t < w("i", "espejo") - 0.3 ? <Camion t={t} speed={0.3} door={kf(t, [0, 0.4], [1, 0])} shake={kf(t, [0.4, 0.5, 0.9], [0, 1, 0])} /> : <Espejo t={t} />),
    chars: [],
    sfx: [{ t: 0.05, s: "hiss", v: 0.7 }, { t: 0.4, s: "clank", v: 0.9 }],
    overlay: ({ t }) => <Scare t={t} t0={w("i", "nadie")} t1={D("i") + 0.2} text="“NADIE SE BAJA.”" color="#ff3a3a" size={110} top={330} />,
  },
};

// batería visible todo el capítulo
for (const sc of Object.values(scenes)) {
  const O = sc.overlay;
  sc.overlay = ({ t }) => (
    <>
      {O ? <O t={t} /> : null}
      <Bateria pct={87} />
    </>
  );
}

export const bz1: HorrorDef = {
  id: "bz1",
  audio: T.audio,
  scenes,
  hook: "Me subí al camión con audífonos… y el mundo se ACABÓ.",
  hookScene: "c",
  hookAt: 1.5,
  hookSfx: "siren",
  question: "¿Tú te bajarías del camión? SÍ o NO 👇",
};
