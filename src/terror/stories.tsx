import React from "react";
import { AbsoluteFill } from "remotion";
import { SceneSpec } from "../engine/types";
import { AudioData } from "../engine/Part";
import { kf, POSES } from "../lib/pose";
import { wordClock } from "../scenes/util";
import { Figure } from "../characters/Figure";
import { FONT } from "../lib/font";
import { Clock, HorrorAudio, HorrorDef, Scare } from "./horror";
import { Cuarto, Puerta } from "./sets";
import { Cabina, CamFeed, Carretera, Caseta, Hoja, Monitores, MotelPasillo, MotelRecepcion, ObraDentro, ObraFuera, Pasillo, Rancho, Tienda, TiendaFuera } from "./sets2";
import a1 from "../data/h1.audio.json";
import a2 from "../data/h2.audio.json";
import a3 from "../data/h3.audio.json";
import a5 from "../data/h5.audio.json";
import a6 from "../data/h6.audio.json";
import a7 from "../data/h7.audio.json";
import a9 from "../data/h9.audio.json";
import a10 from "../data/h10.audio.json";

const tools = (data: unknown, tag: string) => {
  const audio = data as HorrorAudio;
  const wc = wordClock(audio as unknown as AudioData);
  const D = (id: string) => (audio.scenes.find((s) => s.id === id)?.dur ?? 300) / 30;
  const w = (sc: string, word: string, nth = 0) => {
    try {
      return wc(sc, word, nth);
    } catch {
      console.warn(`[${tag}] falta "${word}" en ${sc}`);
      return D(sc) * 0.5;
    }
  };
  return { audio, D, w };
};
const Fig: React.FC<{ who: Parameters<typeof Figure>[0]["who"]; x: number; y: number; s?: number; pose?: keyof typeof POSES; f?: number; expr?: "neutral" | "joy" | "surprise" | "anger" | "sadness" | "focus" | "sleep"; facing?: 1 | -1 }> = ({ who, x, y, s = 2.4, pose = "stand", f = 0, expr = "neutral", facing = 1 }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
    <Figure who={who} x={x} y={y} scale={s} facing={facing} pose={POSES[pose](f)} expression={expr} showName={false} />
  </svg>
);

/** Cartel de regla a pantalla completa (entra de golpe, se va en 1,4 s). */
const RuleCard: React.FC<{ t: number; at: number; n: number; text: string; dur?: number }> = ({ t, at, n, text, dur = 1.5 }) => {
  const k = kf(t, [at - 0.05, at + 0.08, at + dur - 0.15, at + dur], [0, 1, 1, 0]);
  if (k <= 0) return null;
  return (
    <AbsoluteFill style={{ background: `rgba(6,4,8,${0.92 * k})`, alignItems: "center", padding: "600px 60px 0", fontFamily: FONT, fontWeight: 700, textAlign: "center" }}>
      <div style={{ opacity: k, scale: String(1.25 - 0.25 * k) }}>
        <div style={{ fontSize: 180, color: "#ff2a2a", WebkitTextStroke: "14px #0a0a10", paintOrder: "stroke fill", filter: "drop-shadow(0 0 30px #ff2a2a)" }}>REGLA {n}</div>
        <div style={{ marginTop: 20, fontSize: 64, color: "#fff", lineHeight: 1.15 }}>{text}</div>
      </div>
    </AbsoluteFill>
  );
};

