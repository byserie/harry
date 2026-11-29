import React from "react";
import { PartSpec, SceneSpec } from "../engine/types";
import { AudioData } from "../engine/Part";
import { kf } from "../lib/pose";
import { Banner, Flash, wordClock } from "../scenes/util";
import { Msg, Paper, Phone } from "./world";
import { Bodega, Colonia, CuartoFotos, Garage, MapaCocheras } from "./world3";
import { BigText, Chapter, Dark, kIn } from "./gu2";
import audioData from "../data/gu3.audio.json";

const audio = audioData as AudioData;
const wc = wordClock(audio);
const D = (id: string) => (audio.scenes.find((s) => s.id === id)?.dur ?? 300) / 30;
const w = (scene: string, word: string, nth = 0, frac = 0.5) => {
  try {
    return wc(scene, word, nth);
  } catch {
    console.warn(`[gu3] palabra "${word}" no encontrada en ${scene}`);
    return D(scene) * frac;
  }
};
const Head: React.FC<{ title: string }> = ({ title }) => <div style={{ padding: 20, fontWeight: 700, fontSize: 30, color: "#1b1b2f" }}>{title}</div>;

const g = { vecina: w("gancho", "vecina"), dice: w("gancho", "dice"), temporada: w("gancho", "temporada") };
const a1 = { semanas: w("s1a", "semanas"), sobre: w("s1a", "sobre"), vecina: w("s1a", "vecina"), guarda: w("s1a", "guarda"), ni: w("s1a", "ni") };
const b1 = { raro: w("s1b", "raro"), sonrie: w("s1b", "sonrie"), cierra: w("s1b", "cierra"), escribes: w("s1b", "escribes"), vigilala: w("s1b", "vigilala") };
const a2 = { jueves: w("s2a", "jueves"), luz: w("s2a", "luz"), cruzas: w("s2a", "cruzas"), asomas: w("s2a", "asomas") };
const b2 = { cajuela: w("s2b", "cajuela"), fotografiando: w("s2b", "fotografiando"), libreta: w("s2b", "libreta"), voltea: w("s2b", "voltea"), flash: w("s2b", "flash"), cara: w("s2b", "cara") };
const c2 = { corres: w("s2c", "entras"), tiemblan: w("s2c", "tiemblan"), mensaje: w("s2c", "mensaje"), pijama: w("s2c", "pijama") };
const a3 = { sobre: w("s3a", "sobre"), celular: w("s3a", "celular"), flaco: w("s3a", "flaco"), prendido: w("s3a", "prendido") };
const b3 = { mensaje: w("s3b", "mensaje"), muerto: w("s3b", "muerto"), confies: w("s3b", "confies"), contestas: w("s3b", "contestas"), puntitos: w("s3b", "puntitos"), nada: w("s3b", "nada") };
const a4 = { tocan: w("s4a", "tocan"), guero: w("s4a", "guero"), camisa: w("s4a", "camisa"), ojeras: w("s4a", "ojeras"), voltea: w("s4a", "voltea") };
const b4 = { cayendo: w("s4b", "cayendo"), desarmando: w("s4b", "desarmando"), ultima: w("s4b", "ultima"), enfrente: w("s4b", "enfrente") };
const c4 = { voltean: w("s4c", "voltean"), apagadas: w("s4c", "apagadas"), menos: w("s4c", "menos"), cochera: w("s4c", "cochera") };
const a5 = { cortina: w("s5a", "cortina"), versa: w("s5a", "versa"), silla: w("s5a", "silla"), flaco: w("s5a", "flaco"), vivo: w("s5a", "vivo") };
const b5 = { sombra: w("s5b", "sombra"), placa: w("s5b", "placa"), agente: w("s5b", "agente"), trabaja: w("s5b", "trabaja"), ensena: w("s5b", "ensena"), letra: w("s5b", "letra") };
const c5 = { libreta: w("s5c", "libreta"), entregas: w("s5c", "entregas"), paso: w("s5c", "paso"), corriendo: w("s5c", "corriendo") };
const d5 = { quieto: w("s5d", "quieto"), perdon: w("s5d", "perdon"), firmas: w("s5d", "firmas"), mensaje: w("s5d", "mensaje"), sabemos: w("s5d", "sabemos"), hubieras: w("s5d", "hubieras") };

