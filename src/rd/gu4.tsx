import React from "react";
import { AbsoluteFill } from "remotion";
import { PartSpec, SceneSpec } from "../engine/types";
import { AudioData } from "../engine/Part";
import { kf } from "../lib/pose";
import { Banner, Flash, wordClock } from "../scenes/util";
import { Msg, Paper, Phone } from "./world";
import { LivingRoom } from "./world2";
import { Bodega, CasaSegura, Colonia, PlayaNoche } from "./world3";
import { BigText, Chapter, Dark, kIn } from "./gu2";
import audioData from "../data/gu4.audio.json";

const audio = audioData as AudioData;
const wc = wordClock(audio);
const D = (id: string) => (audio.scenes.find((s) => s.id === id)?.dur ?? 300) / 30;
const w = (scene: string, word: string, nth = 0, frac = 0.5) => {
  try {
    return wc(scene, word, nth);
  } catch {
    console.warn(`[gu4] palabra "${word}" no encontrada en ${scene}`);
    return D(scene) * frac;
  }
};
const Head: React.FC<{ title: string }> = ({ title }) => <div style={{ padding: 20, fontWeight: 700, fontSize: 30, color: "#1b1b2f" }}>{title}</div>;
const Night: React.FC<{ a?: number }> = ({ a = 0.35 }) => <AbsoluteFill style={{ background: `rgba(5,8,30,${a})`, pointerEvents: "none" }} />;

const g = { problema: w("gancho", "problema"), sabe: w("gancho", "sabe", 1), temporada: w("gancho", "temporada") };
const a1 = { camioneta: w("p1a", "camioneta"), rosarito: w("p1a", "rosarito"), quitan: w("p1a", "quitan"), nadie: w("p1a", "nadie"), declarar: w("p1a", "declarar") };
const b1 = { guardia: w("p1b", "guardia"), xolos: w("p1b", "xolos"), apunta: w("p1b", "apunta"), orden: w("p1b", "orden"), asiente: w("p1b", "asiente") };
const c1 = { duermes: w("p1c", "duermes"), pasos: w("p1c", "pasos"), dos: w("p1c", "dos"), minuto: w("p1c", "minuto"), van: w("p1c", "van") };
const d1 = { vibra: w("p1d", "vibra"), celular: w("p1d", "celular"), mensaje: w("p1d", "mensaje"), asomas: w("p1d", "asomas"), roja: w("p1d", "roja"), apaga: w("p1d", "apaga") };
const a2 = { ensenas: w("p2a", "ensenas"), palida: w("p2a", "palida"), existe: w("p2a", "existe"), almohada: w("p2a", "almohada"), mira: w("p2a", "mira"), piso: w("p2a", "piso") };
const b2 = { sale: w("p2b", "sale"), radio: w("p2b", "radio"), regresa: w("p2b", "regresa", 1), llamas: w("p2b", "llamas", 1), estatica: w("p2b", "estatica") };
const c2 = { luz: w("p2c", "luz"), toca: w("p2c", "toca"), guero: w("p2c", "guero"), sangre: w("p2c", "sangre"), vengo: w("p2c", "vengo"), ayuda: w("p2c", "ayuda") };
const d2 = { recibi: w("p2d", "recibi"), ensena: w("p2d", "ensena"), confies: w("p2d", "confies"), lista: w("p2d", "lista") };
const a3 = { escapan: w("p3a", "escapan"), roja: w("p3a", "roja"), siguiendo: w("p3a", "siguiendo"), bodega: w("p3a", "bodega"), libreta: w("p3a", "libreta") };
const b3 = { comun: w("p3b", "comun"), direcciones: w("p3b", "direcciones"), rentadas: w("p3b", "rentadas") };
const c3 = { renta: w("p3c", "renta"), nota: w("p3c", "nota"), treinta: w("p3c", "treinta"), helado: w("p3c", "helado"), tambien: w("p3c", "tambien") };
const d3 = { vecina: w("p3d", "vecina"), carro: w("p3d", "carro"), luces: w("p3d", "luces"), baja: w("p3d", "baja") };
const a4 = { ramiro: w("p4a", "ramiro"), baston: w("p4a", "baston"), veinte: w("p4a", "veinte"), escoge: w("p4a", "escoge"), desesperada: w("p4a", "desesperada") };
const b4 = { sube: w("p4b", "sube"), nota: w("p4b", "nota"), doscientos: w("p4b", "doscientos"), nunca: w("p4b", "nunca"), cobraba: w("p4b", "cobraba") };
const c4 = { tijuana: w("p4c", "tijuana"), abierta: w("p4c", "abierta"), libreta: w("p4c", "libreta"), miles: w("p4c", "miles") };
const d4 = { hojas: w("p4d", "hojas"), gorra: w("p4d", "gorra"), guardia: w("p4d", "guardia"), puso: w("p4d", "puso"), silla: w("p4d", "silla"), esperando: w("p4d", "esperando") };
const a5 = { cafes: w("p5a", "cafes"), sienta: w("p5a", "sienta"), robo: w("p5a", "robo"), decision: w("p5a", "decision"), mismo: w("p5a", "mismo") };
const b5 = { elegiste: w("p5b", "elegiste"), saca: w("p5b", "saca"), voz: w("p5b", "voz"), oye: w("p5b", "oye"), caigo: w("p5b", "caigo"), conmigo: w("p5b", "conmigo") };
const c5 = { sirenas: w("p5c", "sirenas"), vecina: w("p5c", "vecina"), golpeada: w("p5c", "golpeada"), levanta: w("p5c", "levanta"), llamada: w("p5c", "llamada"), conectado: w("p5c", "conectado") };
const d5 = { confeso: w("p5d", "confeso"), vale: w("p5d", "vale"), esposado: w("p5d", "esposado"), sonrie: w("p5d", "sonrie"), renta: w("p5d", "renta") };
const e5 = { meses: w("p5e", "meses"), ciudad: w("p5e", "ciudad"), pegado: w("p5e", "pegado"), nota: w("p5e", "nota"), treinta: w("p5e", "treinta"), cochera: w("p5e", "cochera"), quieres: w("p5e", "quieres") };

