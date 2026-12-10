import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Horda } from "../twd/sets2";
import { Ballesta, Cuchillo } from "../twd/weapons";
import { Celdas } from "../twd3/sets4";
import { Alexandria } from "../twd5/sets6";
import { Hilltop } from "../twd6/sets7";
import { Enfermeria } from "../twd8/sets9";
import { Tronco } from "../twd9/sets10";
import { C, Card, RED, W, hide, showAt } from "../twd3/kit";
import data from "../data/w10c4.audio.json";

const T = tools(data, "w10c4");
const { w, D } = T;

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <Hilltop t={t} night />,
    chars: [C("daryl9", "Daryl", 320, [{ t: 0, expr: "surprise" }], { holding: () => <Ballesta /> }), C("lydia", "Lydia", 600, [{ t: 0, expr: "surprise" }])],
    fx: ({ t }) => <W><Tronco x={800} y={1300} rot={-20} /></W>,
    sfx: [{ t: w("a", "cae"), s: "crash", v: 0.8 }],
    shake: [[w("a", "cae"), 14, 0.5]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO *ANTERIOR*" />
        <Card t={t} t0={w("a", "ahora") - 0.2} t1={D("a") + 0.2} text="🌳 *UN ÁRBOL GIGANTE CAE*" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => <Hilltop t={t} night />,
    chars: [C("earl", "Earl", 360, [{ t: 0, expr: "surprise" }]), C("alden", "Alden", 640, [{ t: 0, expr: "surprise" }], { facing: -1 })],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    fx: ({ t }) => <W><Tronco x={700} y={1250} rot={-10} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("b", "los") - 0.2} text="🧱 *ROMPE LA PARED*" />
        <Card t={t} t0={w("b", "los") - 0.2} t1={D("b") + 0.2} text="🧟 *¡ENTRAN LOS MUERTOS!*" color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Hilltop t={t} night />,
    chars: [C("daryl9", "Daryl", 260, [{ t: 0, expr: "focus" }, { t: 0.2, pose: "hold", dur: 3 }], { holding: () => <Ballesta /> }), C("lydia", "Lydia", 500, [{ t: 0, expr: "focus" }], { holding: () => <Cuchillo /> }), C("magna", "Magna", 740, [{ t: 0, expr: "focus" }], { facing: -1 })],
    under: ({ t }) => <W><Horda t={t} k={0.7} /></W>,
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("c", "pelean") - 0.2} text="🏃 *TODOS A LA PARED*" />
        <Card t={t} t0={w("c", "pelean") - 0.2} t1={D("c") + 0.2} text="⚔️ *PELEAN JUNTOS*" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Hilltop t={t} night />,
    chars: [C("lydia", "Lydia", 360, [{ t: 0, expr: "focus" }], { holding: () => <Cuchillo /> }), C("alden", "Alden", 720, [{ t: 0, expr: "joy" }, { t: w("d", "algunos"), expr: "joy" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("d", "algunos") - 0.2} text="🦸 *LYDIA SALVA A VARIOS*" />
        <Card t={t} t0={w("d", "algunos") - 0.2} t1={D("d") + 0.2} text="🤝 *EMPIEZAN A CONFIAR*" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("lydia", "Lydia", 540, [{ t: 0, expr: "sadness" }, { t: w("e", "que"), pose: "sad", dur: 2 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "que") - 0.2} text="😔 *LYDIA PIENSA…*" />
        <Card t={t} t0={w("e", "que") - 0.2} t1={D("e") + 0.2} text="💭 «*VIENEN POR MÍ*»" color={RED} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [C("negan9", "Negan", 380, [{ t: 0, expr: "neutral" }, { t: 0.2, pose: "sit", dur: 99 }]), C("gabriel", "Gabriel", 760, [{ t: 0, expr: "anger" }, { t: w("f", "le"), talk: 2 }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("f", "tenés") - 0.2} text="🔒 *NEGAN EN LA CELDA*" />
        <Card t={t} t0={w("f", "tenés") - 0.2} t1={D("f") + 0.2} text="⚖️ «*TENÉS QUE PAGAR*»" color={RED} />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("margo", "Margo", 320, [{ t: 0, expr: "anger" }]), C("aaron", "Aaron", 560, [{ t: 0, expr: "anger" }]), C("tammy", "Tammy", 800, [{ t: 0, expr: "anger" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("g", "castigar") - 0.2} text="😠 *ALGUNOS QUIEREN…*" />
        <Card t={t} t0={w("g", "castigar") - 0.2} t1={D("g") + 0.2} text="👊 *CASTIGARLO POR SU CUENTA*" color={RED} />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Alexandria t={t} />,
    chars: [C("brandon", "Brandon", 540, [{ t: 0, expr: "joy" }, { t: w("h", "quiere"), pose: "cheer", dur: 1.6 }])],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("h", "quiere") - 0.2} text="😃 *BRANDON ADMIRA A NEGAN*" />
        <Card t={t} t0={w("h", "quiere") - 0.2} t1={D("h") + 0.2} text="🔓 *QUIERE AYUDARLO*" />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [C("negan9", "Negan", 380, [{ t: 0, expr: "neutral" }, { t: 0.2, pose: "think", dur: 3 }]), C("brandon", "Brandon", 760, [{ t: 0, expr: "joy" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("i", "pero") - 0.2} text="🤨 *NEGAN NO CONFÍA*" />
        <Card t={t} t0={w("i", "pero") - 0.2} t1={D("i") + 0.2} text="⏳ *PERO NO QUIERE MORIR ADENTRO*" />
      </>
    ),
  },
  j: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("daryl9", "Daryl", 340, [{ t: 0, expr: "focus" }, { t: w("j", "le"), talk: 2.5 }]), C("lydia", "Lydia", 700, [{ t: 0, expr: "sadness" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("j", "no") - 0.2} text="🗣️ *DARYL HABLA CON LYDIA*" />
        <Card t={t} t0={w("j", "no") - 0.2} t1={D("j") + 0.2} text="🫂 «*NO TENÉS QUE PAGAR*»" />
      </>
    ),
  },
  k: {
    bg: ({ t }) => <Hilltop t={t} />,
    chars: [C("lydia", "Lydia", 360, [{ t: 0, expr: "sadness" }, { t: w("k", "le"), talk: 2.5 }]), C("daryl9", "Daryl", 700, [{ t: 0, expr: "joy" }], { facing: -1 })],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("k", "vos") - 0.2} text="😢 *LYDIA LLORA*" />
        <Card t={t} t0={w("k", "vos") - 0.2} t1={D("k") + 0.2} text="❤️ «*SOS MI FAMILIA*»" />
      </>
    ),
  },
  l: {
    bg: ({ t }) => <Enfermeria t={t} />,
    chars: [C("siddiq", "Siddiq", 540, [{ t: 0, expr: "surprise" }, { t: w("l", "recuerda"), expr: "sadness" }])],
    sfx: [{ t: w("l", "recuerda"), s: "heartbeat", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("l", "recuerda") - 0.2} text="😰 *SIDDIQ, PESADILLAS*" />
        <Card t={t} t0={w("l", "recuerda") - 0.2} t1={D("l") + 0.2} text="🎡 *RECUERDA LA FERIA*" color={RED} />
      </>
    ),
  },
  m: {
    bg: ({ t }) => <Celdas t={t} />,
    chars: [C("negan9", "Negan", 540, [{ t: 0, expr: "focus" }, { t: w("m", "está"), look: 1 }])],
    sfx: [{ t: w("m", "está"), s: "creak", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("m", "está") - 0.2} text="🚪 *NEGAN MIRA LA PUERTA*" />
        <Card t={t} t0={w("m", "está") - 0.2} t1={D("m") + 0.2} text="🏃 *PIENSA EN ESCAPAR*" color={RED} />
      </>
    ),
  },
};

export const w10c4: HorrorDef = {
  id: "w10c4",
  audio: T.audio,
  scenes,
  hook: "Un árbol gigante rompió la pared de Hilltop.",
  hookScene: "a",
  hookAt: w("a", "árbol"),
  hookSfx: "heartbeat",
  question: "¿Negan merece otra oportunidad? SÍ o NO 👇",
  cta: "Sígueme para el Capítulo 5 👆",
  part: "T10 · CAP 4",
  dyn: true,
};

void hide;
void showAt;
void W;
void RED;