// ================================================================ #1 reglas de la tienda
const T1 = tools(a1, "h1");
const R1 = ["1. El refrigerador del fondo se queda CERRADO. Aunque lo golpeen por dentro.", "2. Si entra un señor de sombrero gris, cóbrale lo que traiga. Aunque no traiga nada.", "3. Si alguien pide HIELO después de las 3… dile que no hay.", "4. Nunca digas tu nombre completo en voz alta dentro de la tienda."];
const s1: Record<string, SceneSpec> = (() => {
  const { w, D } = T1;
  const c = { uno: w("c", "uno"), golpea: w("c", "golpea"), dos: w("c", "dos") };
  const d = { tres: w("d", "tres"), cuatro: w("d", "cuatro") };
  void R1;
  const f = { dos: w("f", "dos"), golpe: w("f", "golpe"), radio: w("f", "radio") };
  const g = { cuatro: w("g", "cuatro"), puerta: w("g", "puerta"), senora: w("g", "senora"), mira: w("g", "mira") };
  const i = { lleno: w("i", "lleno"), senora: w("i", "senora"), sonrie: w("i", "sonrie") };
  return {
    a: { bg: ({ t }) => <TiendaFuera t={t} />, chars: [{ who: "cajero", x: -200, y: 1560, acts: [{ t: 0.5, walk: 600, dur: 4 }] }], sfx: [{ t: 0, s: "hum", v: 0.4 }] },
    b: {
      bg: ({ t }) => <Tienda t={t} />,
      chars: [
        { who: "encargado", x: 300, y: 1560, acts: [{ t: w("b", "llaves"), pose: "hold", dur: 2.5 }, { t: 0, expr: "focus" }] },
        { who: "cajero", x: 780, y: 1560, facing: -1, acts: [{ t: w("b", "hoja") + 0.4, pose: "hold", dur: 3 }] },
      ],
      overlay: ({ t }) => <Hoja k={kf(t, [w("b", "reglas") - 0.3, w("b", "reglas")], [0, 1])} title="REGLAS DEL TURNO NOCTURNO" lines={["Léelas. Apréndelas.", "No preguntes."]} />,
    },
    c: {
      // regla 1: el refrigerador que golpean por dentro · regla 2: el señor de sombrero gris
      bg: ({ t }) => <Tienda t={t} fridgeHit={t > c.golpea && t < c.dos - 0.2 ? 1 : 0} />,
      chars: [
        { who: "cajero", x: 300, y: 1560, acts: [{ t: c.golpea, expr: "surprise" }, { t: c.golpea, look: -1 }, { t: c.dos, look: null }, { t: c.dos + 1.4, expr: "focus" }] },
        { who: "traje", x: 1500, y: 1560, facing: -1, show: false, acts: [{ t: c.dos + 1.3, show: true }, { t: c.dos + 1.3, walk: 760, dur: 2 }, { t: c.dos + 3.4, pose: "shrug", dur: 3 }] },
      ],
      sfx: [{ t: c.uno, s: "boom", v: 0.6 }, { t: c.golpea, s: "knock", v: 0.9 }, { t: c.golpea + 0.5, s: "knock", v: 0.9 }, { t: c.dos, s: "boom", v: 0.6 }, { t: c.dos + 1.3, s: "doorbell", v: 0.5 }],
      shake: [[c.golpea, 0.5, 0.4], [c.golpea + 0.5, 0.5, 0.4]],
      overlay: ({ t }) => (
        <>
          <RuleCard t={t} at={c.uno - 0.15} n={1} text="El refrigerador del fondo se queda CERRADO." />
          <RuleCard t={t} at={c.dos - 0.15} n={2} text="Si entra un señor de sombrero gris, cóbrale lo que traiga." />
          <Scare t={t} t0={c.dos + 3.4} t1={D("c") + 0.2} text="🫴 NO TRAE NADA" color="#f0e8d0" size={80} top={330} />
        </>
      ),
    },
    d: {
      // regla 3: el hielo · regla 4: tu nombre
      bg: ({ t }) => <Tienda t={t} fx={620} freezer={t > d.tres + 1.2 && t < d.cuatro - 0.2 ? 1 : 0} />,
      chars: [{ who: "cajero", x: 380, y: 1560, acts: [{ t: d.cuatro + 1.3, expr: "surprise" }, { t: d.cuatro + 1.6, pose: "cower", dur: 3 }] }],
      sfx: [{ t: d.tres, s: "boom", v: 0.6 }, { t: d.cuatro, s: "boom", v: 0.6 }],
      overlay: ({ t }) => (
        <>
          <RuleCard t={t} at={d.tres - 0.15} n={3} text="Si alguien pide HIELO después de las 3… dile que no hay." />
          <RuleCard t={t} at={d.cuatro - 0.15} n={4} text="Nunca digas tu nombre completo en voz alta." />
          <Scare t={t} t0={d.tres + 1.4} t1={d.cuatro - 0.2} text="🧊 03:00 AM" color="#9ad8ff" size={100} top={330} />
          {t > d.cuatro + 1.4 ? (
            <AbsoluteFill style={{ alignItems: "center", paddingTop: 330 }}>
              <div style={{ background: "#c8102e", color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 58, padding: "16px 34px", borderRadius: 18, border: "6px solid #fff", rotate: "-4deg" }}>HOLA, SOY ███████ 🤫</div>
            </AbsoluteFill>
          ) : null}
        </>
      ),
    },
    e: {
      bg: ({ t }) => <Tienda t={t} />,
      chars: [
        { who: "cajero", x: 700, y: 1560, facing: -1, acts: [{ t: 0, expr: "joy" }, { t: 0.3, pose: "cheer", dur: 1 }] },
        { who: "encargado", x: 380, y: 1560, acts: [{ t: 0, expr: "focus" }, { t: w("e", "palmada"), pose: "point", dur: 0.6 }, { t: w("e", "corriendo") - 0.4, face: -1 }, { t: w("e", "corriendo") - 0.4, walk: -500, dur: 1.4, run: true }] },
      ],
      sfx: [{ t: w("e", "corriendo"), s: "doorbell", v: 0.5 }],
    },
    f: {
      bg: ({ t }) => <Tienda t={t} fridgeHit={t > f.golpe && t < f.golpe + 0.6 ? 1 : 0} />,
      chars: [{ who: "cajero", x: 540, y: 1560, acts: [{ t: f.golpe, expr: "surprise" }, { t: f.golpe, look: -1 }, { t: f.radio, look: null }] }],
      sfx: [{ t: f.golpe, s: "knock", v: 0.9 }],
      shake: [[f.golpe, 0.4, 0.3]],
      overlay: ({ t }) => <Clock t={t} t0={f.dos - 0.2} t1={D("f")} text="02:00 AM" />,
    },
    g: {
      bg: ({ t }) => <Tienda t={t} wet={kf(t, [g.senora, g.mira], [0, 1])} />,
      chars: [
        { who: "cajero", x: 280, y: 1560, acts: [{ t: g.puerta, expr: "surprise" }] },
        { who: "senora", x: 1500, y: 1560, facing: -1, acts: [{ t: g.puerta, walk: 760, dur: 3 }, { t: 0, expr: "neutral" }] },
      ],
      sfx: [{ t: g.puerta, s: "doorbell", v: 0.6 }],
      overlay: ({ t }) => <Clock t={t} t0={g.cuatro - 0.6} t1={D("g")} text="03:04 AM" />,
    },
    h: {
      bg: ({ t }) => <Tienda t={t} wet={1} />,
      chars: [{ who: "senora", x: 540, y: 2250, s: 2.3, acts: [{ t: 0, say: "¿Tienes hielo, mijo?" }, { t: 0, expr: "neutral" }] }],
      overlay: ({ t }) => <Clock t={t} t0={0} t1={D("h")} text="03:05 AM" />,
    },
    i: {
      bg: ({ t }) => <Tienda t={t} wet={1} fx={150} freezer={kf(t, [i.lleno - 0.6, i.lleno], [0, 1])} />,
      chars: [
        { who: "cajero", x: 380, y: 1560, acts: [{ t: 0, expr: "sadness" }, { t: 0, look: 1 }] },
        { who: "senora", x: 760, y: 1560, facing: -1, acts: [{ t: i.sonrie, expr: "joy" }] },
      ],
      sfx: [{ t: i.sonrie + 0.2, s: "heartbeat", v: 0.7 }],
      overlay: ({ t }) => <Scare t={t} t0={i.sonrie} t1={D("i") + 0.2} text="🧊" size={200} top={300} />,
    },
  };
})();
export const h1: HorrorDef = { id: "h1", audio: T1.audio, scenes: s1, hook: "Regla 3: si piden HIELO después de las 3… no se lo des.", hookScene: "h", hookAt: 0.6, hookSfx: "hum", question: "¿Tú le darías el hielo? SÍ o NO 👇" };

