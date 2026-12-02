import { AbsoluteFill } from "remotion";
import { SceneSpec } from "../engine/types";
import { kf } from "../lib/pose";
import { FONT } from "../lib/font";
import { HorrorDef, Scare } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Atlanta, Campamento, OpinionBg, Tanque } from "./sets";
import { Alcantarilla, Asilo, AutoRojo, Azotea, Bosque, CDCFuera, Explosion, Horda, Laboratorio, Lluvia, Obra, TiendaDepto } from "./sets2";
import { Cocina } from "../terror/sets4";
import type { FC } from "react";
import { Ballesta, Blanco, Escopeta, Granada, Hacha, Pico, Pistola, Rifle, Sangre, burst, fire } from "./weapons";
/** Pone un arma en la mano desde `from` (hasta `to`), con fogonazos en `shots`. */
const arm = (c: Ch, W: FC<{ k?: number }>, from = -1, shots: number[] = [], to = 1e9): Ch => ({ ...c, holding: (t) => (t >= from && t < to ? <W k={fire(t, shots)} /> : null) });
const S = (ts: number[], s: "shot" | "arrow" | "hit" = "shot", v = 0.7) => ts.map((t) => ({ t, s, v }));
const Blood: FC<{ t: number; at: [number, number, number, number?][] }> = ({ t, at }) => <>{at.map(([t0, x, y, sc = 1], i) => <Sangre key={i} t={t} t0={t0} x={x} y={y} s={sc} seed={i + 1} />)}</>;
import a2 from "../data/twd2.audio.json";
import a3 from "../data/twd3.audio.json";
import a4 from "../data/twd4.audio.json";
import a5 from "../data/twd5.audio.json";
import a6 from "../data/twd6.audio.json";

type Ch = SceneSpec["chars"][number];
type Who = Ch["who"];

const Card: React.FC<{ t: number; t0: number; t1: number; text: string; color?: string }> = ({ t, t0, t1, text, color = "#ffe14d" }) => {
  const k = kf(t, [t0, t0 + 0.25, t1 - 0.2, t1], [0, 1, 1, 0]);
  if (k <= 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 280, pointerEvents: "none" }}>
      <div style={{ opacity: k, scale: String(0.7 + 0.3 * k), background: color, color: "#1b1b2f", fontFamily: FONT, fontWeight: 700, fontSize: 68, padding: "12px 40px", borderRadius: 26, border: "8px solid #1b1b2f", rotate: "-3deg", boxShadow: "0 12px 0 rgba(0,0,0,0.4)", textAlign: "center" }}>{text}</div>
    </AbsoluteFill>
  );
};
/** Personaje que entra caminando desde un costado y gesticula. */
const enter = (who: Who, x: number, at: number, from: number, extra: Ch["acts"] = [], facing: 1 | -1 = 1): Ch => ({ who, x: from, y: 1580, facing, show: false, acts: [{ t: at - 0.05, show: true }, { t: at, walk: x, dur: 1.2 }, ...extra] });
const stand = (who: Who, x: number, extra: Ch["acts"] = [], facing: 1 | -1 = 1): Ch => ({ who, x, y: 1580, facing, acts: extra });
const opinion = (w: (s: string, word: string) => number, D: (s: string) => number, sc: string, kind: "opinion" | "detalle" = "opinion"): SceneSpec => ({
  bg: ({ t }) => <OpinionBg t={t} />,
  chars: [{ who: "yobz", x: 540, y: 1700, s: 1.9, acts: [{ t: 0, talk: 40 }, { t: 0, expr: kind === "opinion" ? "joy" : "focus" }, { t: 1.5, pose: "point", dur: 1.2 }, { t: D(sc) * 0.55, pose: "think", dur: 2 }] }],
  overlay: ({ t }) => <Card t={t} t0={0} t1={D(sc) + 0.2} text={kind === "opinion" ? "💬 MI OPINIÓN" : "🔎 DETALLE QUE QUIZÁS NO VISTE"} color={kind === "opinion" ? "#ffe14d" : "#9ad8ff"} />,
});
void stand;