const x1 = { sabado: w("s1x", "sabado"), suegra: w("s1x", "suegra"), doscientos: w("s1x", "doscientos"), penso: w("s1x", "penso"), cuando: w("s1x", "cuando") };
const y1 = { reglas: w("s1y", "reglas"), abres: w("s1y", "abres"), mueves: w("s1y", "mueves"), preguntas: w("s1y", "preguntas"), credencial: w("s1y", "credencial"), sonriendo: w("s1y", "sonriendo") };
const d2 = { porton: w("s2d", "porton"), escondes: w("s2d", "escondes"), pasos: w("s2d", "pasos"), detienen: w("s2d", "detienen"), chapa: w("s2d", "chapa"), va: w("s2d", "va", 1, 0.9) };
const c3 = { mensaje: w("s3c", "mensaje"), ubicacion: w("s3c", "ubicacion"), abandonada: w("s3c", "abandonada"), taxi: w("s3c", "taxi"), abierta: w("s3c", "abierta") };
const e3 = { nadie: w("s3d", "nadie"), fotos: w("s3d", "fotos"), tuyas: w("s3d", "tuyas"), siguiendote: w("s3d", "siguiendote"), guero: w("s3d", "guero"), equis: w("s3d", "equis") };
const m4 = { mapa: w("s4m", "mapa"), apagando: w("s4m", "apagando"), ensenada: w("s4m", "ensenada"), mexicali: w("s4m", "mexicali"), tijuana: w("s4m", "tijuana"), cayo: w("s4m", "cayo") };
const i5 = { sientan: w("s5i", "sientan"), mesa: w("s5i", "mesa"), familias: w("s5i", "familias"), victima: w("s5i", "victima"), parpadea: w("s5i", "parpadea"), cobran: w("s5i", "victimas") };

const LIBRETA = ["Calle Olivo 214 ✗", "Av. Jacarandas 87 ✗", "Privada Sauce 12 ✗", "Calle Olivo 219 ✗  ← ENFRENTE"];