// ================================================================ #2 la caseta 7
const T2 = tools(a2, "h2");
const s2: Record<string, SceneSpec> = (() => {
  const { w, D } = T2;
  const e = { tsuru: w("e", "tsuru"), detiene: w("e", "detiene"), nadie: w("e", "nadie") };
  const f = { ventanilla: w("f", "ventanilla"), sola: w("f", "sola"), billete: w("f", "billete") };
  const g = { mano: w("g", "mano"), acuerdas: w("g", "acuerdas"), cobres: w("g", "cobres") };
  return {
    a: { bg: ({ t }) => <Caseta t={t} />, chars: [{ who: "cobrador", x: 400, y: 1560, acts: [] }], sfx: [{ t: 0, s: "wind", v: 0.4 }], overlay: ({ t }) => <Clock t={t} t0={0.3} t1={D("a")} text="22:00" /> },
    b: {
      bg: ({ t }) => <Caseta t={t} />,
      chars: [
        { who: "companero2", x: 300, y: 1560, acts: [{ t: 0, expr: "sadness" }, { t: w("b", "tsuru") - 0.4, say: "No le cobres. No lo mires." }] },
        { who: "cobrador", x: 760, y: 1560, facing: -1, acts: [] },
      ],
    },
    c: {
      bg: ({ t }) => <Caseta t={t} />,
      chars: [
        { who: "cobrador", x: 760, y: 1560, facing: -1, acts: [{ t: 0, expr: "joy" }, { t: w("c", "foto"), expr: "surprise" }] },
        { who: "companero2", x: 300, y: 1560, acts: [{ t: w("c", "senala"), pose: "point", dur: 3 }, { t: w("c", "cobro") - 0.3, say: "Ese le cobró." }] },
      ],
      overlay: ({ t }) =>
        t > w("c", "foto") && t < w("c", "cobro") + 1 ? (
          <AbsoluteFill style={{ alignItems: "center", paddingTop: 280 }}>
            <div style={{ width: 600, height: 760, background: "#e8dcc0", border: "16px solid #f4ecd8", boxShadow: "0 20px 50px #000", rotate: "-4deg", position: "relative", overflow: "hidden", filter: "sepia(0.7)" }}>
              <Fig who="cobrador" x={300} y={760} s={1.5} expr="joy" />
            </div>
          </AbsoluteFill>
        ) : null,
    },
    d: {
      bg: ({ t }) => <Caseta t={t} empty />,
      chars: [{ who: "cobrador", x: 400, y: 1560, acts: [{ t: w("d", "vacia"), expr: "focus" }] }],
      overlay: ({ t }) => <Clock t={t} t0={w("d", "dos") - 0.3} t1={D("d")} text="02:30 AM" />,
    },
    e: { bg: ({ t }) => <Caseta t={t} car={kf(t, [e.tsuru, e.detiene], [0, 1])} />, chars: [], sfx: [{ t: e.tsuru, s: "engine", v: 0.35 }], overlay: ({ t }) => <Scare t={t} t0={e.nadie} t1={D("e") + 0.2} text={"SIN\nCHOFER"} size={130} top={300} /> },
    f: { bg: ({ t }) => <Caseta t={t} car={1} window={kf(t, [f.ventanilla, f.sola], [0, 1])} bill={kf(t, [f.billete - 0.2, f.billete], [0, 1])} />, chars: [], sfx: [{ t: f.ventanilla, s: "creak", v: 0.5 }], overlay: ({ t }) => <Scare t={t} t0={f.billete} t1={D("f") + 0.2} text="💵" size={220} top={320} /> },
    g: {
      bg: ({ t }) => <Caseta t={t} car={1} window={1} bill={1} />,
      chars: [{ who: "cobrador", x: 250, y: 1560, acts: [{ t: g.mano, pose: "point", dur: 6 }, { t: g.acuerdas, expr: "surprise" }] }],
      overlay: ({ t }) =>
        t > g.cobres + 0.1 && t < g.cobres + 0.5 ? (
          <AbsoluteFill style={{ background: "#e8dcc0", alignItems: "center", justifyContent: "center" }}>
            <Fig who="cobrador" x={540} y={1500} s={2.6} expr="joy" />
          </AbsoluteFill>
        ) : null,
    },
  };
})();
export const h2: HorrorDef = { id: "h2", audio: T2.audio, scenes: s2, hook: "Un auto pasó por mi caseta… SIN CHOFER.", hookScene: "f", hookAt: 0.5, hookSfx: "wind", question: "¿Tú tomarías el billete? SÍ o NO 👇" };