// ================================================================ CAP 2 · TRIPAS
const T2 = tools(a2, "twd2");
const c2: Record<string, SceneSpec> = (() => {
  const { w, D } = T2;
  return {
    a: {
      bg: ({ t }) => (t < w("a", "callejon") ? <Tanque t={t} radio={1} /> : <Atlanta t={t} />),
      chars: [
        { who: "rick", x: 400, y: 1600, acts: [{ t: 0, pose: "cower" }, { t: w("a", "callejon") - 0.1, move: { x: -200, y: 1580 }, dur: 0.01 }, { t: w("a", "callejon"), pose: "stand" }, { t: w("a", "callejon"), walk: 900, dur: 2, run: true }] },
        enter("glenn", 300, w("a", "guia"), -300, [{ t: w("a", "guia") + 1.2, pose: "wave", dur: 2 }, { t: 0, expr: "joy" }]),
      ],
      sfx: [{ t: 0.2, s: "static", v: 0.5 }],
      overlay: ({ t }) => <Card t={t} t0={w("a", "glenn") - 0.2} t1={w("a", "pizzas") + 1.2} text="🍕 GLENN" />,
    },
    b: {
      bg: ({ t }) => <TiendaDepto t={t} bang={1} />,
      chars: [
        stand("andrea", 140, [{ t: w("b", "furiosos"), expr: "anger" }, { t: w("b", "disparo"), pose: "point", dur: 1.4 }]),
        stand("tdog", 380, [{ t: w("b", "furiosos"), expr: "anger" }]),
        stand("rick", 760, [{ t: w("b", "furiosos"), expr: "sadness" }, { t: w("b", "rodeados"), look: -1 }], -1),
      ],
      sfx: [{ t: w("b", "rodeados"), s: "knock", v: 0.7 }],
      overlay: ({ t }) => (
        <>
          <Scare t={t} t0={w("b", "rodeados")} t1={w("b", "caos") - 0.2} text="🧟 RODEADOS" size={110} top={300} />
          <Card t={t} t0={w("b", "collar") - 0.2} t1={D("b") + 0.2} text="🧜‍♀️ COLLAR PARA AMY" color="#9ad8ff" />
        </>
      ),
    },
    c: {
      bg: ({ t }) => <Azotea t={t} cuffs={kf(t, [w("c", "esposa"), w("c", "esposa") + 0.3], [0, 1])} />,
      chars: [
        arm(stand("merle", 700, [{ t: 0, expr: "joy" }, { t: 0.3, pose: "point", dur: 2.4 }, { t: w("c", "pare"), face: -1 }, { t: w("c", "golpea"), walk: 520, dur: 0.4, run: true }, { t: w("c", "golpea") + 0.3, pose: "point", dur: 0.5 }, { t: w("c", "esposa"), move: { x: 760 }, dur: 0.3 }, { t: w("c", "esposa"), pose: "cower", dur: 6 }, { t: w("c", "esposa"), expr: "anger" }], 1), Rifle, -1, burst(0.4, 4, 0.5), w("c", "esposa")),
        stand("tdog", 360, [{ t: w("c", "pare"), talk: 1.5 }, { t: w("c", "golpea") + 0.3, rot: -20, dur: 0.2 }, { t: w("c", "golpea") + 0.6, rot: 0, dur: 0.3 }]),
        arm(enter("rick", 620, w("c", "sorprende") - 0.6, -300, [{ t: w("c", "sorprende") + 0.6, pose: "point", dur: 1.5 }, { t: 0, expr: "focus" }]), Pistola),
      ],
      fx: ({ t }) => <Blood t={t} at={[[w("c", "sangrar"), 380, 1330, 0.8]]} />,
      sfx: [...S(burst(0.4, 4, 0.5)), { t: w("c", "golpea") + 0.3, s: "hit", v: 0.8 }, { t: w("c", "sangrar"), s: "hit", v: 0.7 }, { t: w("c", "esposa"), s: "clank", v: 0.7 }],
    },
    d: {
      bg: ({ t }) => (t < w("d", "salen") - 0.3 ? <TiendaDepto t={t} bang={1} /> : <Atlanta t={t} horde={1} />),
      chars: [
        arm(stand("rick", 420, [{ t: w("d", "idea"), pose: "think", dur: 2 }, { t: w("d", "abre"), pose: "armsUp", dur: 0.4 }, { t: w("d", "abre") + 0.4, pose: "point", dur: 0.4 }, { t: w("d", "salen") - 0.3, move: { x: 380 }, dur: 0.01 }, { t: w("d", "salen"), walk: 620, dur: 6 }, { t: w("d", "salen"), expr: "focus" }]), Hacha, w("d", "hacha")),
        stand("glenn", 680, [{ t: w("d", "hacha") - 0.2, walk: 860, dur: 0.5 }, { t: w("d", "embarran"), expr: "sadness" }, { t: w("d", "salen") - 0.3, move: { x: 560 }, dur: 0.01 }, { t: w("d", "salen"), walk: 780, dur: 6 }], -1),
      ],
      fx: ({ t }) => (t < w("d", "salen") - 0.3 ? <Blood t={t} at={[[w("d", "abre") + 0.4, 560, 1560, 1.2], [w("d", "abre") + 0.8, 500, 1580], [w("d", "embarran"), 400, 1350, 0.7], [w("d", "embarran") + 0.3, 680, 1360, 0.7]]} /> : null),
      sfx: [{ t: w("d", "abre") + 0.4, s: "hit", v: 0.8 }, { t: w("d", "abre") + 0.8, s: "hit", v: 0.8 }],
      overlay: ({ t }) => (
        <>
          <Scare t={t} t0={w("d", "oler")} t1={w("d", "hacha") - 0.2} text="👃🤢" size={180} top={300} />
          <Card t={t} t0={w("d", "hacha") - 0.2} t1={w("d", "salen") - 0.3} text="🪓 HACHA DE BOMBEROS" color="#ff8a8a" />
          <Scare t={t} t0={w("d", "funciona")} t1={D("d") + 0.2} text="¡FUNCIONA!" color="#7dff9a" size={110} top={300} />
        </>
      ),
    },
    e: {
      bg: ({ t }) => (t < w("e", "correr") ? <Atlanta t={t} horde={1} /> : <Obra t={t} />),
      chars: [
        arm({ who: "rick", x: 380, y: 1580, acts: [{ t: w("e", "llover"), expr: "surprise" }, { t: w("e", "olerlos"), look: -1 }, { t: w("e", "abrirse") - 0.2, pose: "armsUp", dur: 0.3 }, { t: w("e", "abrirse") + 0.1, pose: "point", dur: 0.3 }, { t: w("e", "abrirse") + 0.4, pose: "armsUp", dur: 0.3 }, { t: w("e", "abrirse") + 0.7, pose: "point", dur: 0.3 }, { t: w("e", "correr"), walk: 900, dur: 1.5, run: true }] }, Hacha),
        { who: "zombi1", x: 180, y: 1580, show: false, acts: [{ t: w("e", "olerlos") - 0.6, show: true }, { t: w("e", "olerlos") - 0.6, walk: 270, dur: 0.6 }, { t: w("e", "abrirse") + 0.1, rot: -85, dur: 0.3 }, { t: w("e", "abrirse") + 0.1, move: { y: 1640 }, dur: 0.3 }, { t: w("e", "correr"), show: false }] },
        { who: "glenn", x: 560, y: 1580, acts: [{ t: w("e", "llover"), expr: "surprise" }, { t: w("e", "correr"), walk: 1100, dur: 1.5, run: true }] },
      ],
      fx: ({ t }) => (t < w("e", "correr") ? <Blood t={t} at={[[w("e", "abrirse") + 0.15, 250, 1360], [w("e", "abrirse") + 0.75, 220, 1600, 1.3]]} /> : null),
      sfx: [{ t: w("e", "llover"), s: "thunder", v: 0.6 }, { t: w("e", "olerlos"), s: "roar", v: 0.5 }, ...S([w("e", "abrirse") + 0.1, w("e", "abrirse") + 0.7], "hit", 0.8)],
      overlay: ({ t }) => <Lluvia t={t} k={kf(t, [w("e", "llover") - 0.3, w("e", "llover") + 0.5], [0, 1])} />,
    },
    f: {
      bg: ({ t }) => (t < w("f", "rick") ? <AutoRojo t={t} x={kf(t, [0, w("f", "rick")], [300, 900])} /> : <TiendaDepto t={t} />),
      chars: [
        { who: "andrea", x: 300, y: 1580, show: false, acts: [{ t: w("f", "baja") - 0.2, show: true }, { t: w("f", "baja"), walk: 1500, dur: 2, run: true }] },
        { who: "tdog", x: 100, y: 1580, show: false, acts: [{ t: w("f", "baja"), show: true }, { t: w("f", "baja") + 0.2, walk: 1500, dur: 2.2, run: true }] },
      ],
      sfx: [{ t: 0.3, s: "whistle", v: 0.5 }, { t: 1.2, s: "whistle", v: 0.5 }, { t: w("f", "escapa"), s: "whoosh", v: 0.6 }],
      overlay: ({ t }) => <Scare t={t} t0={0.3} t1={w("f", "rick")} text="🚨 ¡ALARMA!" color="#ffe040" size={110} top={300} />,
    },
    g: {
      bg: ({ t }) => (t < w("g", "alcantarilla") - 0.4 || t > w("g", "merle", 1) - 0.3 ? <Azotea t={t} cuffs={1} door={t > w("g", "rompen") ? 1 : 0} /> : <Alcantarilla t={t} fall={kf(t, [w("g", "alcantarilla") - 0.3, w("g", "alcantarilla") + 0.8], [0, 1])} />),
      chars: [{ who: "merle", x: 760, y: 1580, show: false, acts: [{ t: w("g", "merle", 1) - 0.3, show: true }, { t: 0, pose: "cower" }, { t: 0, expr: "anger" }, { t: w("g", "gritando"), talk: 3 }] }],
      sfx: [{ t: w("g", "alcantarilla"), s: "chime", v: 0.5 }, { t: w("g", "rompen"), s: "crash", v: 0.7 }],
      overlay: ({ t }) => <Scare t={t} t0={w("g", "rompen")} t1={D("g") + 0.2} text="🔑❌" size={170} top={300} />,
    },
    h: {
      bg: ({ t }) => <Atlanta t={t} />,
      chars: [stand("rick", 360, [{ t: 0, expr: "sadness" }]), stand("tdog", 600, [{ t: 0, expr: "sadness" }, { t: w("h", "hermano"), look: -1 }], -1)],
      overlay: ({ t }) => <Scare t={t} t0={w("h", "hermano")} t1={D("h") + 0.2} text="😬 SU HERMANO…" color="#ffd0c0" size={96} top={300} />,
    },
    i: opinion(w, D, "i", "detalle"),
    j: opinion(w, D, "j"),
  };
})();
export const twd2: HorrorDef = { id: "twd2", audio: T2.audio, scenes: c2, hook: "Para escapar, tuvo que disfrazarse de MUERTO.", hookScene: "d", hookAt: 10, hookSfx: "roar", question: "¿Ustedes hubieran dejado a Merle? SÍ o NO 👇", cta: "Sígueme para el Capítulo 3 👆", part: "T1 · CAP 2", dyn: true };