const scenes: Record<string, SceneSpec> = {
  gancho: {
    bg: ({ t }) => <CasaSegura t={t} red={1} />,
    chars: [{ who: "prota", x: 500, y: 1480, acts: [{ t: 0, expr: "sadness" }, { t: g.sabe, expr: "surprise" }, { t: g.sabe, pose: "cower", dur: 2 }] }],
    sfx: [{ t: g.sabe, s: "boom", v: 0.8 }, { t: g.temporada, s: "whoosh", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <BigText t={t} t0={g.problema} t1={g.sabe} text={"¿QUIÉN ES\nEL DE ARRIBA?"} size={130} />
        <BigText t={t} t0={g.temporada} t1={D("gancho") + 0.2} text={"EL CARRO EN LA COCHERA\nTEMPORADA 4"} size={110} color="#ff5a5a" />
        <Dark a={0.35} />
      </>
    ),
  },
  p1a: {
    bg: ({ t }) => <CasaSegura t={t} night={false} />,
    chars: [
      { who: "vecina", x: 900, y: 1480, facing: -1, acts: [{ t: a1.quitan, pose: "hold", dur: 1.5 }, { t: a1.nadie - 0.2, say: "Aquí nadie te encuentra. Mañana empiezas a declarar." }, { t: 0, expr: "focus" }] },
      { who: "prota", x: -300, y: 1480, acts: [{ t: a1.camioneta, walk: 400, dur: 2 }, { t: 0, expr: "sadness" }] },
    ],
    sfx: [{ t: a1.quitan, s: "pop", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Chapter t={t} n="1" title="La casa segura" t0={0} />
        <Banner t={t} text="Casa segura · Rosarito 🌊" t0={a1.rosarito - 0.2} t1={a1.quitan} color="#bfe8ff" />
      </>
    ),
  },
  p1b: {
    bg: ({ t }) => <CasaSegura t={t} night={false} />,
    chars: [
      { who: "prota", x: 400, y: 1480, acts: [{ t: b1.apunta, expr: "focus" }] },
      { who: "guardia", x: -150, y: 1480, acts: [{ t: 0, expr: "neutral" }, { t: b1.apunta, pose: "hold", dur: 2 }, { t: b1.asiente, rot: 6, dur: 0.2 }, { t: b1.asiente + 0.25, rot: 0, dur: 0.2 }] },
      { who: "vecina", x: 900, y: 1480, facing: -1, acts: [{ t: b1.orden - 0.2, say: "Nadie entra. Nadie sale." }, { t: b1.orden, pose: "point", dur: 1.4 }] },
    ],
    sfx: [{ t: b1.asiente, s: "pop", v: 0.3 }],
    overlay: ({ t }) => <Banner t={t} text="El guardia 🧢 (gorra de los Xolos)" t0={b1.xolos - 0.3} t1={b1.orden} color="#ffd0d0" />,
  },
  p1c: {
    bg: ({ t }) => <CasaSegura t={t} />,
    chars: [{ who: "prota", x: 1250, y: 1480, facing: -1, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "sadness" }, { t: c1.dos, expr: "surprise" }, { t: c1.dos, look: -1 }, { t: c1.van, look: null }] }],
    sfx: [{ t: c1.pasos, s: "knock", v: 0.3 }, { t: c1.pasos + 0.6, s: "knock", v: 0.3 }, { t: c1.dos, s: "knock", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Banner t={t} text="2:00 AM" t0={c1.dos - 0.3} t1={c1.van} color="#c8d0ff" />
        <BigText t={t} t0={c1.minuto} t1={c1.van} text="👣" size={200} />
        <Dark a={0.45} />
      </>
    ),
  },
  p1d: {
    bg: ({ t }) => <CasaSegura t={t} red={kf(t, [d1.roja - 0.4, d1.roja], [0, 1]) * (t < d1.apaga + 0.3 ? 1 : 0)} />,
    chars: [{ who: "prota", x: 1250, y: 1480, facing: -1, acts: [{ t: 0, pose: "sit" }, { t: d1.vibra, expr: "surprise" }, { t: d1.celular, pose: "hold", dur: 4 }, { t: d1.asomas - 0.4, walk: 820, dur: 1 }, { t: d1.roja, expr: "surprise" }] }],
    sfx: [{ t: d1.vibra, s: "chime", v: 0.5 }, { t: d1.roja, s: "boom", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Phone k={kIn(t, d1.celular - 0.2, d1.asomas - 0.4)} side="left">
          <Head title="💬 Número desconocido" />
          <Msg text="¿Te gusta el mar? Desde tu ventana se ve muy bonito. 🌊" k={kf(t, [d1.mensaje, d1.mensaje + 0.3], [0, 1])} />
        </Phone>
        <Banner t={t} text="3:00 AM" t0={0.1} t1={1.8} color="#c8d0ff" />
        <BigText t={t} t0={d1.roja + 0.2} t1={D("p1d") + 0.2} text="🔴" size={200} />
        <Dark a={0.4} />
      </>
    ),
  },
  p2a: {
    bg: ({ t }) => <CasaSegura t={t} night={false} />,
    chars: [
      { who: "guardia", x: -200, y: 1480, acts: [{ t: a2.mira, expr: "sadness" }, { t: a2.piso, look: 1 }] },
      { who: "prota", x: 400, y: 1480, acts: [{ t: a2.ensenas, pose: "hold", dur: 2 }, { t: a2.almohada, expr: "focus" }] },
      { who: "vecina", x: 800, y: 1480, facing: -1, acts: [{ t: a2.palida, expr: "surprise" }, { t: a2.existe - 0.2, say: "Este número no existe. Nadie entra sin que yo lo sepa." }, { t: a2.mira, look: -1 }] },
    ],
    sfx: [{ t: a2.mira, s: "boom", v: 0.4 }],
    overlay: ({ t }) => <BigText t={t} t0={a2.mira} t1={D("p2a") + 0.2} text="👀" size={200} />,
  },
  p2b: {
    bg: ({ t }) => (t < b2.regresa - 0.3 ? <CasaSegura t={t} night={false} /> : <CasaSegura t={t} />),
    chars: [
      { who: "vecina", x: 800, y: 1480, facing: -1, acts: [{ t: b2.radio, pose: "hold", dur: 1.6 }, { t: b2.radio + 0.2, say: "Si no regreso en una hora, llamas a este número." }, { t: b2.regresa - 0.8, face: 1 }, { t: b2.regresa - 0.8, walk: 1700, dur: 1 }] },
      { who: "prota", x: 400, y: 1480, acts: [{ t: b2.llamas, pose: "hold", dur: 3 }, { t: b2.estatica, expr: "sadness" }] },
    ],
    sfx: [{ t: b2.regresa, s: "boom", v: 0.5 }, { t: b2.estatica, s: "hiss", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Flash t={t} at={b2.regresa - 0.3} dur={0.4} color="#000" />
        <Banner t={t} text="1 hora después… 📻" t0={b2.regresa} t1={b2.llamas} color="#ffd0d0" />
        <BigText t={t} t0={b2.estatica} t1={D("p2b") + 0.2} text="📻 …ksshhh…" size={110} color="#cccccc" />
      </>
    ),
  },
  p2c: {
    bg: ({ t }) => <CasaSegura t={t} dark={kf(t, [c2.luz, c2.luz + 0.2], [0, 1])} knock={t > c2.toca && t < c2.toca + 1.2 ? 1 : 0} />,
    chars: [
      { who: "prota", x: 1250, y: 1480, facing: -1, acts: [{ t: c2.luz, expr: "surprise" }, { t: c2.toca, pose: "cower", dur: 1.5 }] },
      { who: "guero", x: 770, y: 1480, show: false, acts: [{ t: c2.guero - 0.3, show: true }, { t: 0, expr: "sadness" }, { t: c2.vengo - 0.2, say: "No vengo a hacerte nada. Vengo a pedirte ayuda." }] },
    ],
    sfx: [{ t: c2.luz, s: "zap", v: 0.5 }, { t: c2.toca, s: "knock", v: 0.8 }, { t: c2.guero, s: "boom", v: 0.7 }],
    shake: [[c2.guero, 0.4, 0.3]],
    overlay: ({ t }) => (
      <>
        <Chapter t={t} n="2" title="El prófugo" t0={0} />
        <BigText t={t} t0={c2.toca} t1={c2.guero} text="TOC TOC TOC" size={130} />
      </>
    ),
  },
  p2d: {
    bg: ({ t }) => <CasaSegura t={t} dark={1} />,
    chars: [
      { who: "prota", x: 1150, y: 1480, facing: -1, acts: [{ t: d2.confies, expr: "surprise" }] },
      { who: "guero", x: 700, y: 1480, acts: [{ t: d2.ensena, pose: "hold", dur: 2.5 }, { t: 0, expr: "sadness" }, { t: d2.confies - 0.2, say: "No confíes en el guardia. Él también está en la lista." }] },
    ],
    sfx: [{ t: d2.confies, s: "boom", v: 0.6 }],
    overlay: ({ t }) => (
      <Phone k={kIn(t, d2.ensena - 0.2, d2.confies)} side="left">
        <Head title="💬 Número desconocido" />
        <Msg text="¿Te gusta el mar? Desde tu ventana se ve muy bonito. 🌊" />
      </Phone>
    ),
  },
  p3a: {
    bg: ({ t }) => (t < a3.bodega - 0.3 ? <PlayaNoche t={t} red={kf(t, [a3.roja - 0.3, a3.roja], [0, 1])} /> : <Bodega t={t} />),
    chars: [
      { who: "guero", x: 1600, y: 1480, facing: -1, acts: [{ t: a3.escapan, walk: 200, dur: 4, run: true }, { t: a3.bodega - 0.3, move: { x: 300 }, dur: 0.01 }, { t: a3.bodega - 0.3, face: 1 }, { t: 0, expr: "sadness" }] },
      { who: "prota", x: 1800, y: 1480, facing: -1, acts: [{ t: a3.escapan + 0.2, walk: 450, dur: 4, run: true }, { t: a3.roja, expr: "surprise" }, { t: a3.bodega - 0.3, move: { x: 700 }, dur: 0.01 }, { t: a3.libreta, pose: "hold", dur: 2 }] },
    ],
    sfx: [{ t: a3.roja, s: "boom", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Chapter t={t} n="3" title="Las notas" t0={0} />
        <Flash t={t} at={a3.bodega - 0.3} dur={0.3} color="#000" />
        <Banner t={t} text="Libreta 📓 · Celulares 📱 · Fotos 📸" t0={a3.libreta - 0.2} t1={D("p3a")} color="#ffe6a0" />
        <Dark a={0.4} />
      </>
    ),
  },
  p3b: {
    bg: ({ t }) => <Bodega t={t} />,
    chars: [
      { who: "guero", x: 300, y: 1480, acts: [{ t: b3.comun - 0.6, say: "Tiene que haber algo en común." }, { t: 0, expr: "focus" }] },
      { who: "prota", x: 700, y: 1480, facing: -1, acts: [{ t: b3.direcciones, pose: "hold", dur: 4 }, { t: b3.rentadas, expr: "surprise" }] },
    ],
    sfx: [{ t: b3.rentadas, s: "boom", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Paper org="" k={kIn(t, b3.direcciones - 0.2, b3.rentadas + 0.4)} title="LIBRETA" lines={["Tu casa — RENTADA", "Casa del flaco — RENTADA", "Casa de la vecina — RENTADA", "Casa del güero — RENTADA"]} highlight={Math.min(3, Math.floor((t - b3.direcciones) / 1.2))} />
        <BigText t={t} t0={b3.rentadas + 0.3} t1={D("p3b") + 0.2} text="🏠 TODAS RENTADAS" size={120} />
        <Dark a={0.35} />
      </>
    ),
  },
  p3c: {
    bg: ({ t }) => <Bodega t={t} />,
    chars: [
      { who: "guero", x: 300, y: 1480, acts: [{ t: c3.helado, expr: "surprise" }, { t: c3.tambien - 0.4, say: "A mí también me dejó una nota." }] },
      { who: "prota", x: 700, y: 1480, facing: -1, acts: [{ t: c3.renta, expr: "focus" }, { t: c3.treinta, expr: "surprise" }] },
    ],
    sfx: [{ t: c3.nota, s: "pop", v: 0.5 }, { t: c3.helado, s: "boom", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Paper org="" k={kIn(t, c3.nota - 0.3, c3.helado)} title="📌 AVISO DEL CASERO" lines={["Debe 2 meses de renta: $13,000", "", "Tiene hasta el día 30."]} highlight={2} />
        <Dark a={0.35} />
      </>
    ),
  },
  p3d: {
    bg: ({ t }) => <Bodega t={t} headlights={kf(t, [d3.carro - 0.2, d3.carro + 0.2, d3.luces, d3.luces + 0.3], [0, 1, 1, 0])} />,
    chars: [
      { who: "guero", x: 300, y: 1480, acts: [{ t: d3.carro, face: 1 }, { t: d3.carro, expr: "surprise" }] },
      { who: "prota", x: 700, y: 1480, facing: -1, acts: [{ t: d3.carro, face: 1 }, { t: d3.carro, expr: "surprise" }, { t: d3.baja, pose: "cower", dur: 2 }] },
    ],
    sfx: [{ t: d3.carro, s: "whoosh", v: 0.6 }, { t: d3.baja, s: "boom", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Banner t={t} text="Ella también tenía la nota 📌" t0={0.3} t1={d3.carro - 0.3} color="#ffd0d0" />
        <BigText t={t} t0={d3.baja} t1={D("p3d") + 0.2} text="🚗 …nadie se baja" size={110} color="#ff5a5a" />
        <Dark a={0.4} />
      </>
    ),
  },
  p4a: {
    bg: ({ t }) => <Colonia t={t} />,
    chars: [
      { who: "ramiro", x: 300, y: 1480, acts: [{ t: a4.ramiro, expr: "joy" }, { t: a4.ramiro, pose: "wave", dur: 1.5 }, { t: a4.escoge, pose: "point", dur: 1.5 }] },
      { who: "prota", x: 900, y: 1480, facing: -1, acts: [{ t: 0, expr: "neutral" }, { t: a4.desesperada, expr: "sadness" }] },
    ],
    sfx: [{ t: a4.veinte, s: "coins", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Chapter t={t} n="4" title="El casero" t0={0} />
        <Banner t={t} text="Don Ramiro · 70 años · 20 casas con cochera 🏠" t0={a4.baston} t1={a4.escoge} color="#ffe6a0" />
      </>
    ),
  },
  p4b: {
    bg: ({ t }) => <Colonia t={t} note />,
    chars: [
      { who: "ramiro", x: 300, y: 1480, acts: [{ t: b4.nota, pose: "hold", dur: 1.6 }, { t: 0, expr: "joy" }] },
      { who: "prota", x: 900, y: 1480, facing: -1, acts: [{ t: b4.nunca, expr: "focus" }, { t: b4.cobraba, expr: "surprise" }, { t: b4.cobraba, pose: "surprised", dur: 2 }] },
    ],
    sfx: [{ t: b4.doscientos, s: "coins", v: 0.5 }, { t: b4.cobraba, s: "boom", v: 0.8 }],
    shake: [[b4.cobraba, 0.5, 0.4]],
    overlay: ({ t }) => (
      <>
        <AbsoluteFill style={{ alignItems: "center", paddingTop: 120, pointerEvents: "none" }}>
          {["1. Sube la renta 📈", "2. Deja la nota 📌", "3. Llega el de los $200 🚗"].map((r, i) => (
            <div key={i} style={{ fontFamily: "Fredoka, sans-serif", fontWeight: 700, fontSize: 52, color: "#1b1b2f", background: "#ffe14d", border: "5px solid #1b1b2f", borderRadius: 18, padding: "4px 26px", margin: 8, opacity: kf(t, [[b4.sube, b4.nota, b4.doscientos][i], [b4.sube, b4.nota, b4.doscientos][i] + 0.3, b4.nunca, b4.nunca + 0.3], [0, 1, 1, 0]) }}>
              {r}
            </div>
          ))}
        </AbsoluteFill>
        <BigText t={t} t0={b4.cobraba} t1={D("p4b") + 0.2} text={"EL DE ARRIBA:\nEL CASERO"} size={130} color="#ff5a5a" />
      </>
    ),
  },
  p4c: {
    bg: ({ t }) => <LivingRoom t={t} doorOpen={1} />,
    chars: [
      { who: "prota", x: 1300, y: 1480, facing: -1, acts: [{ t: c4.abierta, walk: 700, dur: 2 }, { t: c4.libreta, pose: "hold", dur: 4 }, { t: c4.miles, expr: "surprise" }] },
      { who: "guero", x: 1500, y: 1480, facing: -1, acts: [{ t: c4.abierta + 0.3, walk: 1050, dur: 2 }, { t: 0, expr: "sadness" }] },
    ],
    sfx: [{ t: c4.miles, s: "boom", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Banner t={t} text="Tijuana · madrugada 🌙" t0={c4.tijuana - 0.2} t1={c4.abierta + 1} color="#c8d0ff" />
        <Paper org="" k={kIn(t, c4.libreta, D("p4c") + 0.3)} title="LIBRETA DE DON RAMIRO" lines={["Tijuana — 412 direcciones", "Mexicali — 288 direcciones", "Ensenada — 196 direcciones", "Hermosillo — 340 direcciones…"]} highlight={t > c4.miles ? 3 : undefined} />
        <Night />
      </>
    ),
  },
  p4d: {
    bg: ({ t }) => <LivingRoom t={t} doorOpen={1} />,
    chars: [
      { who: "prota", x: 700, y: 1480, facing: -1, acts: [{ t: d4.hojas, pose: "hold", dur: 3 }, { t: d4.guardia, expr: "surprise" }, { t: d4.esperando, expr: "sadness" }] },
      { who: "guero", x: 1050, y: 1480, facing: -1, acts: [{ t: d4.silla, expr: "surprise" }] },
    ],
    sfx: [{ t: d4.gorra, s: "boom", v: 0.5 }, { t: d4.esperando, s: "boom", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Paper org="" k={kIn(t, d4.hojas - 0.2, d4.silla - 0.2)} title="LIBRETA DE DON RAMIRO" lines={["…", "Calle Coral 31 — RENTA", "Calle Coral 33 — 🧢 (Xolos)", "…"]} highlight={t > d4.gorra ? 2 : undefined} />
        <Paper org="" k={kIn(t, d4.silla, D("p4d") + 0.3)} title="🪑" lines={["", "Siéntate.", "Te estaba esperando."]} highlight={2} />
        <Night />
      </>
    ),
  },
  p5a: {
    bg: ({ t }) => <LivingRoom t={t} doorOpen={1} />,
    chars: [
      { who: "ramiro", x: -300, y: 1480, acts: [{ t: a5.cafes - 0.4, walk: 200, dur: 1.6 }, { t: a5.cafes + 1.2, pose: "hold", dur: 1.6 }, { t: 0, expr: "joy" }, { t: a5.robo - 0.2, say: "Yo no robo. Solo pongo a la gente frente a una decisión." }] },
      { who: "prota", x: 650, y: 1480, facing: -1, acts: [{ t: a5.sienta, pose: "sit" }, { t: 0, expr: "sadness" }] },
      { who: "guero", x: 1250, y: 1480, facing: -1, acts: [{ t: 0, expr: "focus" }] },
    ],
    sfx: [{ t: a5.cafes, s: "pop", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Chapter t={t} n="5" title="La última dirección" t0={0} />
        <BigText t={t} t0={a5.mismo} t1={D("p5a") + 0.2} text="☕" size={180} />
        <Night a={0.25} />
      </>
    ),
  },
  p5b: {
    bg: ({ t }) => <LivingRoom t={t} doorOpen={1} />,
    chars: [
      { who: "ramiro", x: 200, y: 1480, acts: [{ t: b5.elegiste - 0.2, say: "Tú también elegiste." }, { t: b5.saca, pose: "hold", dur: 4 }, { t: b5.caigo - 0.2, say: "Si yo caigo… tú caes conmigo." }, { t: 0, expr: "joy" }] },
      { who: "prota", x: 650, y: 1480, facing: -1, acts: [{ t: 0, pose: "sit" }, { t: b5.voz, expr: "surprise" }, { t: b5.conmigo, expr: "sadness" }] },
      { who: "guero", x: 1250, y: 1480, facing: -1, acts: [{ t: 0, expr: "focus" }] },
    ],
    sfx: [{ t: b5.voz, s: "boom", v: 0.5 }, { t: b5.conmigo, s: "boom", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Phone k={kIn(t, b5.saca, b5.caigo)} side="center">
          <Head title="🎙️ Grabación · cochera" />
          <Msg text="▶ ━━━━━●───  0:07" k={1} />
          <Msg me text="🗣️ «Oye… ¿tu cochera está vacía?»" k={kf(t, [b5.oye - 0.3, b5.oye], [0, 1])} />
        </Phone>
        <Night a={0.25} />
      </>
    ),
  },
  p5c: {
    bg: ({ t }) => <LivingRoom t={t} doorOpen={1} />,
    chars: [
      { who: "ramiro", x: 200, y: 1480, acts: [{ t: c5.sirenas, expr: "surprise" }] },
      { who: "prota", x: 650, y: 1480, facing: -1, acts: [{ t: 0, pose: "sit" }, { t: c5.sirenas, expr: "surprise" }, { t: c5.conectado, expr: "joy" }] },
      { who: "vecina", x: 1700, y: 1480, facing: -1, acts: [{ t: c5.vecina - 0.3, walk: 950, dur: 1, run: true }, { t: 0, expr: "anger" }, { t: c5.golpeada + 0.6, pose: "point", dur: 3 }] },
      { who: "guero", x: 1250, y: 1480, facing: -1, acts: [{ t: c5.levanta, pose: "pointUp", dur: 3 }, { t: c5.llamada, expr: "joy" }, { t: c5.vecina - 0.3, move: { x: 1400 }, dur: 0.5 }] },
    ],
    sfx: [{ t: c5.sirenas, s: "whistle", v: 0.6 }, { t: c5.vecina, s: "crash", v: 0.6 }, { t: c5.conectado, s: "fanfare", v: 0.6 }],
    shake: [[c5.vecina, 0.5, 0.4]],
    overlay: ({ t }) => (
      <>
        <AbsoluteFill style={{ background: Math.floor(t * 4) % 2 ? "rgba(255,40,40,0.18)" : "rgba(40,80,255,0.18)", opacity: kf(t, [c5.sirenas, c5.sirenas + 0.3, c5.conectado, c5.conectado + 1], [0, 1, 1, 0]), pointerEvents: "none" }} />
        <Phone k={kIn(t, c5.levanta, c5.conectado)} side="right">
          <Head title="📞 En llamada · Agente" />
          <Msg text="🔴 00:14:32 — grabando" k={1} />
        </Phone>
        <BigText t={t} t0={c5.conectado} t1={D("p5c") + 0.2} text={"ESTA VEZ\nSÍ ESTABA CONECTADO 🎙️"} size={110} color="#7dff9a" />
      </>
    ),
  },
  p5d: {
    bg: ({ t }) => (t < d5.esposado - 0.3 ? <LivingRoom t={t} doorOpen={1} /> : <Colonia t={t} night />),
    chars: [
      { who: "ramiro", x: 300, y: 1480, acts: [{ t: d5.confeso, expr: "sadness" }, { t: d5.esposado - 0.3, move: { x: 500 }, dur: 0.01 }, { t: d5.sonrie, expr: "joy" }, { t: d5.renta - 0.3, say: "La renta vence el día 30, mijo." }] },
      { who: "vecina", x: 100, y: 1480, acts: [{ t: d5.esposado - 0.3, move: { x: 250 }, dur: 0.01 }, { t: 0, expr: "focus" }] },
      { who: "prota", x: 900, y: 1480, facing: -1, acts: [{ t: d5.vale, expr: "joy" }, { t: d5.sonrie, expr: "surprise" }] },
    ],
    sfx: [{ t: d5.esposado, s: "crash", v: 0.4 }, { t: d5.renta, s: "boom", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Flash t={t} at={d5.esposado - 0.3} dur={0.3} color="#000" />
        <AbsoluteFill style={{ background: Math.floor(t * 4) % 2 ? "rgba(255,40,40,0.14)" : "rgba(40,80,255,0.14)", opacity: t > d5.esposado - 0.3 ? 1 : 0, pointerEvents: "none" }} />
        <BigText t={t} t0={d5.confeso} t1={d5.esposado - 0.4} text="⛓️ CONFESÓ TODO" size={120} color="#7dff9a" />
      </>
    ),
  },
  p5e: {
    bg: ({ t }) => <Colonia t={t} note />,
    chars: [{ who: "prota", x: 1200, y: 1480, facing: -1, acts: [{ t: 0, expr: "joy" }, { t: e5.pegado - 0.4, walk: 300, dur: 1.6 }, { t: e5.nota, pose: "hold", dur: 3 }, { t: e5.treinta, expr: "surprise" }, { t: e5.cochera, expr: "sadness" }] }],
    sfx: [{ t: e5.nota, s: "pop", v: 0.5 }, { t: e5.cochera, s: "boom", v: 0.9 }],
    shake: [[e5.cochera, 0.6, 0.5]],
    overlay: ({ t }) => (
      <>
        <Banner t={t} text="3 meses después · otra ciudad" t0={0.1} t1={e5.pegado - 0.4} color="#fff" />
        <Paper org="" k={kIn(t, e5.nota - 0.2, e5.quieres)} title="📌 AVISO DEL CASERO" lines={["Tiene hasta el día 30.", "", "✍️ ¿tu cochera está vacía?"]} highlight={t > e5.cochera ? 2 : 0} />
        <Banner t={t} text="¿Quieres temporada 5? 👇" t0={e5.quieres} t1={D("p5e")} color="#ffe14d" />
      </>
    ),
  },
};

for (const sc of Object.values(scenes)) {
  const Bg = sc.bg;
  sc.bg = ({ t }) => (
    <div style={{ position: "absolute", inset: 0, filter: "saturate(1.15) contrast(1.06)", translate: `${Math.sin(t * 0.25) * 18}px ${Math.cos(t * 0.2) * 6}px`, scale: "1.04" }}>
      <Bg t={t} />
    </div>
  );
}

export const gu4: PartSpec = { part: 0, title: "El carro en la cochera · Temporada 4", badge: "TEMPORADA 4", ctaTitle: "¿Quieres temporada 5? Comenta 👇", cta: "¡Suscríbete! ➜", dyn: true, scenes };
export const gu4Audio = audio;