// ================================================================ #3 el autoestopista
const T3 = tools(a3, "h3");
const s3: Record<string, SceneSpec> = (() => {
  const { w, D } = T3;
  return {
    a: { bg: ({ t }) => <Cabina t={t} />, chars: [{ who: "trailero", x: 260, y: 1760, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "focus" }] }], sfx: [{ t: 0, s: "engine", v: 0.35 }], overlay: ({ t }) => <Scare t={t} t0={w("a", "quince") - 0.3} t1={w("a", "nunca")} text="CARRETERA FEDERAL 15" color="#f0e8d0" size={70} top={300} /> },
    b: { bg: ({ t }) => <Carretera t={t} sign="CULIACÁN" man={1} />, chars: [{ who: "senor", x: 300, y: 1560, acts: [{ t: 0, pose: "pointUp" }, { t: w("b", "largo"), show: false }] }], sfx: [{ t: w("b", "largo"), s: "whoosh", v: 0.5 }] },
    c: {
      bg: ({ t }) => <Carretera t={t} sign="BIENVENIDO A SONORA" man={1} />,
      chars: [{ who: "senor", x: 300, y: 1560, acts: [{ t: 0, pose: "pointUp" }] }],
      sfx: [{ t: w("c", "mismo"), s: "boom", v: 0.5 }],
      overlay: ({ t }) => <Scare t={t} t0={w("c", "ciento")} t1={D("c") + 0.2} text="110 km/h" color="#f0e8d0" size={110} top={300} />,
    },
    d: { bg: ({ t }) => <Cabina t={t} radio={1} />, chars: [{ who: "trailero", x: 260, y: 1760, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "focus" }] }], sfx: [{ t: w("d", "radio"), s: "static", v: 0.5 }, { t: w("d", "silencio"), s: "static", v: 0.4 }], overlay: ({ t }) => <Scare t={t} t0={w("d", "diez")} t1={D("d") + 0.2} text="HACE 10 AÑOS" size={100} top={300} /> },
    e: { bg: ({ t }) => (t < w("e", "regresas") - 0.3 ? <Carretera t={t} sign="HERMOSILLO" dawn /> : <Cabina t={t} dawn={1} seatOpen={kf(t, [w("e", "copiloto") - 0.5, w("e", "copiloto")], [0, 1])} />), chars: [], sfx: [{ t: w("e", "abierta"), s: "creak", v: 0.5 }] },
    f: { bg: ({ t }) => <Cabina t={t} dawn={1} seatOpen={1} jacket={kf(t, [w("f", "chamarra") - 0.3, w("f", "chamarra")], [0, 1])} />, chars: [{ who: "trailero", x: 260, y: 1760, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "focus" }] }], overlay: ({ t }) => <Scare t={t} t0={w("f", "tibia")} t1={D("f") + 0.2} text="TODAVÍA TIBIA" size={96} top={300} /> },
    g: { bg: ({ t }) => <Cabina t={t} dawn={1} seatOpen={1} jacket={1} radio={kf(t, [0.2, 0.3], [0, 1])} />, chars: [{ who: "trailero", x: 260, y: 1760, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "focus" }] }], sfx: [{ t: 0.2, s: "static", v: 0.5 }], overlay: ({ t }) => <Scare t={t} t0={w("g", "faltan")} t1={D("g") + 0.2} text={"FALTAN\n400 KM"} size={130} top={300} /> },
  };
})();
export const h3: HorrorDef = { id: "h3", audio: T3.audio, scenes: s3, hook: "Le di aventón al mismo hombre… en 3 ESTADOS distintos.", hookScene: "c", hookAt: 1, hookSfx: "engine", question: "¿Tú seguirías manejando? SÍ o NO 👇" };