// ================================================================ CAP 3 · DÍSELO A LAS RANAS
const T3 = tools(a3, "twd3");
const c3: Record<string, SceneSpec> = (() => {
  const { w, D } = T3;
  return {
    a: { bg: ({ t }) => <Campamento t={t} />, chars: [stand("dale", 200, [{ t: w("a", "dale"), pose: "wave", dur: 2 }, { t: 0, expr: "joy" }]), enter("rick", 700, 0.5, 1500, [{ t: w("a", "congela"), expr: "surprise" }], -1)], overlay: ({ t }) => <Card t={t} t0={w("a", "cantera") - 0.2} t1={w("a", "dale")} text="⛺ LA CANTERA" /> },
    b: {
      bg: ({ t }) => <Campamento t={t} />,
      chars: [
        stand("rick", 700, [{ t: w("b", "abrazan"), expr: "joy" }], -1),
        enter("lori", 520, 0.2, -300, [{ t: 0, expr: "joy" }]),
        enter("carl", 380, 0.3, -300, [{ t: 0, expr: "joy" }, { t: 1.6, pose: "cheer", dur: 2 }]),
        stand("shane", 120, [{ t: w("b", "shane"), expr: "sadness" }]),
      ],
      sfx: [{ t: w("b", "abrazan"), s: "chime", v: 0.5 }],
      overlay: ({ t }) => <Scare t={t} t0={w("b", "shane")} t1={D("b") + 0.2} text="😶" size={180} top={300} />,
    },
    c: { bg: ({ t }) => <Campamento t={t} night />, chars: [stand("lori", 360, [{ t: w("c", "aleja"), pose: "point", dur: 2 }, { t: 0, expr: "anger" }]), stand("shane", 680, [{ t: 0, expr: "sadness" }], -1)], overlay: ({ t }) => <Scare t={t} t0={w("c", "juntos") - 0.1} t1={w("c", "ahora")} text="💔" size={180} top={300} /> },
    d: {
      bg: ({ t }) => <Campamento t={t} />,
      chars: [
        arm(enter("daryl", 300, 0.2, -300, [{ t: 1.5, pose: "hold", dur: 2 }, { t: w("d", "explota"), expr: "anger" }, { t: w("d", "lanza"), walk: 560, dur: 0.4, run: true }, { t: w("d", "flecha") - 0.3, pose: "point", dur: 1 }, { t: w("d", "detiene") + 0.2, walk: 380, dur: 0.4 }]), Ballesta, -1, [w("d", "flecha")]),
        stand("rick", 780, [{ t: w("d", "lanza"), expr: "surprise" }], -1),
        enter("shane", 640, w("d", "detiene") - 0.4, 1500, [{ t: w("d", "detiene"), pose: "point", dur: 1 }], -1),
      ],
      fx: ({ t }) => (t < w("d", "pregunta") ? <Blood t={t} at={[[w("d", "palazos"), 540, 1590, 1.2], [w("d", "palazos") + 0.4, 600, 1600], [w("d", "flecha") + 0.3, 600, 1570, 0.8]]} /> : null),
      sfx: [{ t: w("d", "lanza"), s: "crash", v: 0.6 }, ...S([w("d", "palazos"), w("d", "palazos") + 0.4], "hit", 0.8), { t: w("d", "flecha"), s: "arrow", v: 0.8 }],
      overlay: ({ t }) => (
        <>
          <Scare t={t} t0={w("d", "ciervo") - 0.1} t1={w("d", "daryl") - 0.3} text="🧟🦌" size={170} top={300} />
          <Card t={t} t0={w("d", "daryl") - 0.2} t1={w("d", "ardillas") + 1} text="🏹 DARYL DIXON" />
        </>
      ),
    },
    e: { bg: ({ t }) => <Campamento t={t} />, chars: [stand("rick", 420, [{ t: w("e", "decide"), pose: "point", dur: 1.4 }, { t: 0, expr: "focus" }]), arm(enter("daryl", 180, w("e", "acompanan"), -300), Ballesta), enter("glenn", 640, w("e", "acompanan") + 0.3, 1500, [], -1), enter("tdog", 860, w("e", "acompanan") + 0.6, 1500, [], -1)] },
    f: {
      bg: ({ t }) => <Campamento t={t} />,
      chars: [
        stand("ed", 440, [{ t: 0, expr: "anger" }, { t: 0.4, pose: "point", dur: 2 }, { t: w("f", "golpea"), rot: -25, dur: 0.2 }, { t: w("f", "golpea") + 0.4, rot: 0, dur: 0.3 }]),
        stand("carol", 200, [{ t: 0, expr: "sadness" }, { t: 0.4, pose: "cower", dur: 3 }]),
        enter("shane", 680, w("f", "lanza") - 0.5, 1500, [{ t: w("f", "lanza") + 0.3, pose: "point", dur: 0.4 }, { t: w("f", "golpea"), pose: "point", dur: 0.4 }, { t: 0, expr: "anger" }], -1),
      ],
      fx: ({ t }) => <Blood t={t} at={[[w("f", "golpea"), 470, 1330, 0.8], [w("f", "golpea") + 0.5, 420, 1360, 0.8], [w("f", "ensangrentado"), 450, 1590, 1.2]]} />,
      sfx: [...S([w("f", "golpea"), w("f", "golpea") + 0.5, w("f", "golpea") + 1], "hit", 0.8)],
      shake: [[w("f", "golpea"), 0.5, 0.3]],
      overlay: ({ t }) => <Scare t={t} t0={w("f", "limite")} t1={D("f") + 0.2} text="⚠️ AL LÍMITE" size={100} top={300} />,
    },
    g: {
      bg: ({ t }) => <Azotea t={t} cuffs={1} saw={t > w("g", "sierra") - 0.3} door={kf(t, [w("g", "abren") - 0.3, w("g", "abren")], [0, 1])} />,
      chars: [arm(enter("rick", 380, w("g", "abren"), -300, [{ t: w("g", "esta"), expr: "surprise" }]), Pistola), arm(enter("daryl", 200, w("g", "abren") + 0.3, -300, [{ t: w("g", "esposas"), expr: "surprise" }]), Ballesta)],
      fx: ({ t }) => <Blood t={t} at={[[w("g", "charco"), 720, 1600, 1.8], [w("g", "charco") + 0.2, 790, 1590, 1.1]]} />,
      sfx: [{ t: w("g", "abren"), s: "creak", v: 0.6 }, { t: w("g", "sierra"), s: "boom", v: 0.5 }, { t: w("g", "mano"), s: "heartbeat", v: 0.7 }],
      overlay: ({ t }) => <Scare t={t} t0={w("g", "mano") - 0.1} t1={D("g") + 0.2} text={"✋🩸\nSE CORTÓ LA MANO"} color="#ff8a8a" size={90} top={300} />,
    },
    h: { bg: ({ t }) => <Azotea t={t} cuffs={1} saw door={1} />, fx: ({ t }) => <Blood t={t} at={[[0, 720, 1600, 1.8], [0, 790, 1590, 1.1]]} />, chars: [arm(stand("daryl", 520, [{ t: w("h", "sonrie"), expr: "joy" }, { t: w("h", "vivo"), pose: "cheer", dur: 1.5 }]), Ballesta)], overlay: ({ t }) => <Scare t={t} t0={w("h", "vivo")} t1={D("h") + 0.2} text="¡ESTÁ VIVO!" color="#7dff9a" size={110} top={300} /> },
    i: { bg: ({ t }) => <Campamento t={t} night />, chars: [stand("shane", 300, [{ t: 0, expr: "sadness" }, { t: 0, look: 1 }])], overlay: ({ t }) => <Scare t={t} t0={w("i", "muerto")} t1={D("i") + 0.2} text="⛺👀" size={160} top={300} /> },
    j: opinion(w, D, "j"),
  };
})();
export const twd3: HorrorDef = { id: "twd3", audio: T3.audio, scenes: c3, hook: "Encontró a su familia… con su MEJOR amigo.", hookScene: "b", hookAt: 2, hookSfx: "chime", question: "¿Merle está vivo o no? 👇", cta: "Sígueme para el Capítulo 4 👆", part: "T1 · CAP 3", dyn: true };

