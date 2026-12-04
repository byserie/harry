import React from "react";
import { INK } from "../characters/cast";
import { SceneSpec } from "../engine/types";
import { kf } from "../lib/pose";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Cubeta, Pistola, Rifle, Sangre, fire } from "./weapons";
import { Atasco, Barrio, Granja, GraneroRendija } from "./sets3";
import { C, Card, RED, W, fall, hide, showAt } from "./s2c1";
import data from "../data/w2c6.audio.json";

const T = tools(data, "w2c6");
const { w, D } = T;

const Gallina: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={3}>
    <ellipse cx={0} cy={0} rx={30} ry={22} fill="#f4f0e8" />
    <circle cx={24} cy={-20} r={12} fill="#f4f0e8" />
    <path d="M 22 -34 l 4 -8 l 4 8" fill="#e83a3a" />
    <path d="M 34 -20 l 10 3 l -10 3 Z" fill="#f0b030" />
    <path d={`M -30 -6 l -14 ${-6 + Math.sin(t * 20) * 6} l 10 12 Z`} fill="#e8e0d0" />
  </g>
);
const Lata: React.FC<{ x: number; y: number; down?: number }> = ({ x, y, down = 0 }) => (
  <g transform={`translate(${x} ${y + down * 60}) rotate(${down * 120})`} stroke={INK} strokeWidth={3} opacity={1 - down * 0.6}>
    <rect x={-14} y={-40} width={28} height={40} rx={4} fill="#c8c8d0" />
    <rect x={-14} y={-28} width={28} height={14} fill="#e85a3a" />
  </g>
);
const Pastillas: React.FC<{ x?: number; y?: number; s?: number; empty?: boolean }> = ({ x = 0, y = 0, s = 1, empty = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={3}>
    <rect x={-30} y={-20} width={60} height={40} rx={6} fill="#f4f4f8" />
    {[-15, 0, 15].map((d) => (empty ? <circle key={d} cx={d} cy={0} r={6} fill="none" /> : <circle key={d} cx={d} cy={0} r={6} fill="#e8a0c0" />))}
  </g>
);

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => (t < w("a", "ahora") - 0.2 ? <GraneroRendija t={t} /> : <Atasco t={t} />),
    chars: [
      C("glenn", "Glenn", 360, [hide(0), showAt(w("a", "ahora") - 0.2), { t: w("a", "cuenta"), talk: 4 }, ...[0, 0.12, 0.24, 0.36, 0.48].map((d, i) => ({ t: w("a", "temblando") + d, rot: i % 2 ? 3 : -3, dur: 0.1 })), { t: w("a", "temblando") + 0.6, rot: 0, dur: 0.1 }, { t: w("a", "escapa"), expr: "surprise" }, { t: w("a", "escapa"), pose: "cower", dur: 1 }]),
      C("dale", "Dale", 680, [hide(0), showAt(w("a", "ahora") - 0.2), { t: w("a", "cuenta"), expr: "surprise" }, { t: w("a", "embarazada"), expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: 0.1, s: "roar", v: 0.5 }, { t: w("a", "embarazada"), s: "pop", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.1} t1={w("a", "ahora") - 0.2} text="⏪ EN EL CAPÍTULO ANTERIOR" />
        <Card t={t} t0={w("a", "cuenta") - 0.2} t1={w("a", "escapa") - 0.2} text="🤐 GLENN NO AGUANTA" />
        <Card t={t} t0={w("a", "embarazada") - 0.3} t1={D("a") + 0.2} text="🤰 “LORI ESTÁ EMBARAZADA”" color="#ffb0d0" />
      </>
    ),
  },
  b: {
    bg: ({ t }) => (t < w("b", "tira") - 0.2 ? <Granja t={t} /> : <GraneroRendija t={t} />),
    fx: ({ t }) => (
      <W>
        {t > w("b", "gallinas") - 0.2 && t < w("b", "tira") - 0.2 ? <><Gallina x={kf(t, [w("b", "balde"), w("b", "balde") + 2.5], [500, 860])} y={1430} t={t} s={1.3} /><Gallina x={kf(t, [w("b", "balde"), w("b", "balde") + 2.5], [560, 920])} y={1420} t={t} s={1.1} /></> : null}
        {t > w("b", "tira") - 0.2 ? [0, 1, 2].map((i) => <Gallina key={i} x={420 + i * 120} y={kf(t, [w("b", "tira") + i * 0.3, w("b", "tira") + 1 + i * 0.3], [200, 1150])} t={t} s={1.2} />) : null}
      </W>
    ),
    chars: [
      C("patricia", "Patricia", 200, [{ t: 0.2, walk: 820, dur: 4 }, { t: 0.2, pose: "hold", dur: 99 }, { t: w("b", "rompe"), pose: "armsUp", dur: 0.5 }, hide(w("b", "tira") - 0.2)], { holding: () => <Cubeta /> }),
    ],
    sfx: [{ t: w("b", "gallinas"), s: "cluck", v: 0.8 }, { t: w("b", "rompe"), s: "hit", v: 0.6 }, { t: w("b", "tira"), s: "roar", v: 0.9 }, { t: w("b", "tira") + 0.6, s: "cluck", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("b", "gallinas") - 0.2} t1={w("b", "tira") - 0.2} text="🐔 GALLINAS VIVAS" />
        <Card t={t} t0={w("b", "tira") - 0.1} t1={D("b") + 0.2} text={t > w("b", "mascotas") ? "😨 COMO SI FUERAN MASCOTAS" : "🍗 COMIDA PARA LOS MUERTOS"} color={RED} />
      </>
    ),
  },
  c: {
    bg: ({ t }) => <Granja t={t} barn={false} />,
    fx: ({ t }) => {
      const hits = [w("c", "andrea", 1) + 0.6, w("c", "todas") - 0.2, w("c", "una", 2), w("c", "otra", 1)];
      return <W>{[0, 1, 2, 3].map((i) => <Lata key={i} x={680 + i * 120} y={1260} down={kf(t, [hits[i], hits[i] + 0.3], [0, 1])} />)}</W>;
    },
    chars: [
      C("zombi1", "", 900, [], { ghost: true, y: 1300 }),
      C("shaneb", "Shane", 160, [{ t: w("c", "latas"), pose: "point", dur: 1 }, { t: w("c", "respira"), talk: 2 }, { t: w("c", "pienses"), pose: "point", dur: 1 }, { t: w("c", "todas"), expr: "joy" }]),
      C("andrea", "Andrea", 360, [{ t: w("c", "falla") - 0.2, pose: "hold", dur: 1.6 }, { t: w("c", "falla") + 1.4, expr: "anger" }, { t: w("c", "respira"), expr: "focus" }, { t: w("c", "todas") - 0.4, pose: "hold", dur: 99 }, { t: w("c", "todas"), expr: "joy" }], { holding: (t) => <Pistola k={fire(t, [w("c", "falla"), w("c", "falla") + 0.7, w("c", "andrea", 1) + 0.6, w("c", "todas") - 0.2, w("c", "una", 2), w("c", "otra", 1)])} /> }),
    ],
    sfx: [{ t: w("c", "falla"), s: "shot", v: 0.6 }, { t: w("c", "falla") + 0.7, s: "shot", v: 0.6 }, { t: w("c", "todas") - 0.2, s: "shot", v: 0.7 }, { t: w("c", "una", 2), s: "shot", v: 0.7 }, { t: w("c", "otra", 1), s: "shot", v: 0.7 }, { t: w("c", "otra", 1) + 0.1, s: "clank", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("c", "falla") - 0.2} t1={w("c", "respira") - 0.2} text="❌ FALLA… Y FALLA" />
        <Card t={t} t0={w("c", "respira") - 0.1} t1={w("c", "todas") - 0.3} text="🫁 “RESPIRÁ, NO PIENSES”" color="#7dff9a" />
        <Card t={t} t0={w("c", "todas") - 0.2} t1={D("c") + 0.2} text="🎯🎯🎯 ¡LE PEGA A TODAS!" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => <Barrio t={t} />,
    chars: [
      C("andrea", "Andrea", 300, [{ t: w("d", "apunta") - 0.2, pose: "hold", dur: 99 }, { t: w("d", "tranquila"), expr: "focus" }], { holding: (t) => <Pistola k={fire(t, [w("d", "uno"), w("d", "dos"), w("d", "tres")])} /> }),
      C("zombi2", "", 760, [], { ghost: true }),
      C("shaneb", "Shane", 100, [{ t: w("d", "impresionado") - 0.3, expr: "surprise" }], { holding: () => <Rifle /> }),
      C("zombi1", "", 700, [hide(0), showAt(w("d", "muertos")), { t: w("d", "muertos"), walk: 600, dur: 2 }, fall(w("d", "uno") + 0.05, 90)], { facing: -1 }),
      C("zombi5", "", 900, [hide(0), showAt(w("d", "muertos") + 0.3), { t: w("d", "muertos") + 0.3, walk: 760, dur: 2 }, fall(w("d", "dos") + 0.05, 90)], { facing: -1 }),
      C("zombi3", "", 1100, [hide(0), showAt(w("d", "muertos") + 0.6), { t: w("d", "muertos") + 0.6, walk: 920, dur: 2 }, fall(w("d", "tres") + 0.05, 90)], { facing: -1 }),
    ],
    fx: ({ t }) => (
      <>
        <Sangre t={t} t0={w("d", "uno") + 0.05} x={610} y={1340} s={0.8} seed={1} />
        <Sangre t={t} t0={w("d", "dos") + 0.05} x={770} y={1340} s={0.8} seed={2} />
        <Sangre t={t} t0={w("d", "tres") + 0.05} x={930} y={1340} s={0.8} seed={3} />
      </>
    ),
    sfx: [{ t: w("d", "muertos"), s: "roar", v: 0.6 }, { t: w("d", "uno"), s: "shot", v: 0.9 }, { t: w("d", "dos"), s: "shot", v: 0.9 }, { t: w("d", "tres"), s: "shot", v: 0.9 }],
    shake: [[w("d", "uno"), 0.3, 0.2], [w("d", "dos"), 0.3, 0.2], [w("d", "tres"), 0.3, 0.2]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("d", "muertos") - 0.2} t1={w("d", "uno") - 0.1} text="🏚️ SALEN DE LAS CASAS" color={RED} />
        <Card t={t} t0={w("d", "uno") - 0.1} t1={w("d", "shane", 1) - 0.1} text={t > w("d", "tres") ? "🎯 1… 2… 3…" : t > w("d", "dos") ? "🎯 1… 2…" : "🎯 1…"} />
        <Card t={t} t0={w("d", "impresionado") - 0.4} t1={D("d") + 0.2} text="😮 ANDREA, FRANCOTIRADORA" color="#7dff9a" />
      </>
    ),
  },
  e: {
    bg: ({ t }) => <Granja t={t} barn={false} />,
    chars: [
      C("glenn", "Glenn", 200, [{ t: 0.3, pose: "point", dur: 1.4 }, { t: 0, expr: "sadness" }, hide(w("e", "traga") - 0.3)], { holding: (t) => (t < w("e", "traga") ? <Pastillas s={0.8} /> : null) }),
      C("lori", "Lori", 480, [{ t: 0, talk: 2.4 }, { t: 0, expr: "sadness" }, { t: w("e", "traga"), pose: "hold", dur: 2 }, { t: w("e", "arrodilla"), pose: "cower", dur: 99 }, { t: w("e", "vomita"), expr: "anger" }], { facing: -1, holding: (t) => (t > w("e", "pastillas") && t < w("e", "arrodilla") ? <Pastillas s={0.8} /> : null) }),
    ],
    fx: ({ t }) => (t > w("e", "vomita") ? <W><ellipse cx={kf(t, [w("e", "vomita"), w("e", "vomita") + 0.3], [470, 420])} cy={1590} rx={kf(t, [w("e", "vomita"), w("e", "vomita") + 0.5], [10, 70])} ry={16} fill="#c8c060" stroke={INK} strokeWidth={3} />{[0, 1, 2].map((i) => <circle key={i} cx={400 + i * 24} cy={1588} r={6} fill="#e8a0c0" />)}</W> : null),
    sfx: [{ t: w("e", "traga"), s: "pop", v: 0.5 }, { t: w("e", "vomita"), s: "splash", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={0.2} t1={w("e", "traga") - 0.2} text="💊 PASTILLAS PARA NO SEGUIR" color={RED} />
        <Card t={t} t0={w("e", "arrodilla") - 0.2} t1={D("e") + 0.2} text="🤮 LAS VOMITA TODAS" />
      </>
    ),
  },
  f: {
    bg: ({ t }) => <Granja t={t} barn={false} />,
    fx: ({ t }) => (t < w("f", "lori") ? <W><g transform="translate(260 1560)" stroke={INK} strokeWidth={5}><path d="M -50 -100 L 50 -100 L 40 0 L -40 0 Z" fill="#6a6a72" /></g>{t > w("f", "caja") - 0.2 ? <Pastillas x={260} y={1430} s={kf(t, [w("f", "caja") - 0.2, w("f", "caja") + 0.3], [0.6, 1.6])} empty /> : null}</W> : null),
    chars: [
      C("rick", "Rick", 400, [{ t: w("f", "encuentra"), pose: "cower", dur: 1.4 }, { t: w("f", "vacia"), expr: "surprise" }, { t: w("f", "directo") - 0.2, walk: 600, dur: 0.6 }, { t: w("f", "pregunta"), talk: 1.2 }, { t: w("f", "pregunta"), pose: "hold", dur: 1.4 }], { holding: (t) => (t > w("f", "vacia") ? <Pastillas s={0.7} empty /> : null) }),
      C("lori", "Lori", 900, [hide(0), showAt(w("f", "lori")), { t: w("f", "confiesa"), talk: 4 }, { t: 0, expr: "sadness" }, { t: w("f", "mundo"), pose: "sad", dur: 99 }], { facing: -1 }),
    ],
    sfx: [{ t: w("f", "caja"), s: "paper", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("f", "caja") - 0.2} t1={w("f", "lori") - 0.2} text="🗑️ LA CAJA VACÍA" />
        <Card t={t} t0={w("f", "confiesa") - 0.2} t1={D("f") + 0.2} text="🤰 “ESTOY EMBARAZADA”" color="#ffb0d0" />
      </>
    ),
  },
  g: {
    bg: ({ t }) => <Granja t={t} barn={false} />,
    chars: [
      C("rick", "Rick", 400, [{ t: w("g", "voz"), talk: 1.4 }, { t: w("g", "shane"), expr: "focus" }, { t: w("g", "verdad"), expr: "sadness" }, { t: w("g", "callado"), pose: "sad", dur: 99 }, { t: w("g", "sabia") - 0.5, talk: 1 }]),
      C("lori", "Lori", 680, [{ t: w("g", "verdad"), talk: 3 }, { t: 0, expr: "sadness" }, { t: w("g", "muerto"), pose: "cower", dur: 1.4 }, { t: w("g", "sabia"), expr: "surprise" }], { facing: -1 }),
    ],
    sfx: [{ t: w("g", "shane"), s: "heartbeat", v: 0.9 }, { t: w("g", "callado"), s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("g", "estuviste") - 0.2} t1={w("g", "verdad") - 0.2} text={"🤠 “¿ESTUVISTE CON SHANE?”"} color={RED} />
        <Card t={t} t0={w("g", "verdad") - 0.1} t1={w("g", "callado") - 0.2} text={"💔 “SÍ… TE CREÍA MUERTO”"} color="#ffb0d0" />
        <Card t={t} t0={w("g", "sabia") - 0.5} t1={D("g") + 0.2} text="😶 “YA LO SABÍA”" />
      </>
    ),
  },
  h: {
    bg: ({ t }) => <Granja t={t} />,
    chars: [
      C("dale", "Dale", 300, [{ t: 0.1, talk: 3 }, { t: w("h", "otis"), pose: "point", dur: 1.4 }, { t: w("h", "acerca"), expr: "surprise" }, { t: w("h", "acerca") + 0.4, walk: 220, dur: 0.6 }]),
      C("shaneb", "Shane", 800, [{ t: 0, expr: "focus" }, { t: w("h", "acerca"), walk: 460, dur: 1 }, { t: w("h", "capaz") - 0.3, talk: 4 }, { t: w("h", "capaz"), expr: "anger" }, { t: w("h", "rifle"), pose: "hold", dur: 99 }], { facing: -1, holding: () => <Rifle /> }),
    ],
    sfx: [{ t: w("h", "acerca"), s: "step", v: 0.6 }, { t: w("h", "capaz"), s: "heartbeat", v: 1 }],
    shake: [[w("h", "vos") - 0.1, 0.3, 0.3]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("h", "otis") - 0.3} t1={w("h", "acerca") - 0.2} text={"👁️ “SÉ LO QUE PASÓ CON OTIS”"} />
        <Card t={t} t0={w("h", "capaz") - 0.4} t1={D("h") + 0.2} text={"😈 “¿QUÉ TE HARÍA A VOS?”"} color={RED} />
      </>
    ),
  },
  i: {
    bg: ({ t }) => <Granja t={t} />,
    chars: [
      C("maggie", "Maggie", 640, [{ t: w("i", "enfurece"), expr: "anger" }, { t: w("i", "grita"), talk: 2.4 }, { t: w("i", "grita"), pose: "angry", dur: 2.4 }], { facing: -1 }),
      C("glenn", "Glenn", 360, [{ t: w("i", "grita"), expr: "sadness" }, { t: w("i", "baja"), pose: "sad", dur: 99 }]),
    ],
    sfx: [{ t: w("i", "grita"), s: "whoosh", v: 0.5 }],
    overlay: ({ t }) => <Card t={t} t0={w("i", "enfurece") - 0.2} t1={D("i") + 0.2} text={"😡 “¡CONFIÉ EN VOS!”"} color={RED} />,
  },
  j: {
    bg: ({ t }) => <Granja t={t} night />,
    fx: ({ t }) =>
      t > w("j", "sacude") - 0.3 ? (
        <W>
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M ${820 + (i % 2) * 480} ${780 + i * 60} q ${i % 2 ? 30 : -30} 30 0 60`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.5 + 0.5 * Math.sin(t * 14 + i)} />
          ))}
        </W>
      ) : null,
    chars: [
      C("rick", "Rick", 160, [{ t: w("j", "pide"), talk: 3 }, { t: w("j", "bebe"), pose: "hold", dur: 1.2 }, { t: w("j", "sacude"), look: 1 }]),
      C("hershel", "Hershel", 440, [{ t: w("j", "responde"), expr: "sadness" }, { t: w("j", "sacude"), look: 1 }], { facing: -1 }),
      C("zombi1", "", 1060, [], { ghost: true }),
    ],
    sfx: [...[0, 0.4, 0.7, 1.1, 1.5, 1.8].map((d) => ({ t: w("j", "sacude") + d, s: "knock" as const, v: 0.9 })), { t: w("j", "golpes"), s: "roar", v: 0.6 }],
    shake: [[w("j", "sacude"), 0.4, 2]],
    overlay: ({ t }) => (
      <>
        <Card t={t} t0={w("j", "siempre") - 0.4} t1={w("j", "responde") - 0.2} text="🏡 “QUEDARNOS PARA SIEMPRE”" />
        <Card t={t} t0={w("j", "sacude") - 0.2} t1={D("j") + 0.2} text="🚪💥 EL GRANERO SE SACUDE" color={RED} />
      </>
    ),
  },
};

export const w2c6: HorrorDef = {
  id: "w2c6",
  audio: T.audio,
  scenes,
  hook: "Rick le preguntó a Lori… si estuvo con SHANE.",
  hookScene: "g",
  hookAt: w("g", "verdad") + 0.6,
  hookSfx: "heartbeat",
  question: "¿Rick va a enfrentar a Shane? 👇",
  cta: "Sígueme para el Capítulo 7 👆",
  part: "T2 · CAP 6",
  dyn: true,
};