// ================================================================ #5 la habitación 9
const T5 = tools(a5, "h5");
const s5: Record<string, SceneSpec> = (() => {
  const { w, D } = T5;
  const g = { pasillo: w("g", "pasillo"), pared: w("g", "pared") };
  return {
    a: { bg: ({ t }) => <MotelPasillo t={t} />, chars: [], sfx: [{ t: 0, s: "hum", v: 0.35 }] },
    b: {
      bg: ({ t }) => <MotelRecepcion t={t} />,
      chars: [
        { who: "duena", x: 300, y: 1560, acts: [{ t: w("b", "nueve") - 0.6, say: "Si alguien pide la nueve, dale la ocho." }, { t: 0, expr: "focus" }] },
        { who: "recep", x: 760, y: 1560, facing: -1, acts: [] },
      ],
    },
    c: { bg: ({ t }) => <MotelPasillo t={t} />, chars: [{ who: "recep", x: -300, y: 1560, acts: [{ t: 0.3, walk: 1300, dur: 5 }, { t: 0, pose: "point" }] }], overlay: ({ t }) => <Scare t={t} t0={w("c", "ocho")} t1={w("c", "nueve") + 1.2} text="1 2 3 4 5 6 7 8" color="#e8c84a" size={80} top={320} /> },
    d: {
      bg: ({ t }) => <MotelRecepcion t={t} drip={kf(t, [w("d", "empapado"), w("d", "empapado") + 1], [0, 1])} />,
      chars: [{ who: "traje", x: 540, y: 1560, show: false, acts: [{ t: w("d", "timbre"), show: true }, { t: w("d", "nueve") - 0.3, say: "La nueve, por favor. Ya la conozco." }] }],
      sfx: [{ t: w("d", "timbre"), s: "doorbell", v: 0.6 }],
      overlay: ({ t }) => <Clock t={t} t0={w("d", "viernes")} t1={D("d")} text="02:20 AM" />,
    },
    e: { bg: ({ t }) => <MotelRecepcion t={t} drip={1} />, chars: [], overlay: ({ t }) => <Hoja k={kf(t, [w("e", "libro") - 0.3, w("e", "libro")], [0, 1])} title="LIBRO DE REGISTRO" lines={["Hab. 8 — ✍️ ____ (tinta fresca)", "", "Fecha: 14 / 03 / 1989"]} red={t > w("e", "fecha") ? 2 : undefined} /> },
    f: { bg: ({ t }) => <MotelPasillo t={t} />, chars: [{ who: "traje", x: 300, y: 1560, acts: [{ t: 0.2, walk: 1600, dur: 4 }] }], sfx: [{ t: 0.4, s: "step", v: 0.4 }, { t: 1.2, s: "step", v: 0.4 }, { t: 2, s: "step", v: 0.4 }] },
    g: { bg: ({ t }) => <div style={{ position: "absolute", inset: 0, translate: "-520px 0" }}><MotelPasillo t={t} ninth={kf(t, [g.pared, g.pared + 0.4], [0, 1])} /></div>, chars: [], sfx: [{ t: g.pasillo, s: "creak", v: 0.7 }], overlay: ({ t }) => <Scare t={t} t0={g.pared + 0.2} t1={D("g") + 0.2} text={"SOLO HAY\nPARED"} size={120} top={300} /> },
    h: { bg: ({ t }) => <MotelRecepcion t={t} drip={1} />, chars: [], overlay: ({ t }) => <Scare t={t} t0={w("h", "mojada") - 0.4} t1={D("h") + 0.2} text="🔑💧" size={220} top={330} /> },
  };
})();
export const h5: HorrorDef = { id: "h5", audio: T5.audio, scenes: s5, hook: "El motel tenía 8 cuartos… pero alguien pidió el NUEVE.", hookScene: "d", hookAt: 4, hookSfx: "hum", question: "¿Tú irías a revisar el pasillo? SÍ o NO 👇" };