// ================================================================ CAP 4 · VATOS
const T4 = tools(a4, "twd4");
const c4: Record<string, SceneSpec> = (() => {
  const { w, D } = T4;
  return {
    a: { bg: ({ t }) => <Cocina t={t} />, chars: [arm(enter("daryl", 360, 0.2, -300, [{ t: w("a", "fuego"), expr: "surprise" }]), Ballesta), enter("rick", 620, 0.4, 1500, [{ t: w("a", "ventana"), pose: "point", dur: 1.5 }], -1)], fx: ({ t }) => <Blood t={t} at={[[w("a", "piso"), 200, 1600, 1.4], [w("a", "piso") + 0.2, 880, 1610, 1.4]]} />, overlay: ({ t }) => <Scare t={t} t0={w("a", "fuego") - 0.1} t1={w("a", "piso") - 0.2} text="🔥" size={180} top={300} /> },
    b: {
      bg: ({ t }) => <Atlanta t={t} />,
      chars: [
        stand("glenn", 170, [{ t: w("b", "llevan"), walk: -400, dur: 1.4 }, { t: w("b", "llevan"), expr: "surprise" }]),
        arm(enter("vato", 380, w("b", "banda") - 0.4, -300, [{ t: w("b", "atacan"), pose: "point", dur: 1 }, { t: w("b", "llevan"), walk: -500, dur: 1.4 }, { t: 0, expr: "anger" }]), Pistola, -1, burst(w("b", "atacan"), 3, 0.25)),
        arm(stand("daryl", 760, [{ t: w("b", "atacan"), expr: "anger" }, { t: w("b", "atacan"), pose: "point", dur: 1.5 }, { t: w("b", "atrapa"), walk: 560, dur: 0.6, run: true }, { t: w("b", "atrapa") + 0.6, pose: "point", dur: 2 }], -1), Ballesta),
      ],
      sfx: [{ t: w("b", "atacan"), s: "crash", v: 0.6 }, ...S(burst(w("b", "atacan"), 3, 0.25))],
      shake: [[w("b", "atacan"), 0.4, 0.8]],
      overlay: ({ t }) => <Scare t={t} t0={w("b", "piden")} t1={w("b", "atrapa") - 0.2} text="🎒 ↔ GLENN" size={110} top={300} />,
    },
    c: {
      bg: ({ t }) => (t < w("c", "asilo") - 0.3 ? <Atlanta t={t} /> : <Asilo t={t} />),
      chars: [
        arm(stand("rick", 300, [{ t: 0, pose: "armsUp", dur: 2 }, { t: w("c", "tension"), pose: "point", dur: 2 }, { t: w("c", "verdad"), expr: "surprise" }]), Pistola),
        arm(stand("vato", 760, [{ t: 0, pose: "point", dur: 4 }, { t: w("c", "enfermeros"), expr: "joy" }], -1), Pistola),
        enter("abuela", 560, w("c", "senora") - 0.4, 1500, [{ t: w("c", "interrumpe"), talk: 2 }, { t: 0, expr: "joy" }], -1),
      ],
      overlay: ({ t }) => <Scare t={t} t0={w("c", "asilo")} t1={D("c") + 0.2} text="👵👴 UN ASILO" color="#ffd0c0" size={96} top={300} />,
    },
    d: { bg: ({ t }) => (t < w("d", "calle") ? <Asilo t={t} /> : <Atlanta t={t} />), chars: [stand("glenn", 400, [{ t: 0, expr: "joy" }, { t: 0.3, pose: "cheer", dur: 1.5 }, { t: w("d", "calle"), expr: "surprise" }]), stand("rick", 700, [{ t: w("d", "mitad"), pose: "hold", dur: 1.5 }, { t: w("d", "camion"), expr: "surprise" }], -1)], overlay: ({ t }) => <Scare t={t} t0={w("d", "camion")} t1={D("d") + 0.2} text="🚚❌ MERLE" size={110} top={300} /> },
    e: { bg: ({ t }) => <Campamento t={t} night />, chars: [stand("andrea", 300, [{ t: 0, expr: "joy" }, { t: w("e", "pescaron"), pose: "hold", dur: 2 }]), stand("amy", 520, [{ t: 0, expr: "joy" }, { t: w("e", "rie"), pose: "cheer", dur: 2 }]), stand("dale", 780, [{ t: w("e", "rie"), expr: "joy" }], -1)], overlay: ({ t }) => <Scare t={t} t0={w("e", "cumple") - 0.1} t1={w("e", "noche")} text="🎂🐟" size={150} top={300} /> },
    f: { bg: ({ t }) => <Campamento t={t} />, chars: [stand("jim", 520, [{ t: 0, pose: "hold" }, { t: 0, expr: "focus" }, { t: w("f", "explicar"), pose: "shrug", dur: 2 }])], overlay: ({ t }) => <Scare t={t} t0={w("f", "hoyos")} t1={D("f") + 0.2} text="🕳️🕳️🕳️" size={150} top={300} /> },
    g: {
      bg: ({ t }) => <Campamento t={t} night />,
      chars: [stand("amy", 400, [{ t: w("g", "grito"), expr: "surprise" }, { t: w("g", "grito"), pose: "cower", dur: 5 }, { t: w("g", "brazo"), rot: -80, dur: 0.5 }, { t: w("g", "brazo"), move: { y: 1640 }, dur: 0.5 }, { t: w("g", "brazo"), expr: "sleep" }]), stand("andrea", 700, [{ t: w("g", "grito"), expr: "surprise" }, { t: w("g", "brazo"), pose: "cower", dur: 4 }], -1)],
      fx: ({ t }) => (t > w("g", "grito") ? <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}><Horda t={t} k={kf(t, [w("g", "grito"), w("g", "caos")], [0.3, 1])} spread={0.7} /></svg> : null),
      under: ({ t }) => <Blood t={t} at={[[w("g", "brazo"), 400, 1600, 1.6]]} />,
      sfx: [{ t: w("g", "grito"), s: "whistle", v: 0.6 }, { t: w("g", "muertos"), s: "roar", v: 0.6 }, { t: w("g", "brazo"), s: "hit", v: 0.8 }],
      overlay: ({ t }) => <Scare t={t} t0={w("g", "brazo") - 0.1} t1={D("g") + 0.2} text={t > w("g", "ed") ? "🩸 AMY · ❌ ED" : "🩸 AMY"} color="#ff8a8a" size={100} top={300} />,
      shake: [[w("g", "grito"), 0.5, 0.5]],
    },
    h: {
      bg: ({ t }) => <Campamento t={t} night />,
      chars: [arm(enter("rick", 760, 0.2, 1500, [{ t: 1.2, pose: "point", dur: 2 }, { t: w("h", "disparan"), pose: "point", dur: 2.5 }], -1), Pistola, -1, [0.8, 1.6, ...burst(w("h", "disparan"), 5, 0.4)]), arm(enter("shane", 900, 0.4, 1500, [{ t: 1.4, pose: "point", dur: 2 }, { t: w("h", "disparan"), pose: "point", dur: 2.5 }], -1), Rifle, -1, burst(w("h", "disparan") + 0.2, 5, 0.4)), arm(enter("daryl", 620, w("h", "daryl") - 0.6, 1500, [{ t: w("h", "disparan"), pose: "point", dur: 2.5 }], -1), Ballesta, -1, [w("h", "disparan") + 0.6, w("h", "disparan") + 1.6]), { who: "andrea", x: 360, y: 1600, acts: [{ t: w("h", "abraza"), pose: "cower", dur: 8 }, { t: 0, expr: "sadness" }] }],
      fx: ({ t }) => (t < w("h", "abraza") ? <><svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}><Horda t={t} k={kf(t, [0, w("h", "ultimo")], [0.8, 0])} spread={0.5} /></svg><Blood t={t} at={[[0.9, 180, 1450], [1.7, 300, 1400], [w("h", "disparan") + 0.1, 220, 1420], [w("h", "disparan") + 0.5, 120, 1470], [w("h", "disparan") + 0.9, 330, 1430], [w("h", "disparan") + 1.4, 250, 1600, 1.4]]} /></> : null),
      sfx: [...S([0.8, 1.6, ...burst(w("h", "disparan"), 10, 0.2)]), ...S([w("h", "disparan") + 0.6, w("h", "disparan") + 1.6], "arrow", 0.7)],
      shake: [[w("h", "disparan"), 0.35, 2]],
      overlay: ({ t }) => <Scare t={t} t0={w("h", "cavando")} t1={D("h") + 0.2} text="🪦" size={200} top={300} />,
    },
    i: opinion(w, D, "i", "detalle"),
    j: opinion(w, D, "j"),
  };
})();
export const twd4: HorrorDef = { id: "twd4", audio: T4.audio, scenes: c4, hook: "Los MALOS en realidad estaban cuidando abuelitos.", hookScene: "c", hookAt: 9, hookSfx: "boom", question: "¿Por qué Jim cavaba los hoyos? 👇", cta: "Sígueme para el Capítulo 5 👆", part: "T1 · CAP 4", dyn: true };

