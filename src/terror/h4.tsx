import React from "react";
import { AbsoluteFill } from "remotion";
import { SceneSpec } from "../engine/types";
import { AudioData } from "../engine/Part";
import { kf } from "../lib/pose";
import { wordClock } from "../scenes/util";
import { Clock, HorrorAudio, HorrorDef, Scare } from "./horror";
import { ChatScreen, Cuarto, FotoTecho, Notif, RetratoAbuelo } from "./sets";
import data from "../data/h4.audio.json";

const audio = data as unknown as HorrorAudio;
const wc = wordClock(audio as unknown as AudioData);
const D = (id: string) => (audio.scenes.find((s) => s.id === id)?.dur ?? 300) / 30;
const w = (sc: string, word: string, nth = 0) => {
  try {
    return wc(sc, word, nth);
  } catch {
    console.warn(`[h4] falta "${word}" en ${sc}`);
    return D(sc) * 0.5;
  }
};

const GRUPO = "Familia Ramírez 👨‍👩‍👧‍👦";
const CHAT0 = [
  { from: "Tía Lupe", sticker: "🌹", at: 0 },
  { from: "Tía Lupe", text: "Buenos días familia bonita ☀️🙏", at: 0 },
  { from: "Primo Toño", text: "jajaja miren este meme 😂😂", at: 0.6 },
  { from: "Mamá", text: "Reenviado: si no compartes esto en 10 min…", at: 1.4 },
  { from: "Tía Lupe", sticker: "💐", at: 2.2 },
];