// ================================================================ #6 el quinto piso
const T6 = tools(a6, "h6");
const s6: Record<string, SceneSpec> = (() => {
  const { w, D } = T6;
  const c = { una: w("c", "una"), tac: w("c", "tac") };
  return {
    a: { bg: ({ t }) => <ObraFuera t={t} />, chars: [{ who: "velador", x: 540, y: 1600, acts: [{ t: 0, pose: "hold" }] }], sfx: [{ t: 0, s: "wind", v: 0.4 }], overlay: ({ t }) => <Scare t={t} t0={w("a", "triple")} t1={D("a") + 0.2} text="PAGO TRIPLE 💵" color="#7dff4a" size={90} top={300} /> },
    b: {
      bg: ({ t }) => <ObraDentro t={t} />,
      chars: [
        { who: "ingeniero", x: 300, y: 1600, acts: [{ t: w("b", "quinto") - 0.6, say: "Menos el quinto piso." }, { t: w("b", "quinto"), pose: "pointUp", dur: 2 }, { t: w("b", "nadie") - 0.3, say: "Nadie trabaja de noche." }] },
        { who: "velador", x: 760, y: 1600, facing: -1, acts: [{ t: w("b", "trabajan"), expr: "surprise" }] },
      ],
    },
    c: {
      bg: ({ t }) => <ObraDentro t={t} />,
      chars: [{ who: "velador", x: 300, y: 1600, acts: [{ t: 0, pose: "hold" }, { t: c.tac, expr: "surprise" }, { t: c.tac, look: -1 }] }],
      sfx: [{ t: c.tac, s: "knock", v: 0.8 }, { t: c.tac + 0.6, s: "knock", v: 0.8 }, { t: c.tac + 1.2, s: "knock", v: 0.8 }],
      overlay: ({ t }) => (
        <>
          <Clock t={t} t0={c.una - 0.3} t1={D("c")} text="01:00 AM" />
          <Scare t={t} t0={c.tac} t1={D("c") + 0.2} text="TAC… TAC… TAC…" color="#f0e8d0" size={90} top={330} />
        </>
      ),
    },
    d: { bg: ({ t }) => <ObraDentro t={t} torch={0} dust={kf(t, [w("d", "polvo") - 0.3, w("d", "polvo")], [0, 1])} />, chars: [{ who: "velador", x: 300, y: 1600, acts: [{ t: 0, expr: "surprise" }, { t: w("d", "polvo"), look: 1 }] }], overlay: ({ t }) => <Clock t={t} t0={0.2} t1={D("d")} text="02:00 AM" /> },
    e: {
      bg: ({ t }) => <ObraDentro t={t} torch={0} dust={1} />,
      chars: [{ who: "velador", x: 300, y: 1600, acts: [{ t: 0, pose: "hold" }, { t: w("e", "beto"), expr: "surprise" }] }],
      sfx: [{ t: w("e", "radio"), s: "static", v: 0.5 }],
      overlay: ({ t }) => (
        <>
          <Clock t={t} t0={0.2} t1={D("e")} text="03:00 AM" />
          {t > w("e", "beto") && t < w("e", "beto") + 1.6 ? (
            <AbsoluteFill style={{ background: "#c8b890", opacity: 0.95 }}>
              <Fig who="beto" x={540} y={1500} s={2.6} pose="wave" f={t * 30} expr="joy" />
            </AbsoluteFill>
          ) : null}
        </>
      ),
    },
    f: { bg: ({ t }) => <ObraDentro t={t} torch={0} dust={1} />, chars: [{ who: "velador", x: 300, y: 1600, acts: [{ t: 0, pose: "hold" }, { t: w("f", "llorando"), expr: "sadness" }] }], overlay: ({ t }) => <Scare t={t} t0={0.3} t1={D("f") + 0.2} text="📞" size={200} top={330} /> },
    g: { bg: ({ t }) => <ObraDentro t={t} torch={0} dust={1} cap={kf(t, [w("g", "tarde"), w("g", "tarde") + 0.6], [0, 1])} />, chars: [], sfx: [{ t: w("g", "tarde") + 0.4, s: "heartbeat", v: 0.7 }], overlay: ({ t }) => <Scare t={t} t0={w("g", "cayo")} t1={D("g") + 0.2} text={"SE CAYÓ DEL\nQUINTO PISO"} size={100} top={1000} /> },
  };
})();
export const h6: HorrorDef = { id: "h6", audio: T6.audio, scenes: s6, hook: "Me pagaban el triple por cuidar una obra… si no subía al QUINTO piso.", hookScene: "a", hookAt: 0, hookSfx: "wind", question: "¿Tú subirías? SÍ o NO 👇" };

// ================================================================ #7 cámara 4
const T7 = tools(a7, "h7");
const s7: Record<string, SceneSpec> = (() => {
  const { w, D } = T7;
  const c = { siete: w("c", "siete"), guardia: w("c", "guardia") };
  const e = { vivo: w("e", "vivo"), detiene: w("e", "detiene"), mira: w("e", "mira") };
  return {
    a: { bg: ({ t }) => <Monitores t={t} />, chars: [{ who: "guardia2", x: 540, y: 1700, acts: [{ t: 0, pose: "sit" }] }], sfx: [{ t: 0, s: "hum", v: 0.4 }, { t: w("a", "rechina"), s: "creak", v: 0.5 }] },
    b: { bg: ({ t }) => <CamFeed t={t} cam="CAM 02" time="02:04"><Fig who="guardia2" x={200 + t * 110} y={1500} s={1.8} pose="hold" f={t * 30} /></CamFeed>, chars: [], overlay: ({ t }) => <Clock t={t} t0={0.2} t1={D("b")} text="02:00 AM" /> },
    c: { bg: ({ t }) => <CamFeed t={t} cam="CAM 04" time="03:07"><Fig who="guardia2" x={150 + Math.max(0, t - c.guardia) * 120} y={1500} s={1.8} pose="hold" f={t * 30} /></CamFeed>, chars: [], sfx: [{ t: c.guardia, s: "boom", v: 0.4 }], overlay: ({ t }) => <Clock t={t} t0={c.siete - 0.4} t1={D("c")} text="03:07 AM" /> },
    d: {
      bg: ({ t }) => (t < w("d", "miras") - 0.3 ? <CamFeed t={t} cam="CAM 04 · ZOOM" time="03:08" zoom={kf(t, [0, 1], [1, 2.4])}><Fig who="guardia2" x={540} y={1500} s={1.8} expr="neutral" /></CamFeed> : <Monitores t={t} />),
      chars: [{ who: "guardia2", x: 540, y: 1700, show: false, acts: [{ t: w("d", "miras") - 0.3, show: true }, { t: w("d", "miras") - 0.3, look: 1 }, { t: w("d", "sigue"), expr: "surprise" }] }],
      overlay: ({ t }) => <Scare t={t} t0={w("d", "mancha")} t1={w("d", "miras") - 0.3} text="☕ LA MANCHA" color="#f0e8d0" size={90} top={330} />,
    },
    e: { bg: ({ t }) => <CamFeed t={t} cam="CAM 04" time="03:09" live><Fig who="guardia2" x={540} y={1500} s={2.2} expr={t > e.mira ? "focus" : "neutral"} /></CamFeed>, chars: [], sfx: [{ t: e.mira, s: "boom", v: 0.5 }] },
    f: { bg: ({ t }) => <CamFeed t={t} cam="CAM 04" time="03:09" live><Fig who="guardia2" x={540} y={1500} s={2.2} pose="wave" f={t * 30} expr="joy" /></CamFeed>, chars: [] },
    g: {
      bg: ({ t }) => <Monitores t={t} live={1} />,
      chars: [{ who: "guardia2", x: 540, y: 1700, acts: [{ t: 0, pose: "hold" }, { t: w("g", "voz", 1), expr: "surprise" }] }],
      sfx: [{ t: w("g", "radio"), s: "static", v: 0.5 }, { t: D("g") - 1.6, s: "step", v: 0.6 }, { t: D("g") - 1.0, s: "step", v: 0.7 }, { t: D("g") - 0.4, s: "step", v: 0.8 }],
      overlay: ({ t }) => <Scare t={t} t0={w("g", "voz", 1)} t1={D("g") + 0.2} text="ERA TU VOZ" size={110} top={300} />,
    },
  };
})();
export const h7: HorrorDef = { id: "h7", audio: T7.audio, scenes: s7, hook: "A las 3:07 la cámara grabó a alguien IGUAL a mí.", hookScene: "e", hookAt: 1, hookSfx: "hum", question: "¿Te quedarías en el monitor? SÍ o NO 👇" };