// ================================================================ CAP 5 · FUEGO
const T5 = tools(a5, "twd5");
const c5: Record<string, SceneSpec> = (() => {
  const { w, D } = T5;
  return {
    a: { bg: ({ t }) => <Campamento t={t} />, chars: [{ who: "andrea", x: 420, y: 1600, acts: [{ t: 0, pose: "cower" }, { t: 0, expr: "sadness" }] }, stand("dale", 800, [{ t: 0, expr: "sadness" }], -1)] },
    b: {
      bg: ({ t }) => <Campamento t={t} />,
      chars: [
        { who: "amy", x: 640, y: 1640, acts: [{ t: 0, rot: -80 }, { t: 0, expr: "sleep" }, { t: w("b", "ojos"), expr: "anger" }, { t: w("b", "muerda"), rot: -40, dur: 0.4 }, { t: w("b", "pistola"), rot: -85, dur: 0.3 }, { t: w("b", "pistola"), expr: "sleep" }] },
        arm({ who: "andrea", x: 420, y: 1600, acts: [{ t: 0, pose: "cower" }, { t: 0, expr: "sadness" }, { t: w("b", "regalo"), pose: "hold", dur: 2 }, { t: w("b", "muerda"), pose: "point", dur: 2 }] }, Pistola, w("b", "muerda"), [w("b", "pistola")]),
      ],
      fx: ({ t }) => <Blood t={t} at={[[w("b", "pistola") + 0.05, 560, 1620, 1.3]]} />,
      sfx: [{ t: w("b", "pistola"), s: "shot", v: 0.9 }],
      shake: [[w("b", "pistola"), 0.6, 0.4]],
      overlay: ({ t }) => (
        <>
          <Scare t={t} t0={w("b", "regalo")} t1={w("b", "muerda") - 0.2} text="🧜‍♀️💔" size={170} top={300} />
          <Blanco t={t} t0={w("b", "pistola")} d={0.3} />
        </>
      ),
    },
    c: { bg: ({ t }) => <Campamento t={t} />, chars: [stand("jim", 300, [{ t: w("c", "mordido"), expr: "sadness" }, { t: w("c", "mordido"), pose: "hold", dur: 2 }]), arm(stand("daryl", 560, [{ t: w("c", "pico"), pose: "armsUp", dur: 1.5 }, { t: w("c", "pelean"), expr: "anger" }, { t: w("c", "pelean"), pose: "point", dur: 2 }]), Pico), arm(stand("rick", 820, [{ t: w("c", "revolver"), walk: 680, dur: 0.4, run: true }, { t: w("c", "revolver") + 0.3, pose: "point", dur: 2 }, { t: w("c", "propone"), pose: "point", dur: 1.8 }, { t: 0, expr: "focus" }], -1), Pistola, w("c", "revolver") - 0.2)], sfx: [{ t: w("c", "revolver") + 0.3, s: "clank", v: 0.6 }, { t: w("c", "queman"), s: "fire", v: 0.6 }], overlay: ({ t }) => <><Scare t={t} t0={w("c", "mordido") - 0.1} t1={w("c", "pico") - 0.2} text="🩸 MORDIDO" color="#ff8a8a" size={110} top={300} /><Scare t={t} t0={w("c", "queman") - 0.1} t1={w("c", "cdc") - 0.3} text="🔥🪦" size={160} top={300} /><Card t={t} t0={w("c", "cdc") - 0.2} t1={D("c") + 0.2} text="🏥 CDC: ¿CURA?" /></> },
    d: {
      bg: ({ t }) => <Bosque t={t} scope={kf(t, [w("d", "mira") - 0.2, w("d", "mira"), w("d", "baja"), w("d", "baja") + 0.3], [0, 1, 1, 0])} />,
      chars: [stand("rick", 600, [{ t: 0, walk: 720, dur: 6 }]), arm(stand("shane", 160, [{ t: w("d", "mira") - 0.5, pose: "point", dur: 3 }, { t: 0, expr: "anger" }, { t: w("d", "baja"), expr: "sadness" }]), Rifle), stand("dale", 980, [{ t: w("d", "dale"), expr: "surprise" }], -1)],
      sfx: [{ t: w("d", "mira"), s: "heartbeat", v: 0.7 }],
      overlay: ({ t }) => <Scare t={t} t0={w("d", "dale")} t1={D("d") + 0.2} text="👁️ DALE LO VIO" size={96} top={300} />,
    },
    e: { bg: ({ t }) => <Bosque t={t} />, chars: [{ who: "jim", x: 380, y: 1600, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "sadness" }] }, stand("rick", 700, [{ t: w("e", "despiden"), pose: "wave", dur: 2 }, { t: 0, expr: "sadness" }], -1)] },
    f: {
      bg: ({ t }) => <CDCFuera t={t} />,
      chars: [arm(enter("rick", 540, 0.3, -300, [{ t: w("f", "golpean"), pose: "point", dur: 1 }]), Pistola), enter("lori", 360, 0.5, -300), enter("carl", 240, 0.6, -300), arm(enter("shane", 760, w("f", "shane") - 1, 1500, [{ t: w("f", "disparan"), pose: "point", dur: 2.5 }], -1), Rifle, -1, burst(w("f", "disparan"), 3, 0.5)), arm(enter("daryl", 900, w("f", "shane") - 0.8, 1500, [{ t: w("f", "disparan"), pose: "point", dur: 2.5 }], -1), Ballesta, -1, [w("f", "disparan") + 0.3, w("f", "disparan") + 1.3])],
      fx: ({ t }) => <><svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}><Horda t={t} k={kf(t, [w("f", "muertos"), D("f")], [0, 0.8])} /></svg><Blood t={t} at={[[w("f", "disparan") + 0.1, 1000, 1420], [w("f", "disparan") + 0.6, 80, 1440], [w("f", "disparan") + 1.1, 1040, 1460]]} /></>,
      sfx: [{ t: w("f", "golpean"), s: "knock", v: 0.8 }, ...S(burst(w("f", "disparan"), 3, 0.5)), ...S([w("f", "disparan") + 0.3, w("f", "disparan") + 1.3], "arrow")],
    },
    g: {
      bg: ({ t }) => <CDCFuera t={t} />,
      chars: [stand("rick", 540, [{ t: w("g", "grita"), pose: "armsUp", dur: 4 }, { t: w("g", "grita"), expr: "anger" }, { t: w("g", "grita"), talk: 5 }])],
      fx: ({ t }) => <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}><Horda t={t} k={0.8} spread={0.85} /></svg>,
      overlay: ({ t }) => <Scare t={t} t0={w("g", "camara") - 0.1} t1={w("g", "grita")} text="📹" size={170} top={300} />,
    },
    h: { bg: ({ t }) => <CDCFuera t={t} door={kf(t, [w("h", "abre") - 0.2, w("h", "abre") + 0.4], [0, 1])} light={kf(t, [w("h", "luz"), w("h", "luz") + 0.4], [0, 1])} />, chars: [stand("rick", 540, [{ t: w("h", "abre"), expr: "surprise" }])], sfx: [{ t: w("h", "abre"), s: "hiss", v: 0.6 }, { t: w("h", "luz"), s: "sparkle", v: 0.6 }] },
    i: opinion(w, D, "i", "detalle"),
    j: opinion(w, D, "j"),
  };
})();
export const twd5: HorrorDef = { id: "twd5", audio: T5.audio, scenes: c5, hook: "Su mejor amigo le apuntó con un rifle… por la ESPALDA.", hookScene: "d", hookAt: 6, hookSfx: "heartbeat", question: "¿Ustedes hubieran entrado? SÍ o NO 👇", cta: "Sígueme para el Capítulo 6 👆", part: "T1 · CAP 5", dyn: true };

