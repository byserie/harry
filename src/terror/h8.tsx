import React from "react";
import { AbsoluteFill } from "remotion";
import { SceneSpec } from "../engine/types";
import { AudioData } from "../engine/Part";
import { kf } from "../lib/pose";
import { wordClock } from "../scenes/util";
import { Clock, HorrorAudio, HorrorDef, Scare } from "./horror";
import { Boletin, Programa, Pueblo, Puerta, Sala90, VHS } from "./sets";
import data from "../data/h8.audio.json";

const audio = data as unknown as HorrorAudio;
const wc = wordClock(audio as unknown as AudioData);
const D = (id: string) => (audio.scenes.find((s) => s.id === id)?.dur ?? 300) / 30;
const w = (sc: string, word: string, nth = 0) => {
  try {
    return wc(sc, word, nth);
  } catch {
    console.warn(`[h8] falta "${word}" en ${sc}`);
    return D(sc) * 0.5;
  }
};

const a = { nueve: w("a", "nueve"), noticias: w("a", "noticias"), misa: w("a", "misa"), caricaturas: w("a", "caricaturas") };
const b = { noche: w("b", "noche"), abuelo: w("b", "abuelo"), tres: w("b", "tres"), cambio: w("b", "cambio") };
const c = { fondo: w("c", "fondo"), boletin: w("c", "boletin"), informa: w("c", "informa") };
const e = { lista: w("e", "lista"), creditos: w("e", "creditos") };
const f = { rio: w("f", "rio"), apago: w("f", "apago"), ultimo: w("f", "ultimo"), mio: w("f", "mio") };
const g = { siguiente: w("g", "siguiente"), canal: w("g", "canal"), semana: w("g", "semana"), tocaron: w("g", "tocaron"), rosa: w("g", "rosa"), guadalajara: w("g", "guadalajara") };
const h = { nunca: w("h", "nunca"), guadalajara: w("h", "guadalajara") };

const BOLETIN = [
  "SE INFORMA A LA POBLACIÓN QUE, A PARTIR DE ESTA NOCHE,",
  "NINGÚN FAMILIAR HA SALIDO DEL PUEBLO.",
  "SI ALGUIEN TOCA SU PUERTA DICIENDO QUE REGRESÓ DE VIAJE: NO ABRA.",
  "SI ESCUCHA SU NOMBRE DESDE LA CALLE: NO CONTESTE.",
  "SI UN FAMILIAR LE HABLA DESDE OTRO CUARTO Y USTED VIVE SOLO:",
  "SALGA POR LA VENTANA.",
];
const NOMBRES = ["ROSA MARTÍNEZ", "JOSÉ LUIS ORTEGA", "MARÍA ELENA SOTO", "PEDRO RAMÍREZ", "CARMEN DELGADO", "ANTONIO REYES", "GUADALUPE HERRERA", "FRANCISCO NÚÑEZ", "— TÚ —"];