// ================================================================ #9 el plato de la abuela
const T9 = tools(a9, "h9");
const s9: Record<string, SceneSpec> = (() => {
  const { w, D } = T9;
  return {
    a: { bg: ({ t }) => <Rancho t={t} night={false} />, chars: [{ who: "abuela", x: 600, y: 1600, acts: [{ t: 0.5, pose: "wave", dur: 2 }, { t: 0, expr: "joy" }] }], sfx: [{ t: 0, s: "crickets", v: 0.2 }] },
    b: { bg: ({ t }) => <Rancho t={t} plate={kf(t, [w("b", "dejaba"), w("b", "dejaba") + 0.5], [0, 1])} />, chars: [{ who: "abuela", x: 420, y: 1600, facing: -1, acts: [{ t: w("b", "servia"), pose: "hold", dur: 3 }] }], sfx: [{ t: 0, s: "crickets", v: 0.4 }], overlay: ({ t }) => <Clock t={t} t0={w("b", "once") - 0.3} t1={D("b")} text="23:00" /> },
    c: {
      bg: ({ t }) => <Rancho t={t} plate={1} />,
      chars: [
        { who: "nino", x: 760, y: 1600, facing: -1, acts: [{ t: 0, say: "¿Para el perro?" }] },
        { who: "abuela", x: 420, y: 1600, acts: [{ t: w("c", "monte") - 0.4, say: "Para el que viene del monte." }, { t: 0, expr: "focus" }, { t: w("c", "asomarte"), pose: "point", dur: 1.5 }] },
      ],
      sfx: [{ t: 0, s: "crickets", v: 0.4 }],
    },
    d: { bg: ({ t }) => <Rancho t={t} night={false} plate={1} shine />, chars: [], overlay: ({ t }) => <Scare t={t} t0={w("d", "limpio")} t1={D("d") + 0.2} text="✨ LIMPIO ✨" color="#f0e8d0" size={100} top={330} /> },
    e: {
      bg: ({ t }) => <Rancho t={t} />,
      chars: [{ who: "nino", x: 540, y: 1600, acts: [{ t: 0, expr: "sadness" }, { t: w("e", "monte"), look: 1 }, { t: w("e", "miedo"), pose: "cower", dur: 3 }] }],
      sfx: [{ t: 0, s: "crickets", v: 0.4 }],
      overlay: ({ t }) => <Clock t={t} t0={w("e", "once") - 0.3} t1={D("e")} text="23:30" />,
    },
    f: { bg: ({ t }) => <Rancho t={t} />, chars: [], sfx: [{ t: 0, s: "crickets", v: 0.5 }], overlay: ({ t }) => <><Clock t={t} t0={0.2} t1={D("f")} text="00:00" /><Scare t={t} t0={w("f", "tiempo")} t1={D("f") + 0.2} text="SILENCIO" color="#f0e8d0" size={100} top={330} /></> },
    g: {
      bg: ({ t }) => <Puerta t={t} night />,
      chars: [],
      sfx: [{ t: w("g", "tres"), s: "knock", v: 0.8 }],
      overlay: ({ t }) => (
        <>
          <Clock t={t} t0={0.2} t1={D("g")} text="01:00 AM" />
          <Scare t={t} t0={w("g", "mijo") - 0.2} t1={D("g") + 0.2} text={"“Mijo… se me olvidó tu plato.\nÁbreme.”"} color="#ffd0c0" size={66} top={330} />
        </>
      ),
    },
    h: {
      bg: ({ t }) => (t < w("h", "roncar") + 0.8 ? <Cuarto t={t} /> : <Puerta t={t} night />),
      chars: [{ who: "abuela", x: 360, y: 1700, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "sleep" }, { t: w("h", "roncar") + 0.8, show: false }] }],
      sfx: [{ t: w("h", "roncar") + 0.8, s: "creak", v: 0.6 }],
      overlay: ({ t }) => <Scare t={t} t0={w("h", "roncar") + 0.9} t1={D("h") + 0.2} text={"ENTONCES…\n¿QUIÉN TOCA?"} size={110} top={320} />,
    },
  };
})();
export const h9: HorrorDef = { id: "h9", audio: T9.audio, scenes: s9, hook: "Mi abuela dejaba comida afuera cada noche… una noche NO la dejó.", hookScene: "f", hookAt: 0.5, hookSfx: "crickets", question: "¿Tú abrirías la puerta? SÍ o NO 👇" };