const a = { grupo: w("a", "grupo"), ochenta: w("a", "ochenta"), memes: w("a", "memes") };
const b = { martes: w("b", "martes"), murio: w("b", "murio"), infarto: w("b", "infarto"), veladoras: w("b", "veladoras"), paz: w("b", "paz") };
const c = { jueves: w("c", "jueves"), vibra: w("c", "vibra"), chuy: w("c", "chuy"), sientas: w("c", "sientas"), tia: w("c", "tia") };
const d = { escribes: w("d", "escribes"), quien: w("d", "quien"), contesta: w("d", "contesta"), enterramos: w("d", "enterramos"), mama: w("d", "mama"), prendido: w("d", "prendido") };
const e = { play: w("e", "play"), voz: w("e", "voz"), llegue: w("e", "llegue"), oscuro: w("e", "oscuro") };
const f = { nadie: w("f", "nadie"), escucharon: w("f", "escucharon"), palomita: w("f", "palomita"), escribe: w("f", "escribe") };
const g = { cinco: w("g", "cinco"), foto: w("g", "foto"), cuarto: w("g", "cuarto"), arriba: w("g", "arriba") };
const h = { cama: w("h", "cama"), foto: w("h", "foto"), debajo: w("h", "debajo"), luz: w("h", "luz") };

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => <ChatScreen t={t} title={GRUPO} sub="83 mensajes nuevos" msgs={[...CHAT0, { from: "Primo Toño", sticker: "🤣", at: a.memes }, { from: "Mamá", text: "Buenas noches a todos 🌙🙏", at: a.memes + 0.6 }]} />,
    chars: [],
    sfx: [{ t: 0.3, s: "notify", v: 0.4 }, { t: 1.2, s: "notify", v: 0.4 }, { t: 2.3, s: "notify", v: 0.4 }, { t: a.memes, s: "notify", v: 0.4 }],
  },
  b: {
    bg: ({ t }) =>
      t < b.veladoras - 0.3 ? (
        <RetratoAbuelo t={t} />
      ) : (
        <ChatScreen t={t - b.veladoras + 0.3} title={GRUPO} sub="" msgs={[{ from: "Tía Lupe", text: "🕯️ Descanse en paz, papá 🕯️", at: 0 }, { from: "Mamá", text: "QEPD 🙏🕯️", at: 0.4 }, { from: "Primo Toño", text: "🕯️🕯️🕯️", at: 0.8 }, { from: "Tía Lupe", sticker: "🕯️", at: 1.2 }, { from: "Prima Karla", text: "Te vamos a extrañar abuelito 💔", at: 1.6 }]} />
      ),
    chars: [],
    sfx: [{ t: b.murio, s: "boom", v: 0.3 }, { t: b.veladoras, s: "notify", v: 0.4 }],
    overlay: ({ t }) => <Scare t={t} t0={b.murio} t1={b.veladoras - 0.3} text={"ABUELO CHUY\n1941 – 2026"} color="#f0e8d0" size={80} top={260} />,
  },
  c: {
    bg: ({ t }) => <Cuarto t={t} glow={kf(t, [c.vibra, c.vibra + 0.2], [0, 1])} />,
    chars: [{ who: "prota", x: 360, y: 1700, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "sleep" }, { t: c.vibra + 0.3, expr: "surprise" }, { t: c.sientas, pose: "hold", dur: 6 }, { t: c.tia, expr: "focus" }] }],
    sfx: [{ t: c.vibra, s: "vibrate", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Clock t={t} t0={c.jueves} t1={D("c")} text="03:00 AM" />
        <Notif t={t} at={c.chuy - 0.3} title="Chuy" text="🎤 Audio · 0:07" />
      </>
    ),
  },
  d: {
    bg: ({ t }) => (
      <ChatScreen
        t={t}
        title="Prima Karla"
        avatar="👩"
        sub="en línea"
        typing={[d.contesta - 0.9, d.contesta]}
        msgs={[
          { me: true, text: "¿Quién tiene el celular del abuelo?", at: d.quien },
          { text: "Lo enterramos con él.", at: d.enterramos },
          { text: "Mi mamá se lo puso en la bolsa del saco.", at: d.mama },
          { text: "Estaba prendido.", at: d.prendido },
        ]}
      />
    ),
    chars: [],
    sfx: [{ t: d.escribes, s: "typing", v: 0.6 }, { t: d.enterramos, s: "notify", v: 0.5 }, { t: d.prendido, s: "boom", v: 0.4 }],
  },
  e: {
    bg: ({ t }) => <ChatScreen t={t} title={GRUPO} sub="" msgs={[{ from: "Chuy", audio: { dur: "0:07", p: kf(t, [e.play, e.oscuro + 1.2], [0, 1]) }, at: 0 }]} dim={0} />,
    chars: [],
    sfx: [{ t: e.play, s: "static", v: 0.25 }],
    overlay: ({ t }) => (
      <>
        <AbsoluteFill style={{ background: "#600", opacity: kf(t, [e.llegue, e.llegue + 0.4], [0, 0.25]) }} />
        <Scare t={t} t0={e.llegue} t1={D("e")} text={"“Ya llegué, mijo…\naquí está muy oscuro.”"} color="#ffd0c0" size={66} top={300} />
      </>
    ),
  },
  f: {
    bg: ({ t }) => (
      <ChatScreen
        t={t}
        title={GRUPO}
        typing={[f.escribe - 0.8, f.escribe + 0.4]}
        msgs={[{ from: "Chuy", audio: { dur: "0:07", p: 1 }, at: 0, ticks: true }]}
      />
    ),
    chars: [],
    overlay: ({ t }) => <Scare t={t} t0={f.palomita} t1={f.escribe} text="✓✓" color="#5ec4ff" size={260} top={700} />,
  },
  g: {
    bg: ({ t }) => (
      <ChatScreen t={t} title={GRUPO} msgs={[{ from: "Chuy", audio: { dur: "0:07", p: 1 }, at: 0, ticks: true }, { from: "Chuy", photo: t > g.cuarto - 0.4 ? <FotoTecho /> : <div style={{ width: 700, height: 700, background: "#223" }} />, at: g.foto - 0.2 }]} />
    ),
    chars: [],
    sfx: [{ t: g.foto, s: "notify", v: 0.6 }, { t: g.arriba, s: "boom", v: 0.5 }],
    overlay: ({ t }) => <Clock t={t} t0={g.cinco - 0.3} t1={D("g")} text="03:05 AM" />,
  },
  h: {
    bg: ({ t }) => <Cuarto t={t} glow={1} shadow={kf(t, [h.debajo - 0.6, h.debajo + 0.6], [0, 1])} />,
    chars: [{ who: "prota", x: 360, y: 1700, acts: [{ t: 0, pose: "sit" }, { t: 0, pose: "hold" }, { t: 0, expr: "surprise" }, { t: h.foto + 0.6, look: -1 }, { t: h.debajo, expr: "sadness" }] }],
    sfx: [{ t: h.luz + 0.4, s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Notif t={t} at={h.debajo} title="Chuy" text="no apagues la luz" />
        <Scare t={t} t0={h.luz + 0.2} t1={D("h") + 0.2} text={"NO APAGUES\nLA LUZ"} color="#ff3a3a" size={120} top={300} />
      </>
    ),
  },
};

export const h4: HorrorDef = {
  id: "h4",
  audio,
  scenes,
  hook: "Mi abuelo murió el martes… y el jueves mandó un AUDIO al grupo.",
  hookScene: "c",
  hookAt: 3.5,
  hookSfx: "vibrate",
  question: "¿Tú saldrías del grupo? SÍ o NO 👇",
};