const scenes: Record<string, SceneSpec> = {
  gancho: {
    bg: ({ t }) => <Colonia t={t} night note />,
    chars: [
      { who: "prota", x: 900, y: 1480, facing: -1, acts: [{ t: 0, expr: "joy" }, { t: g.dice, expr: "surprise" }] },
      { who: "vecina", x: 160, y: 1480, acts: [{ t: g.vecina, expr: "joy" }, { t: g.vecina, look: 1 }] },
    ],
    sfx: [{ t: g.dice, s: "boom", v: 0.7 }, { t: g.temporada, s: "whoosh", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <BigText t={t} t0={g.dice} t1={g.temporada - 0.1} text={"NO ES QUIEN\nDICE SER"} size={130} color="#ff5a5a" />
        <BigText t={t} t0={g.temporada} t1={D("gancho") + 0.2} text={"EL CARRO EN LA COCHERA\nTEMPORADA 3"} size={110} color="#ff5a5a" />
        <Dark a={0.35} />
      </>
    ),
  },
  s1x: {
    bg: ({ t }) => <Colonia t={t} note />,
    chars: [
      { who: "prota", x: 900, y: 1480, facing: -1, acts: [{ t: 0, expr: "joy" }, { t: x1.suegra - 0.2, say: "Es un carro de mi suegra… 200 dólares a la semana." }, { t: x1.doscientos, pose: "hold", dur: 1.6 }] },
      { who: "vecina", x: 300, y: 1480, acts: [{ t: x1.penso, expr: "joy" }, { t: x1.cuando - 0.2, say: "¿Cuándo lo traen?" }] },
    ],
    sfx: [{ t: x1.doscientos, s: "coins", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Chapter t={t} n="1" title="La vecina" t0={0} />
        <Banner t={t} text="El mismo trato que te hizo el güero 🔁" t0={x1.sabado + 1.6} t1={x1.suegra - 0.3} color="#ffe6a0" />
      </>
    ),
  },
  s1y: {
    bg: ({ t }) => <Colonia t={t} note />,
    chars: [
      { who: "prota", x: 900, y: 1480, facing: -1, acts: [{ t: y1.reglas, pose: "point", dur: 1 }, { t: y1.credencial, expr: "surprise" }] },
      { who: "vecina", x: 300, y: 1480, acts: [{ t: y1.preguntas + 0.8, pose: "hold", dur: 2 }, { t: y1.credencial - 0.3, say: "¿Me mandas foto de tu credencial?" }, { t: y1.sonriendo, expr: "joy" }] },
    ],
    sfx: [{ t: y1.credencial, s: "boom", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Paper org="" k={kIn(t, y1.reglas - 0.2, y1.preguntas + 1)} title="LAS 3 REGLAS" lines={["1. No lo abres", "2. No lo mueves", "3. No preguntas"]} highlight={t > y1.preguntas ? 2 : t > y1.mueves ? 1 : 0} />
        <BigText t={t} t0={y1.credencial} t1={D("s1y") + 0.2} text="🪪 ¿TU CREDENCIAL?" size={120} />
      </>
    ),
  },
  s1a: {
    bg: ({ t }) => <Colonia t={t} />,
    chars: [
      { who: "prota", x: 1100, y: 1480, facing: -1, acts: [{ t: 0, expr: "joy" }, { t: a1.sobre, pose: "hold", dur: 2 }, { t: a1.vecina, walk: 420, dur: 1.4 }, { t: a1.ni, expr: "focus" }] },
      { who: "vecina", x: 100, y: 1480, acts: [{ t: a1.vecina + 1.2, pose: "hold", dur: 1.6 }, { t: 0, expr: "joy" }] },
    ],
    sfx: [{ t: a1.sobre, s: "coins", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Banner t={t} text="3 semanas · $200 cada viernes 💵" t0={a1.sobre - 0.2} t1={a1.guarda} color="#bfffb0" />
        <Banner t={t} text="Ni una sola pregunta 🤐" t0={a1.ni - 0.2} t1={D("s1a")} color="#ffd0d0" />
      </>
    ),
  },
  s1b: {
    bg: ({ t }) => (t < b1.escribes - 0.3 ? <Colonia t={t} /> : <Garage t={t} car tarp={1} />),
    chars: [
      { who: "vecina", x: 100, y: 1480, acts: [{ t: b1.sonrie, expr: "joy" }, { t: b1.sonrie, pose: "hold", dur: 1.2 }, { t: b1.cierra, show: false }] },
      { who: "prota", x: 420, y: 1480, facing: -1, acts: [{ t: b1.raro, expr: "focus" }, { t: b1.escribes - 0.3, move: { x: 700 }, dur: 0.01 }, { t: b1.escribes - 0.3, face: 1 }, { t: b1.escribes, pose: "hold", dur: 3 }, { t: b1.vigilala, expr: "surprise" }] },
    ],
    sfx: [{ t: b1.cierra, s: "knock", v: 0.5 }, { t: b1.vigilala, s: "boom", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Flash t={t} at={b1.escribes - 0.3} dur={0.3} color="#000" />
        <Phone k={kIn(t, b1.escribes, D("s1b") + 0.3)} side="right">
          <Head title="💬 Nuevo jefe" />
          <Msg me text="La vecina no pregunta nada 🤔" k={kf(t, [b1.escribes, b1.escribes + 0.3], [0, 1])} />
          <Msg text="Vigílala." k={kf(t, [b1.vigilala - 0.2, b1.vigilala], [0, 1])} />
        </Phone>
      </>
    ),
  },
  s2a: {
    bg: ({ t }) => <Colonia t={t} night />,
    chars: [{ who: "prota", x: 1300, y: 1480, facing: -1, acts: [{ t: a2.luz, expr: "surprise" }, { t: a2.cruzas, walk: 300, dur: 2.2 }, { t: a2.asomas, pose: "cower", dur: 2 }] }],
    sfx: [{ t: a2.luz, s: "pop", v: 0.4 }],
    overlay: ({ t }) => (
      <>
        <Chapter t={t} n="2" title="La rendija" t0={0} />
        <Banner t={t} text="Jueves · 2:00 AM" t0={2.4} t1={4.4} color="#c8d0ff" />
        <Dark a={0.4} />
      </>
    ),
  },
  s2b: {
    bg: ({ t }) => <Garage t={t} car tarp={0} trunk={1} glow={1} door={0.25} tarpFloor />,
    chars: [
      { who: "vecina", x: 900, y: 1480, facing: -1, acts: [{ t: b2.fotografiando, pose: "hold", dur: 5 }, { t: 0, expr: "focus" }, { t: b2.voltea, face: 1 }, { t: b2.voltea, pose: "hold", dur: 3 }, { t: b2.voltea, expr: "joy" }] },
    ],
    sfx: [{ t: b2.fotografiando, s: "pop", v: 0.4 }, { t: b2.libreta, s: "pop", v: 0.4 }, { t: b2.flash, s: "boom", v: 0.8 }],
    shake: [[b2.flash, 0.5, 0.4]],
    overlay: ({ t }) => (
      <>
        <Flash t={t} at={b2.fotografiando + 0.3} dur={0.15} />
        <Flash t={t} at={b2.libreta} dur={0.15} />
        <Flash t={t} at={b2.flash} dur={0.6} />
        <BigText t={t} t0={b2.libreta} t1={b2.voltea} text="📓 TU LIBRETA" size={120} />
        <BigText t={t} t0={b2.flash + 0.2} t1={D("s2b") + 0.2} text="📸 TU CARA" color="#ff5a5a" />
        <Dark a={0.3} />
      </>
    ),
  },
  s2d: {
    bg: ({ t }) => <Colonia t={t} night />,
    chars: [
      { who: "prota", x: 600, y: 1480, acts: [{ t: d2.escondes, pose: "cower", dur: 8 }, { t: 0, expr: "surprise" }] },
      { who: "vecina", x: -300, y: 1480, show: false, acts: [{ t: d2.porton, show: true }, { t: d2.pasos, walk: 1150, dur: 2 }, { t: d2.chapa, pose: "hold", dur: 1.6 }, { t: 0, expr: "focus" }, { t: d2.va, face: -1 }, { t: d2.va, walk: -400, dur: 1.6 }] },
    ],
    sfx: [{ t: d2.porton, s: "crash", v: 0.6 }, { t: d2.chapa, s: "knock", v: 0.5 }, { t: d2.chapa + 0.8, s: "knock", v: 0.5 }],
    shake: [[d2.porton, 0.5, 0.3]],
    overlay: ({ t }) => (
      <>
        <BigText t={t} t0={d2.escondes} t1={d2.pasos} text="🤫" size={220} />
        <Dark a={0.5} />
      </>
    ),
  },
  s2c: {
    bg: ({ t }) => <Garage t={t} car tarp={1} />,
    chars: [{ who: "prota", x: 1500, y: 1480, facing: -1, acts: [{ t: c2.corres, walk: 600, dur: 1, run: true }, { t: 0, expr: "surprise" }, { t: c2.mensaje, pose: "hold", dur: 4 }, { t: c2.pijama, expr: "sadness" }] }],
    sfx: [{ t: c2.mensaje, s: "chime", v: 0.5 }, { t: c2.pijama, s: "boom", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Phone k={kIn(t, c2.mensaje - 0.2, D("s2c") + 0.3)} side="left">
          <Head title="💬 Número desconocido" />
          <Msg text="Lindo pijama 🙂" k={kf(t, [c2.pijama - 0.3, c2.pijama], [0, 1])} />
        </Phone>
        <Dark a={0.35} />
      </>
    ),
  },
  s3a: {
    bg: ({ t }) => <Garage t={t} night={false} car tarp={1} door={0.3} />,
    chars: [{ who: "prota", x: 700, y: 1480, acts: [{ t: a3.sobre, expr: "surprise" }, { t: a3.celular, pose: "hold", dur: 6 }, { t: a3.flaco, expr: "surprise" }] }],
    sfx: [{ t: a3.celular, s: "pop", v: 0.5 }, { t: a3.flaco, s: "boom", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Chapter t={t} n="3" title="El celular del flaco" t0={0} />
        <BigText t={t} t0={a3.flaco} t1={a3.prendido} text="📱 DEL FLACO" size={120} />
        <Banner t={t} text="Sigue prendido 🔋" t0={a3.prendido - 0.2} t1={D("s3a")} color="#bfffb0" />
      </>
    ),
  },
  s3b: {
    bg: ({ t }) => <Garage t={t} night={false} car tarp={1} door={0.3} />,
    chars: [{ who: "prota", x: 900, y: 1480, acts: [{ t: 0, pose: "hold" }, { t: b3.muerto, expr: "surprise" }, { t: b3.confies, expr: "sadness" }, { t: b3.nada, expr: "focus" }] }],
    sfx: [{ t: b3.muerto, s: "chime", v: 0.5 }, { t: b3.confies, s: "boom", v: 0.5 }],
    overlay: ({ t }) => (
      <Phone k={kIn(t, 0, D("s3b") + 0.3)} side="left">
        <Head title="💬 Flaco" />
        <Msg text="No estoy muerto." k={kf(t, [b3.muerto - 0.4, b3.muerto], [0, 1])} />
        <Msg text="No confíes en ella." k={kf(t, [b3.confies - 0.3, b3.confies], [0, 1])} />
        <Msg me text="¿Dónde estás?" k={kf(t, [b3.contestas, b3.contestas + 0.3], [0, 1])} />
        <Msg text={["•", "• •", "• • •"][Math.floor(t * 3) % 3]} k={t > b3.puntitos && t < b3.nada ? 1 : 0} />
      </Phone>
    ),
  },
  s3c: {
    bg: ({ t }) => <Colonia t={t} night />,
    chars: [{ who: "prota", x: 1200, y: 1480, facing: -1, acts: [{ t: c3.mensaje, pose: "hold", dur: 3 }, { t: c3.taxi, walk: 200, dur: 3 }, { t: c3.abierta, expr: "surprise" }] }],
    sfx: [{ t: c3.mensaje, s: "chime", v: 0.5 }],
    overlay: ({ t }) => (
      <>
        <Phone k={kIn(t, c3.mensaje - 0.2, c3.taxi)} side="left">
          <Head title="💬 Flaco" />
          <Msg text="📍 Ubicación compartida" k={kf(t, [c3.ubicacion - 0.3, c3.ubicacion], [0, 1])} />
          <Msg text="Col. Libertad · casa abandonada" k={kf(t, [c3.abandonada - 0.3, c3.abandonada], [0, 1])} />
        </Phone>
        <Banner t={t} text="3:00 AM · Colonia Libertad" t0={c3.taxi} t1={D("s3c")} color="#c8d0ff" />
        <Dark a={0.45} />
      </>
    ),
  },
  s3d: {
    bg: ({ t }) => <CuartoFotos t={t} photos={kf(t, [e3.fotos - 0.3, e3.fotos + 0.3], [0, 1])} cross={kf(t, [e3.equis - 0.2, e3.equis + 0.4], [0, 1])} />,
    chars: [{ who: "prota", x: 1300, y: 1480, facing: -1, acts: [{ t: 0.2, walk: 1050, dur: 1.4 }, { t: e3.fotos, expr: "surprise" }, { t: e3.siguiendote, expr: "sadness" }, { t: e3.equis, pose: "surprised", dur: 2 }] }],
    sfx: [{ t: e3.tuyas, s: "boom", v: 0.6 }, { t: e3.equis, s: "boom", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <BigText t={t} t0={e3.tuyas} t1={e3.siguiendote} text="📸 FOTOS TUYAS" size={120} color="#ff5a5a" />
        <Dark a={0.35} />
      </>
    ),
  },
  s4a: {
    bg: ({ t }) => <Garage t={t} car tarp={1} door={kf(t, [a4.guero - 0.6, a4.guero], [0, 1])} />,
    chars: [
      { who: "prota", x: 300, y: 1480, acts: [{ t: a4.tocan, expr: "surprise" }, { t: a4.tocan, face: 1 }] },
      { who: "guero", x: 1700, y: 1480, facing: -1, acts: [{ t: a4.guero - 0.4, walk: 1050, dur: 1 }, { t: 0, expr: "sadness" }, { t: a4.voltea, look: 1 }, { t: a4.voltea + 0.8, look: null }, { t: a4.voltea + 1.6, look: 1 }] },
    ],
    sfx: [{ t: a4.tocan, s: "knock", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Chapter t={t} n="4" title="La familia se cae" t0={0} />
        <Banner t={t} text="Ojeras · Barba · Miedo 😰" t0={a4.ojeras - 0.2} t1={D("s4a")} color="#ffd0d0" />
        <Dark a={0.35} />
      </>
    ),
  },
  s4b: {
    bg: ({ t }) => <Garage t={t} car tarp={1} door={1} />,
    chars: [
      { who: "prota", x: 300, y: 1480, acts: [{ t: b4.enfrente, expr: "surprise" }] },
      { who: "guero", x: 1050, y: 1480, facing: -1, acts: [{ t: 0, expr: "sadness" }, { t: b4.cayendo - 0.3, say: "Arriba de mí están cayendo todos." }, { t: b4.desarmando - 0.2, say: "Alguien está desarmando la familia desde adentro." }] },
    ],
    sfx: [{ t: b4.enfrente, s: "boom", v: 0.6 }],
    overlay: ({ t }) => (
      <>
        <Paper org="" k={kIn(t, b4.ultima - 0.3, D("s4b") + 0.3)} title="LIBRETA" lines={LIBRETA} highlight={3} />
        <Dark a={0.3} />
      </>
    ),
  },
  s4m: {
    bg: ({ t }) => <Garage t={t} car tarp={1} door={1} />,
    chars: [
      { who: "prota", x: 300, y: 1480, acts: [{ t: m4.apagando, expr: "surprise" }] },
      { who: "guero", x: 1050, y: 1480, facing: -1, acts: [{ t: m4.mapa, pose: "hold", dur: 6 }, { t: 0, expr: "sadness" }] },
    ],
    sfx: [{ t: m4.ensenada, s: "pop", v: 0.5 }, { t: m4.mexicali, s: "pop", v: 0.5 }, { t: m4.tijuana, s: "pop", v: 0.6 }, { t: m4.cayo, s: "boom", v: 0.6 }],
    overlay: ({ t }) => (
      <MapaCocheras
        t={t}
        k={kIn(t, m4.mapa - 0.2, D("s4m") + 0.3)}
        dots={Math.round(kf(t, [m4.apagando, m4.ensenada, m4.mexicali, m4.tijuana, m4.cayo + 1], [900, 860, 700, 420, 180]))}
        zoom={1}
        hl={t > m4.tijuana ? "Tijuana" : t > m4.mexicali ? "Mexicali" : t > m4.ensenada ? "Ensenada" : undefined}
        label="🔴 COCHERAS QUE CAEN"
      />
    ),
  },
  s4c: {
    bg: ({ t }) => <Colonia t={t} night />,
    chars: [
      { who: "prota", x: 800, y: 1480, facing: -1, acts: [{ t: c4.cochera, expr: "surprise" }] },
      { who: "guero", x: 1080, y: 1480, facing: -1, acts: [{ t: 0, expr: "sadness" }, { t: c4.cochera, pose: "point", dur: 2 }] },
    ],
    sfx: [{ t: c4.cochera, s: "boom", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <BigText t={t} t0={c4.cochera} t1={D("s4c") + 0.2} text={"💡\nLA COCHERA"} size={130} />
        <Dark a={0.45} />
      </>
    ),
  },
  s5a: {
    bg: ({ t }) => <Bodega t={t} />,
    chars: [
      { who: "flaco", x: 380, y: 1480, show: false, acts: [{ t: a5.flaco - 0.2, show: true }, { t: 0, expr: "sadness" }] },
      { who: "prota", x: 1600, y: 1480, facing: -1, acts: [{ t: a5.cortina, walk: 1000, dur: 1.8 }, { t: a5.vivo, expr: "surprise" }, { t: a5.vivo, pose: "surprised", dur: 2 }] },
      { who: "guero", x: 1800, y: 1480, facing: -1, acts: [{ t: a5.cortina + 0.4, walk: 1280, dur: 1.8 }, { t: 0, expr: "sadness" }] },
    ],
    sfx: [{ t: a5.cortina, s: "crash", v: 0.3 }, { t: a5.vivo, s: "boom", v: 0.8 }],
    shake: [[a5.vivo, 0.5, 0.4]],
    overlay: ({ t }) => (
      <>
        <Chapter t={t} n="5" title="Agente federal" t0={0} />
        <BigText t={t} t0={a5.vivo} t1={D("s5a") + 0.2} text="¡VIVO!" color="#7dff9a" />
        <Dark a={0.4} />
      </>
    ),
  },
  s5b: {
    bg: ({ t }) => <Bodega t={t} />,
    chars: [
      { who: "flaco", x: 380, y: 1480, acts: [{ t: 0, expr: "sadness" }] },
      { who: "vecina", x: -300, y: 1480, acts: [{ t: b5.sombra - 0.3, walk: 100, dur: 1.2 }, { t: b5.placa, pose: "hold", dur: 3 }, { t: 0, expr: "focus" }, { t: b5.ensena, pose: "point", dur: 2 }] },
      { who: "prota", x: 1000, y: 1480, facing: -1, acts: [{ t: b5.agente, expr: "surprise" }, { t: b5.letra, expr: "sadness" }] },
      { who: "guero", x: 1280, y: 1480, facing: -1, acts: [{ t: b5.agente, expr: "surprise" }] },
    ],
    sfx: [{ t: b5.agente, s: "boom", v: 0.8 }],
    overlay: ({ t }) => (
      <>
        <BigText t={t} t0={b5.agente} t1={b5.trabaja + 0.6} text={"🛡️ AGENTE\nFEDERAL"} size={140} color="#9ad8ff" />
        <Paper org="" k={kIn(t, b5.ensena - 0.2, D("s5b") + 0.3)} title="LIBRETA" lines={LIBRETA.map((l) => l.replace("  ← ENFRENTE", ""))} stamp="TU LETRA" />
        <Dark a={0.35} />
      </>
    ),
  },
  s5i: {
    bg: ({ t }) => <Bodega t={t} />,
    chars: [
      { who: "prota", x: 540, y: 1480, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "sadness" }, { t: i5.victima - 0.3, say: "Yo también fui una víctima…" }] },
      { who: "vecina", x: 200, y: 1480, acts: [{ t: i5.mesa, pose: "point", dur: 1.4 }, { t: i5.familias - 0.3, say: "¿Sabes cuántas familias perdieron todo?" }, { t: 0, expr: "anger" }, { t: i5.cobran - 0.2, say: "Las víctimas no cobran los viernes." }] },
      { who: "flaco", x: 950, y: 1480, facing: -1, acts: [{ t: 0, expr: "sadness" }] },
    ],
    sfx: [{ t: i5.mesa, s: "knock", v: 0.6 }, { t: i5.cobran, s: "boom", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <Banner t={t} text="Libreta 📓 · Celulares 📱 · Tu credencial 🪪" t0={i5.mesa - 0.2} t1={i5.familias} color="#ffe6a0" />
        <Dark a={0.4} />
      </>
    ),
  },
  s5c: {
    bg: ({ t }) => <Bodega t={t} />,
    chars: [
      { who: "flaco", x: 380, y: 1480, acts: [{ t: 0, expr: "sadness" }] },
      { who: "vecina", x: 100, y: 1480, acts: [{ t: c5.libreta - 0.2, say: "Esta libreta te manda 20 años a la cárcel…" }, { t: c5.entregas - 0.2, say: "…o nos entregas al de arriba de todo." }, { t: 0, expr: "focus" }] },
      { who: "prota", x: 1000, y: 1480, facing: -1, acts: [{ t: 0, expr: "sadness" }, { t: c5.corriendo, face: 1 }] },
      { who: "guero", x: 1280, y: 1480, facing: -1, acts: [{ t: c5.paso, move: { x: 1350 }, dur: 0.5 }, { t: c5.corriendo, face: 1 }, { t: c5.corriendo, walk: 2000, dur: 1, run: true }, { t: 0, expr: "surprise" }] },
    ],
    sfx: [{ t: c5.corriendo, s: "whoosh", v: 0.7 }],
    overlay: ({ t }) => (
      <>
        <BigText t={t} t0={c5.libreta + 0.4} t1={c5.entregas} text="20 AÑOS ⛓️" size={130} color="#ff5a5a" />
        <Dark a={0.35} />
      </>
    ),
  },
  s5d: {
    bg: ({ t }) => (t < d5.mensaje - 0.3 ? <Bodega t={t} /> : <Garage t={t} car tarp={1} />),
    chars: [
      { who: "flaco", x: 380, y: 1480, acts: [{ t: d5.perdon - 0.2, say: "Perdón, carnal… eras tú o yo." }, { t: 0, expr: "sadness" }, { t: d5.mensaje - 0.3, show: false }] },
      { who: "vecina", x: 100, y: 1480, acts: [{ t: 0, expr: "focus" }, { t: d5.mensaje - 0.3, show: false }] },
      { who: "prota", x: 900, y: 1480, facing: -1, acts: [{ t: 0, expr: "sadness" }, { t: d5.firmas, pose: "hold", dur: 1.5 }, { t: d5.mensaje - 0.3, move: { x: 700 }, dur: 0.01 }, { t: d5.mensaje - 0.3, face: 1 }, { t: d5.mensaje, pose: "hold", dur: 4 }, { t: d5.sabemos, expr: "surprise" }] },
    ],
    sfx: [{ t: d5.firmas, s: "pop", v: 0.5 }, { t: d5.mensaje, s: "chime", v: 0.5 }, { t: d5.sabemos, s: "boom", v: 0.9 }],
    shake: [[d5.sabemos, 0.6, 0.5]],
    overlay: ({ t }) => (
      <>
        <Paper org="FISCALÍA FEDERAL" k={kIn(t, d5.firmas - 0.3, d5.mensaje - 0.4)} title="DECLARACIÓN" lines={["Entrego al de arriba de todo.", "", "Firma: ____✍️____"]} highlight={2} />
        <Flash t={t} at={d5.mensaje - 0.3} dur={0.4} color="#000" />
        <Phone k={kIn(t, d5.mensaje - 0.1, d5.hubieras)} side="left">
          <Head title="💬 Número desconocido" />
          <Msg text="Ya sabemos que hablaste." k={kf(t, [d5.sabemos - 0.4, d5.sabemos], [0, 1])} />
        </Phone>
        <BigText t={t} t0={d5.sabemos + 0.3} t1={d5.hubieras} text={"YA SABEMOS\nQUE HABLASTE"} size={120} color="#ff5a5a" />
        <Banner t={t} text="¿Tú qué hubieras hecho? 👇" t0={d5.hubieras} t1={D("s5d")} color="#ffe14d" />
        <Dark a={0.35} />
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

export const gu3: PartSpec = { part: 0, title: "El carro en la cochera · Temporada 3", badge: "TEMPORADA 3", ctaTitle: "¿Quieres temporada 4? Comenta 👇", cta: "¡Suscríbete! ➜", dyn: true, scenes };
export const gu3Audio = audio;