// ================================================================ CAP 6 · TS-19
const T6 = tools(a6, "twd6");
const c6: Record<string, SceneSpec> = (() => {
  const { w, D } = T6;
  const clock = (t: number) => {
    const s = Math.max(0, 300 - Math.floor(t * 4));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  };
  return {
    a: { bg: ({ t }) => <Laboratorio t={t} />, chars: [stand("jenner", 300, [{ t: 0.3, pose: "wave", dur: 1.5 }, { t: w("a", "comida"), pose: "point", dur: 2 }]), stand("rick", 720, [{ t: w("a", "salvo"), expr: "joy" }], -1)], overlay: ({ t }) => <Card t={t} t0={w("a", "jenner") - 0.2} t1={w("a", "comida")} text="🧪 DR. JENNER" /> },
    b: { bg: ({ t }) => <Laboratorio t={t} />, chars: [stand("shane", 380, [{ t: 0, expr: "anger" }, { t: w("b", "enfrenta"), walk: 500, dur: 0.6 }, { t: w("b", "empuja"), walk: 300, dur: 0.3 }]), stand("lori", 760, [{ t: w("b", "rechaza"), expr: "anger" }, { t: w("b", "empuja"), pose: "point", dur: 0.6 }], -1)], sfx: [{ t: w("b", "empuja"), s: "crash", v: 0.5 }] },
    c: { bg: ({ t }) => <Laboratorio t={t} brain={kf(t, [w("c", "pantalla"), w("c", "pantalla") + 0.5], [0, 1])} spark={kf(t, [w("c", "roja"), w("c", "roja") + 0.4], [0, 1])} />, chars: [], sfx: [{ t: w("c", "roja"), s: "zap", v: 0.5 }], overlay: ({ t }) => <><Card t={t} t0={w("c", "numero") - 0.2} t1={w("c", "luces")} text="TS-19" color="#9ad8ff" /><Scare t={t} t0={w("c", "cuerpo")} t1={D("c") + 0.2} text={"NO VUELVE LA PERSONA.\nVUELVE EL CUERPO."} size={70} top={1080} /></> },
    d: { bg: ({ t }) => <Laboratorio t={t} clock={clock(t)} />, chars: [stand("jenner", 300, [{ t: w("d", "admite"), expr: "sadness" }, { t: w("d", "cierra"), pose: "point", dur: 1 }, { t: w("d", "dispara"), pose: "cower", dur: 2 }]), stand("rick", 760, [{ t: w("d", "explosion"), expr: "surprise" }, { t: w("d", "frena"), walk: 620, dur: 0.4, run: true }, { t: w("d", "frena") + 0.3, pose: "point", dur: 1.5 }], -1), arm(enter("shane", 520, w("d", "escopeta") - 0.8, 1500, [{ t: 0, expr: "anger" }, { t: w("d", "dispara"), pose: "point", dur: 1.6 }, { t: w("d", "frena") + 0.3, pose: "stand" }], -1), Escopeta, -1, burst(w("d", "dispara"), 2, 0.6))], sfx: [{ t: w("d", "cierra"), s: "clank", v: 0.8 }, ...S(burst(w("d", "dispara"), 2, 0.6), "shot", 0.9), { t: w("d", "dispara") + 0.1, s: "zap", v: 0.6 }], shake: [[w("d", "dispara"), 0.7, 0.4], [w("d", "dispara") + 0.6, 0.7, 0.4]], overlay: ({ t }) => <Scare t={t} t0={w("d", "explosion")} t1={w("d", "cierra")} text="💣" size={180} top={300} /> },
    e: { bg: ({ t }) => <Laboratorio t={t} clock={clock(t + D("d"))} />, chars: [stand("rick", 300, [{ t: 0, pose: "armsUp", dur: 2 }, { t: 0, talk: 3 }]), stand("andrea", 600, [{ t: 0, expr: "sadness" }, { t: w("e", "sale"), walk: 1500, dur: 1.4 }]), stand("dale", 820, [{ t: w("e", "dale"), expr: "sadness" }, { t: w("e", "sale"), walk: 1600, dur: 1.4 }], -1)] },
    f: { bg: ({ t }) => <Laboratorio t={t} clock={clock(t + D("d") + D("e"))} />, chars: [stand("jenner", 470, [{ t: w("f", "susurra"), talk: 2 }], 1), stand("rick", 600, [{ t: w("f", "palido"), expr: "surprise" }], -1)], overlay: ({ t }) => <Scare t={t} t0={w("f", "susurra")} t1={D("f") + 0.2} text="🤫 ?" size={180} top={300} /> },
    g: { bg: ({ t }) => (t < w("g", "explota") ? <CDCFuera t={t} /> : <Explosion t={t} k={kf(t, [w("g", "explota"), w("g", "explota") + 1.2], [0.1, 1])} />), overlay: ({ t }) => <><Blanco t={t} t0={w("g", "ventana")} d={0.4} /><Card t={t} t0={w("g", "granada") - 0.2} t1={w("g", "ventana")} text="💣 LA GRANADA DE CAROL" color="#ffb03a" /></>, chars: [arm({ who: "carol", x: 640, y: 1580, facing: -1, acts: [{ t: w("g", "granada"), pose: "hold", dur: 1.5 }, { t: w("g", "ventana") + 0.2, face: 1 }, { t: w("g", "ventana") + 0.2, walk: 1500, dur: 2.2, run: true }] }, Granada, -1, [], w("g", "ventana")), { who: "rick", x: 400, y: 1580, acts: [{ t: 0, walk: 1500, dur: 2.5, run: true }] }, { who: "lori", x: 200, y: 1580, acts: [{ t: 0.2, walk: 1500, dur: 2.5, run: true }] }], sfx: [{ t: w("g", "ventana"), s: "boom", v: 0.8 }, { t: w("g", "ventana") + 0.1, s: "crash", v: 0.6 }, { t: w("g", "explota"), s: "thunder", v: 0.9 }], shake: [[w("g", "ventana"), 0.7, 0.4], [w("g", "explota"), 1, 1.2]] },
    h: opinion(w, D, "h", "detalle"),
    i: opinion(w, D, "i"),
  };
})();
export const twd6: HorrorDef = { id: "twd6", audio: T6.audio, scenes: c6, hook: "El refugio tenía cuenta regresiva… para EXPLOTAR.", hookScene: "d", hookAt: 9, hookSfx: "clank", question: "¿Qué le susurró Jenner a Rick? 👇", cta: "Temporada 2 si llegamos a 1.000 comentarios 🔥", part: "T1 · CAP 6", dyn: true };
