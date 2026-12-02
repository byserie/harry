import React from "react";
import { AbsoluteFill } from "remotion";
import { SceneSpec } from "../engine/types";
import { AudioData } from "../engine/Part";
import { kf } from "../lib/pose";
import { wordClock } from "../scenes/util";
import { Clock, HorrorAudio, HorrorDef, Scare } from "./horror";
import { Hoja } from "./sets2";
import { CajaRegalo, FotoDormido, MarcoFoto, OficinaXmas, SalaXmas } from "./sets3";
import a7 from "../data/s7.audio.json";
import a8 from "../data/s8.audio.json";

export const tools = (data: unknown, tag: string) => {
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
const Photo: React.FC<{ t: number; t0: number; t1: number; children: React.ReactNode; rot?: number }> = ({ t, t0, t1, children, rot = -3 }) => {
  const k = kf(t, [t0, t0 + 0.2, t1 - 0.15, t1], [0, 1, 1, 0]);
  if (k <= 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 300, pointerEvents: "none" }}>
      <div style={{ width: 900, height: 675, border: "18px solid #f4f0e4", boxShadow: "0 30px 60px #000", rotate: `${rot}deg`, scale: String(0.7 + 0.3 * k), opacity: k, overflow: "hidden", background: "#000" }}>{children}</div>
    </AbsoluteFill>
  );
};