// ================================================================ #10 el clóset del pasillo
const T10 = tools(a10, "h10");
const s10: Record<string, SceneSpec> = (() => {
  const { w, D } = T10;
  return {
    a: { bg: ({ t }) => <Pasillo t={t} />, chars: [], overlay: ({ t }) => <Scare t={t} t0={w("a", "tercio") - 0.3} t1={D("a") + 0.2} text={"$12,000 → $4,000"} color="#7dff4a" size={100} top={330} /> },
    b: {
      bg: ({ t }) => <Pasillo t={t} />,
      chars: [
        { who: "dueno", x: 300, y: 1600, acts: [{ t: w("b", "llaves"), pose: "hold", dur: 2 }, { t: 0, expr: "joy" }] },
        { who: "prota", x: 760, y: 1600, facing: -1, acts: [] },
      ],
      overlay: ({ t }) => <Hoja k={kf(t, [w("b", "clausula") - 0.3, w("b", "clausula")], [0, 1])} title="CONTRATO · CLÁUSULA 14" lines={["El inquilino NO podrá abrir el clóset del pasillo.", "Bajo ninguna circunstancia.", "", "Firma: ____✍️____"]} red={0} />,
    },
    c: { bg: ({ t }) => <Pasillo t={t} />, chars: [], overlay: ({ t }) => <Scare t={t} t0={w("c", "oxidado")} t1={w("c", "pared")} text="🔒" size={200} top={330} /> },
    d: { bg: ({ t }) => (t < w("d", "segunda") - 0.3 ? <Pasillo t={t} /> : <Cuarto t={t} />), chars: [{ who: "prota", x: 360, y: 1700, show: false, acts: [{ t: w("d", "segunda") - 0.3, show: true }, { t: 0, pose: "sit" }, { t: 0, expr: "surprise" }] }] },
    e: { bg: ({ t }) => <Pasillo t={t} night shake={1} />, chars: [], sfx: [{ t: w("e", "rascando") - 0.2, s: "scratch", v: 0.8 }, { t: w("e", "rascando") + 2.2, s: "scratch", v: 0.8 }], overlay: ({ t }) => <Clock t={t} t0={0.2} t1={D("e")} text="03:00 AM" /> },
    f: { bg: ({ t }) => <Pasillo t={t} night paper={kf(t, [w("f", "papel") - 0.6, w("f", "papel")], [0, 1])} />, chars: [], sfx: [{ t: w("f", "papel") - 0.6, s: "paper", v: 0.6 }] },
    g: { bg: ({ t }) => <Pasillo t={t} night paper={1} />, chars: [], overlay: ({ t }) => <Hoja k={kf(t, [0.2, 0.5], [0, 1])} title="📄" lines={["(tu letra)", "", "Firma: tu firma ✍️"]} red={2} /> },
    h: {
      bg: ({ t }) => <Pasillo t={t} night paper={1} lockFall={kf(t, [w("h", "casa"), w("h", "casa") + 0.4], [0, 1])} />,
      chars: [],
      sfx: [{ t: w("h", "casa") + 0.3, s: "clank", v: 0.9 }],
      overlay: ({ t }) => (
        <>
          <Hoja k={kf(t, [w("h", "dice") - 0.2, w("h", "dice"), w("h", "casa"), w("h", "casa") + 0.3], [0, 1, 1, 0])} title="📄" lines={["Ya puedes abrir.", "Ahora te toca a ti", "cuidar la casa."]} red={2} />
          <Scare t={t} t0={w("h", "casa") + 0.3} t1={D("h") + 0.2} text="CLANC" color="#f0e8d0" size={130} top={330} />
        </>
      ),
    },
  };
})();
export const h10: HorrorDef = { id: "h10", audio: T10.audio, scenes: s10, hook: "El alquiler era baratísimo… con UNA sola condición.", hookScene: "e", hookAt: 1, hookSfx: "scratch", question: "¿Tú abrirías el clóset? SÍ o NO 👇", noCaptions: [] };
void FONT;