const scenes: Record<string, SceneSpec> = {
  a: {
    bg: ({ t }) => (
      <VHS t={t} date="CANAL 9 · 1997">
        <Programa t={t} kind={t < a.misa - 0.2 ? "noticias" : t < a.caricaturas - 0.2 ? "misa" : "caricatura"} />
      </VHS>
    ),
    chars: [],
    sfx: [{ t: 0, s: "static", v: 0.3 }, { t: a.misa - 0.2, s: "static", v: 0.25 }, { t: a.caricaturas - 0.2, s: "static", v: 0.25 }],
  },
  b: {
    bg: ({ t }) => <Sala90 t={t} tv={1} />,
    chars: [
      { who: "abuelo", x: 90, y: 1430, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "sleep" }] },
      { who: "nino", x: 760, y: 1500, facing: -1, acts: [{ t: 0, expr: "sleep" }, { t: b.tres - 0.3, expr: "surprise" }] },
    ],
    sfx: [{ t: b.cambio, s: "static", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Scare t={t} t0={b.noche - 0.2} t1={b.tres - 0.3} text="1997" color="#f0e8d0" size={120} top={300} />
        <Clock t={t} t0={b.tres - 0.2} t1={D("b")} text="03:00 AM" />
      </>
    ),
  },
  c: {
    bg: ({ t }) => (
      <VHS t={t} date="03:00 AM">
        <Boletin t={t} lines={BOLETIN} start={c.informa - 0.5} speed={95} />
      </VHS>
    ),
    chars: [],
    sfx: [{ t: 0, s: "static", v: 0.5 }, { t: c.fondo, s: "organ", v: 0.45 }, { t: c.boletin, s: "organ", v: 0.4 }],
  },
  d: {
    bg: ({ t }) => (
      <VHS t={t} date="03:01 AM">
        <Boletin t={t} lines={BOLETIN} start={-D("c") + c.informa - 0.5} speed={95} />
      </VHS>
    ),
    chars: [],
    sfx: [{ t: 0.2, s: "organ", v: 0.4 }, { t: 4.2, s: "organ", v: 0.4 }, { t: 8.2, s: "organ", v: 0.4 }],
  },
  e: {
    bg: ({ t }) => (
      <VHS t={t} date="03:02 AM">
        <Boletin t={t} title="LISTA" lines={NOMBRES} start={e.lista - 0.4} speed={130} highlightLast />
      </VHS>
    ),
    chars: [],
    sfx: [{ t: 0.2, s: "organ", v: 0.35 }],
  },
  f: {
    bg: ({ t }) => <Sala90 t={t} tv={1} tvOff={kf(t, [f.apago, f.apago + 0.3], [0, 1])} />,
    chars: [
      { who: "abuelo", x: 90, y: 1430, acts: [{ t: 0, pose: "sit" }, { t: f.rio, expr: "joy" }, { t: f.apago - 0.3, pose: "point", dur: 0.8 }] },
      { who: "nino", x: 760, y: 1500, facing: -1, acts: [{ t: 0, expr: "surprise" }, { t: f.mio, expr: "sadness" }] },
    ],
    sfx: [{ t: f.apago, s: "zap", v: 0.5 }, { t: f.mio, s: "boom", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <AbsoluteFill style={{ opacity: kf(t, [f.ultimo - 0.3, f.ultimo, f.mio + 0.8, f.mio + 1.2], [0, 1, 1, 0]) }}>
          <VHS t={t} date="03:03 AM">
            <AbsoluteFill style={{ background: "#1a3ab8", alignItems: "center", justifyContent: "center", fontFamily: "'Courier New', monospace", fontSize: 110, fontWeight: 700, color: "#ff4040" }}>— TÚ —</AbsoluteFill>
          </VHS>
        </AbsoluteFill>
      </>
    ),
  },
  g: {
    bg: ({ t }) => (t < g.tocaron - 0.3 ? <Pueblo t={t} /> : <Puerta t={t} open={kf(t, [g.rosa - 0.6, g.rosa - 0.1], [0, 1])} />),
    chars: [
      { who: "abuelo", x: 300, y: 1500, acts: [{ t: g.canal, rot: -6, dur: 0.2 }, { t: g.canal + 0.25, rot: 6, dur: 0.2 }, { t: g.canal + 0.5, rot: 0, dur: 0.2 }, { t: g.tocaron - 0.3, show: false }] },
      { who: "vecina", x: 760, y: 1500, facing: -1, acts: [{ t: g.canal + 0.2, rot: 6, dur: 0.2 }, { t: g.canal + 0.45, rot: -6, dur: 0.2 }, { t: g.canal + 0.7, rot: 0, dur: 0.2 }, { t: g.tocaron - 0.3, show: false }] },
      { who: "tiarosa", x: 540, y: 1500, show: false, acts: [{ t: g.rosa - 0.2, show: true }, { t: 0, expr: "joy" }, { t: g.rosa, pose: "hold", dur: 8 }] },
    ],
    sfx: [{ t: g.tocaron, s: "knock", v: 0.8 }, { t: g.rosa - 0.6, s: "creak", v: 0.6 }],
    overlay: ({ t }) => <Scare t={t} t0={g.tocaron} t1={g.rosa - 0.4} text="TOC… TOC… TOC…" color="#f0e8d0" size={100} top={320} />,
  },
  h: {
    bg: ({ t }) => <Puerta t={t} open={1} />,
    chars: [{ who: "tiarosa", x: 540, y: 2250, s: 2.2, acts: [{ t: 0, expr: "joy" }, { t: 0, pose: "hold" }, { t: h.nunca, scale: 2.6, dur: 2.5 }] }],
    autoCam: false,
    sfx: [{ t: h.guadalajara + 0.5, s: "heartbeat", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <AbsoluteFill style={{ background: "#400", opacity: kf(t, [h.nunca, h.nunca + 1], [0, 0.3]) }} />
        <Scare t={t} t0={h.guadalajara + 0.4} t1={D("h") + 0.2} text={"NUNCA SE\nHABÍA IDO"} color="#ff3a3a" size={120} top={320} />
      </>
    ),
  },
};

export const h8: HorrorDef = {
  id: "h8",
  audio,
  scenes,
  hook: "El canal de mi pueblo transmitió algo que NO debía.",
  hookScene: "c",
  hookAt: 3,
  hookSfx: "static",
  question: "¿Tú le abrirías? SÍ o NO 👇",
  noCaptions: ["c", "d", "e"],
};