// ================================================================ #7 el intercambio navideño
const T7 = tools(a7, "s7");
const s7: Record<string, SceneSpec> = (() => {
  const { w, D } = T7;
  const crowd = (cheer: number, from = 0): SceneSpec["chars"] => [
    { who: "amigo1", x: 60, y: 1600, acts: [{ t: from, pose: "cheer", dur: cheer }, { t: 0, expr: "joy" }] },
    { who: "vecina", x: 300, y: 1620, acts: [{ t: from + 0.2, pose: "cheer", dur: cheer }, { t: 0, expr: "joy" }] },
    { who: "companero", x: 780, y: 1620, facing: -1, acts: [{ t: from + 0.1, pose: "cheer", dur: cheer }, { t: 0, expr: "joy" }] },
    { who: "amigo2", x: 1020, y: 1600, facing: -1, acts: [{ t: from + 0.3, pose: "cheer", dur: cheer }, { t: 0, expr: "joy" }] },
  ];
  const d = { lunes: w("d", "lunes"), martes: w("d", "martes"), miercoles: w("d", "miercoles"), jueves: w("d", "jueves"), ultima: w("d", "ultima"), esquina: w("d", "esquina") };
  const g = { licha: w("g", "licha"), mirando: w("g", "mirando"), llavero: w("g", "llavero"), igual: w("g", "igual", 1) };
  return {
    a: {
      bg: ({ t }) => <OficinaXmas t={t} />,
      chars: [
        { who: "prota", x: 360, y: 1600, acts: [{ t: w("a", "taza") - 0.3, pose: "hold", dur: 2 }, { t: 0, expr: "joy" }] },
        { who: "vecina", x: 720, y: 1600, facing: -1, acts: [{ t: w("a", "taza"), expr: "joy" }] },
      ],
      sfx: [{ t: 0.2, s: "sparkle", v: 0.4 }],
      overlay: ({ t }) => <Scare t={t} t0={w("a", "trescientos") - 0.2} t1={w("a", "papelitos") + 1} text="🎁 MÁX. $300" color="#7dff4a" size={100} top={330} />,
    },
    b: {
      bg: ({ t }) => <OficinaXmas t={t} />,
      chars: [...crowd(4, w("b", "gritan")), { who: "prota", x: 540, y: 1640, acts: [{ t: 0, expr: "joy" }] }],
      sfx: [{ t: w("b", "gritan"), s: "cheer", v: 0.6 }],
      overlay: ({ t }) => (
        <>
          <Scare t={t} t0={w("b", "gritan")} t1={D("b") + 0.2} text="¡QUE LO ABRA! 🎉" color="#ffe14d" size={100} top={330} />
          <AbsoluteFill style={{ opacity: kf(t, [w("b", "caja") - 0.2, w("b", "caja")], [0, 1]), scale: "0.6", translate: "0 -260px" }}>
            <CajaRegalo open={0} />
          </AbsoluteFill>
        </>
      ),
    },
    c: {
      bg: ({ t }) => <OficinaXmas t={t} />,
      chars: [{ who: "prota", x: 540, y: 1700, acts: [{ t: w("c", "fotos"), expr: "surprise" }, { t: w("c", "durmiendo"), expr: "sadness" }] }],
      sfx: [{ t: w("c", "adentro"), s: "paper", v: 0.6 }, { t: w("c", "tu", 0), s: "boom", v: 0.6 }],
      overlay: ({ t }) => (
        <>
          <AbsoluteFill style={{ opacity: kf(t, [0, 0.2, w("c", "fotos") - 0.2, w("c", "fotos")], [0, 1, 1, 0]), scale: "0.6", translate: "0 -260px" }}>
            <CajaRegalo open={kf(t, [0.2, 0.8], [0, 1])} />
          </AbsoluteFill>
          <Photo t={t} t0={w("c", "fotos")} t1={D("c") + 0.3}>
            <FotoDormido label="LUN · 02:47" />
          </Photo>
        </>
      ),
    },
    d: {
      bg: ({ t }) => <OficinaXmas t={t} />,
      chars: [],
      sfx: [{ t: d.martes, s: "paper", v: 0.4 }, { t: d.miercoles, s: "paper", v: 0.4 }, { t: d.jueves, s: "paper", v: 0.4 }, { t: d.esquina, s: "boom", v: 0.6 }],
      overlay: ({ t }) => (
        <>
          <Photo t={t} t0={0} t1={d.martes} rot={-3}><FotoDormido label="LUN · 02:47" /></Photo>
          <Photo t={t} t0={d.martes} t1={d.miercoles} rot={2}><FotoDormido label="MAR · 03:10" /></Photo>
          <Photo t={t} t0={d.miercoles} t1={d.jueves} rot={-2}><FotoDormido label="MIÉ · 02:55" /></Photo>
          <Photo t={t} t0={d.jueves} t1={d.ultima} rot={3}><FotoDormido label="JUE · 03:20" /></Photo>
          <Photo t={t} t0={d.ultima} t1={D("d") + 0.3} rot={-1}><FotoDormido label="ANOCHE · 03:12" corner /></Photo>
          <Scare t={t} t0={d.esquina} t1={D("d") + 0.2} text="DESDE ADENTRO" size={90} top={1080} />
        </>
      ),
    },
    e: {
      bg: ({ t }) => <OficinaXmas t={t} />,
      chars: [{ who: "prota", x: 540, y: 1700, acts: [{ t: 0, expr: "sadness" }, { t: w("e", "tarjeta"), pose: "hold", dur: 4 }] }],
      sfx: [{ t: w("e", "ver"), s: "heartbeat", v: 0.6 }],
      overlay: ({ t }) => <Hoja k={kf(t, [w("e", "tarjeta") - 0.2, w("e", "tarjeta")], [0, 1])} title="🎄" lines={["", "Esta noche sí me vas a ver."]} red={1} />,
    },
    f: {
      bg: ({ t }) => <OficinaXmas t={t} />,
      chars: [...crowd(8, 0), { who: "prota", x: 540, y: 1640, acts: [{ t: 0, expr: "surprise" }] }],
      sfx: [{ t: 0, s: "cheer", v: 0.6 }, { t: 2.5, s: "cheer", v: 0.5 }],
      overlay: ({ t }) => <Scare t={t} t0={w("f", "doce")} t1={D("f") + 0.2} text="👏👏👏" size={150} top={330} />,
    },
    g: {
      bg: ({ t }) => <OficinaXmas t={t} keys={kf(t, [g.llavero, g.llavero + 0.4], [0, 1])} />,
      chars: [
        { who: "licha", x: -130, y: 1620, acts: [{ t: 0, expr: "focus" }] },
        { who: "prota", x: 560, y: 1640, facing: -1, acts: [{ t: g.licha, expr: "surprise" }, { t: g.igual, expr: "sadness" }] },
      ],
      sfx: [{ t: g.llavero, s: "chime", v: 0.4 }, { t: g.igual + 0.4, s: "heartbeat", v: 0.7 }],
      overlay: ({ t }) => <Scare t={t} t0={g.igual} t1={D("g") + 0.2} text={"🔑 UNA LLAVE\nIGUAL A LA TUYA"} size={90} top={330} />,
    },
  };
})();
export const s7def: HorrorDef = { id: "s7", audio: T7.audio, scenes: s7, hook: "En el intercambio de la oficina, mi regalo eran FOTOS de mí durmiendo.", hookScene: "d", hookAt: 6.2, hookSfx: "cheer", question: "¿Regresarías a tu casa esa noche? SÍ o NO 👇" };

// ================================================================ #8 el primo que volvió
const T8 = tools(a8, "s8");
const s8: Record<string, SceneSpec> = (() => {
  const { w, D } = T8;
  const fam = (extra: SceneSpec["chars"] = []): SceneSpec["chars"] => [
    { who: "abuela", x: 120, y: 1640, acts: [{ t: 0, expr: "focus" }] },
    { who: "mama", x: 340, y: 1640, acts: [{ t: 0, expr: "joy" }] },
    ...extra,
  ];
  const h = { foto: w("h", "foto"), menos: w("h", "menos"), mirandote: w("h", "mirandote") };
  return {
    a: { bg: ({ t }) => <SalaXmas t={t} />, chars: [{ who: "mama", x: 700, y: 1640, facing: -1, acts: [{ t: 0, expr: "sadness" }] }], sfx: [{ t: 0, s: "wind", v: 0.3 }], overlay: ({ t }) => <Scare t={t} t0={w("a", "diez") - 0.2} t1={w("a", "tienda") + 1.2} text="IVÁN · 15 AÑOS" color="#f0e8d0" size={90} top={330} /> },
    b: {
      bg: ({ t }) => <SalaXmas t={t} />,
      chars: [
        { who: "mama", x: 500, y: 1640, facing: -1, acts: [{ t: w("b", "tocaron"), expr: "surprise" }] },
        { who: "ivan", x: -270, y: 1640, show: false, acts: [{ t: w("b", "era") - 0.2, show: true }, { t: w("b", "era"), walk: 200, dur: 1.5 }, { t: 0, expr: "neutral" }] },
      ],
      sfx: [{ t: w("b", "tocaron"), s: "knock", v: 0.8 }, { t: w("b", "era"), s: "creak", v: 0.5 }],
      overlay: ({ t }) => <Clock t={t} t0={w("b", "once") - 0.3} t1={D("b")} text="23:00" />,
    },
    c: {
      bg: ({ t }) => <SalaXmas t={t} />,
      chars: [
        { who: "ivan", x: 300, y: 1640, acts: [{ t: w("c", "conto"), talk: 4 }] },
        { who: "mama", x: 620, y: 1640, facing: -1, acts: [{ t: 0, expr: "surprise" }, { t: 0.3, rot: 80, dur: 0.5 }, { t: 0.3, move: { y: 1700 }, dur: 0.5 }] },
        { who: "prota", x: 860, y: 1640, facing: -1, acts: [{ t: w("c", "lloraron"), expr: "sadness" }] },
      ],
      sfx: [{ t: 0.5, s: "boom", v: 0.4 }],
    },
    d: {
      bg: ({ t }) => <SalaXmas t={t} />,
      chars: [
        { who: "ivan", x: 360, y: 1640, acts: [{ t: w("d", "cancion") - 0.2, talk: 3 }, { t: 0, expr: "joy" }] },
        { who: "mama", x: 700, y: 1640, facing: -1, acts: [{ t: w("d", "cancion"), expr: "sadness" }] },
      ],
      sfx: [{ t: w("d", "cancion"), s: "chime", v: 0.4 }],
      overlay: ({ t }) => <Scare t={t} t0={w("d", "cancion")} t1={D("d") + 0.2} text="🎵" size={160} top={330} />,
    },
    e: {
      bg: ({ t }) => <SalaXmas t={t} />,
      chars: fam([
        { who: "ivan", x: 600, y: 1640, acts: [{ t: 0, expr: "joy" }] },
        { who: "prota", x: 860, y: 1640, facing: -1, acts: [{ t: w("e", "jalo"), move: { x: 160 }, dur: 0.4 }, { t: w("e", "jalo") + 0.3, face: 1 }] },
      ]),
      overlay: ({ t }) => <Clock t={t} t0={0.2} t1={D("e")} text="00:00" />,
    },
    f: {
      bg: ({ t }) => <SalaXmas t={t} />,
      chars: [
        { who: "abuela", x: 380, y: 1640, acts: [{ t: 0, talk: 6 }, { t: 0, expr: "focus" }] },
        { who: "prota", x: 700, y: 1640, facing: -1, acts: [{ t: w("f", "nada"), expr: "surprise" }] },
      ],
      overlay: ({ t }) => <Scare t={t} t0={w("f", "cicatriz") - 0.1} t1={w("f", "muchacho")} text="🩹 CICATRIZ · 7 AÑOS" color="#f0e8d0" size={80} top={330} />,
    },
    g: {
      bg: ({ t }) => <SalaXmas t={t} />,
      chars: [
        { who: "ivan", x: 300, y: 1640, acts: [{ t: w("g", "miro"), face: 1 }, { t: w("g", "sonrio"), expr: "joy" }] },
        { who: "prota", x: 800, y: 1640, facing: -1, acts: [{ t: 0, expr: "surprise" }] },
      ],
      overlay: ({ t }) => <Scare t={t} t0={w("g", "lisa") - 0.1} t1={w("g", "miro")} text="✋ LISA" color="#f0e8d0" size={120} top={330} />,
    },
    h: {
      bg: ({ t }) => <SalaXmas t={t} flash={kf(t, [h.foto - 0.1, h.foto, h.foto + 0.35], [0, 1, 0])} />,
      chars: [
        { who: "abuela", x: 60, y: 1640, acts: [] },
        { who: "mama", x: 260, y: 1640, acts: [{ t: 0, expr: "joy" }] },
        { who: "ivan", x: 520, y: 1640, facing: -1, acts: [{ t: 0, expr: "joy" }] },
        { who: "prota", x: 780, y: 1640, acts: [{ t: 0, expr: "surprise" }] },
        { who: "amigo1", x: 1000, y: 1640, facing: -1, acts: [{ t: 0, expr: "joy" }] },
      ],
      sfx: [{ t: h.foto, s: "zap", v: 0.5 }, { t: h.mirandote + 0.4, s: "heartbeat", v: 0.7 }],
      overlay: ({ t }) => (
        <>
          <MarcoFoto k={kf(t, [h.foto, h.foto + 0.3], [0, 1])} />
          <Scare t={t} t0={h.menos} t1={D("h") + 0.2} text={"MENOS ÉL"} size={120} top={330} />
        </>
      ),
    },
  };
})();
export const s8def: HorrorDef = { id: "s8", audio: T8.audio, scenes: s8, hook: "Mi primo desaparecido volvió para Navidad… y mi abuela me dijo: ese NO es tu primo.", hookScene: "h", hookAt: 2.5, hookSfx: "zap", question: "¿Tú le dirías a tu tía? SÍ o NO 👇" };
