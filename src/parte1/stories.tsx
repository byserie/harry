import { SceneSpec } from "../engine/types";
import { kf } from "../lib/pose";
import { HorrorDef, Scare } from "../terror/horror";
import { tools } from "../terror/stories2";
import { Tienda } from "../terror/sets2";
import { Carretera, Rancho } from "../terror/sets2";
import { Cuarto, Sala90, Boletin } from "../terror/sets";
import { CarroNoche, CasaPrivada, Depto } from "../terror/sets4";
import { Colonia } from "../rd/world3";
import { Camion, Gallina, Musica, NotifBZ, Parada } from "../brote/sets";
import { Atlanta } from "../twd/sets";
import { Arpon, Bate, Bolsa, Cubeta, Escopeta } from "../twd/weapons";
import { Anden, BodegaBarco, BodegaCajas, Calendario, CiudadAlerta, Cortina, Elevador, Estadio, Barco, Maletin, Mapa, Pozo, Pulsera, Vagon, VentanaTapada } from "./sets";
import { Cartel, clock, E, Inventario, Mensaje, P, Reloj } from "./kit";
import dOxxo from "../data/p1oxxo.audio.json";
import dRuta from "../data/p1ruta.audio.json";
import dRancho from "../data/p1rancho.audio.json";
import dPiso from "../data/p1piso.audio.json";
import dEstadio from "../data/p1estadio.audio.json";
import dBarco from "../data/p1barco.audio.json";
import dBomba from "../data/p1bomba.audio.json";
import dCasa from "../data/p1casa.audio.json";
import d2016 from "../data/p12016.audio.json";
import dMetro from "../data/p1metro.audio.json";

type Scenes = Record<string, SceneSpec>;
const CTA = "Lo que gane, pasa mañana · Sígueme 👆";
const PINK = "#ffb0c8";

// ================================================================ 1 · EL ÚLTIMO OXXO
const T1 = tools(dOxxo, "p1oxxo");
const s1: Scenes = (() => {
  const { w, D } = T1;
  const beto = (acts: SceneSpec["chars"][number]["acts"] = [], x = 540) => P("yobz", "Beto", x, acts);
  return {
    a: {
      bg: ({ t }) => (t < w("a", "bajo") - 0.2 ? <Tienda t={t} /> : <Cortina t={t} k={kf(t, [w("a", "bajo"), w("a", "bajo") + 1.6], [0, 1])} hands={kf(t, [w("a", "bajo"), w("a", "bajo") + 0.6], [0.3, 1])} />),
      chars: [beto([{ t: w("a", "radio"), expr: "surprise" }, { t: w("a", "radio"), look: -1 }, { t: w("a", "bajo"), pose: "armsUp", dur: 1.6 }, { t: w("a", "apago"), pose: "point", dur: 1 }])],
      sfx: [{ t: w("a", "radio"), s: "static", v: 0.5 }, { t: w("a", "bajo"), s: "creak", v: 0.7 }, { t: w("a", "bajo") + 1.5, s: "clank", v: 0.8 }],
      overlay: ({ t }) => (
        <>
          <Cartel t={t} t0={0.2} t1={w("a", "tres") - 0.2} text="🏪 BETO · TURNO NOCHE" />
          <Reloj t={t} t0={w("a", "tres") - 0.1} t1={w("a", "bajo")} text="03:00 AM" />
        </>
      ),
    },
    b: {
      bg: ({ t }) => <Tienda t={t} />,
      chars: [beto([{ t: w("b", "papitas"), pose: "point", dur: 1.2 }, { t: w("b", "meses"), expr: "joy" }, { t: w("b", "problema"), expr: "sadness" }, { t: w("b", "lista"), pose: "hold", dur: 2 }])],
      overlay: ({ t }) => (
        <>
          <Inventario t={t} t0={w("b", "papitas")} t1={w("b", "problema")} items={[["🥔", "papitas"], ["🥤", "340"], ["🍜", "100"], ["💧", "60"], ["🚽", "1 baño"]]} gap={0.55} />
          <Cartel t={t} t0={w("b", "problema")} t1={w("b", "lista") - 0.2} text="⛽ LUZ PARA 3 DÍAS" color={PINK} />
          <Cartel t={t} t0={w("b", "lista")} t1={D("b") + 0.2} text="🍜 1 SOPA AL DÍA" />
        </>
      ),
    },
    c: {
      bg: ({ t }) => <Tienda t={t} fridgeHit={0} />,
      chars: [{ who: "yobz", label: "Beto", x: 540, y: 1600, acts: [{ t: 0, expr: "focus" }, { t: w("c", "acosto"), rot: -80, dur: 0.6 }, { t: w("c", "acosto"), move: { y: 1650 }, dur: 0.6 }, { t: w("c", "aranaba"), expr: "surprise" }] }],
      sfx: [{ t: w("c", "gemidos"), s: "roar", v: 0.3 }, { t: w("c", "zumbido"), s: "hum", v: 0.5 }, { t: w("c", "aranaba"), s: "scratch", v: 0.7 }],
      overlay: ({ t }) => <Scare t={t} t0={w("c", "aranaba")} t1={D("c") + 0.2} text="😨 *ras ras*" color="#fff" size={96} top={300} />,
    },
    d: {
      bg: ({ t }) => <Tienda t={t} />,
      chars: [{ who: "yobz", label: "Beto", x: 540, y: 1650, acts: [{ t: 0, rot: -80 }, { t: 0, expr: "sleep" }, { t: w("d", "escucho"), expr: "surprise" }, { t: w("d", "escucho") + 0.2, rot: 0, dur: 0.5 }, { t: w("d", "escucho") + 0.2, move: { y: 1580 }, dur: 0.5 }, { t: w("d", "bodega"), look: 1 }, { t: w("d", "bodega"), pose: "cower", dur: 3 }] }],
      sfx: [{ t: w("d", "escucho") - 0.3, s: "knock", v: 0.8 }, { t: w("d", "bodega"), s: "knock", v: 0.9 }],
      shake: [[w("d", "bodega"), 0.5, 0.4]],
      overlay: ({ t }) => (
        <>
          <Reloj t={t} t0={0.1} t1={w("d", "calle")} text="02:00 AM" />
          <Scare t={t} t0={w("d", "bodega")} t1={D("d") + 0.2} text="🚪 LA BODEGA" size={100} top={300} />
        </>
      ),
    },
    e: {
      bg: ({ t }) => <BodegaCajas t={t} door={kf(t, [0.2, 1.2], [0, 1])} />,
      chars: [
        E("yobz", "Beto", 300, 0.2, -300, [{ t: w("e", "senora"), expr: "surprise" }]),
        { who: "tere", label: "Doña Chayo", x: 760, y: 1580, facing: -1, show: false, acts: [{ t: w("e", "senora") - 0.2, show: true }, { t: 0, pose: "cower" }, { t: 0, expr: "sadness" }] },
      ],
      sfx: [{ t: 0.2, s: "creak", v: 0.6 }, { t: w("e", "mordida"), s: "heartbeat", v: 0.7 }],
      overlay: ({ t }) => (
        <>
          <Cartel t={t} t0={w("e", "chayo") - 0.2} t1={w("e", "mordida") - 0.2} text="👵 DOÑA CHAYO" />
          <Scare t={t} t0={w("e", "mordida")} t1={D("e") + 0.2} text="🦷 MORDIDA" color={PINK} size={110} top={300} />
        </>
      ),
    },
    f: {
      bg: ({ t }) => <BodegaCajas t={t} />,
      chars: [P("yobz", "Beto", 300, [{ t: w("f", "beto"), pose: "think", dur: 3 }, { t: 0, expr: "focus" }]), P("tere", "Doña Chayo", 760, [{ t: 0, pose: "cower" }, { t: w("f", "esperar") - 1, talk: 2 }, { t: 0, expr: "sadness" }], -1)],
    },
  };
})();
export const p1oxxo: HorrorDef = { id: "p1oxxo", audio: T1.audio, scenes: s1, hook: "El OXXO parecía seguro…\nhasta que tocaron DESDE ADENTRO.", hookScene: "a", hookAt: T1.w("a", "quedo"), hookSfx: "knock", question: "¿Qué hace Beto? 👇", vote: ["LA DEJA QUEDARSE", "LA SACA DEL OXXO"], cta: CTA, part: "CAPÍTULO 1", dyn: true };

// ================================================================ 2 · LA RUTA 8
const T2 = tools(dRuta, "p1ruta");
const SIT = 1330;
const s2: Scenes = (() => {
  const { w, D } = T2;
  const yo = (acts: SceneSpec["chars"][number]["acts"] = [], facing: 1 | -1 = 1): SceneSpec["chars"][number] => ({ who: "yobz", label: "Tú", x: 760, y: SIT, facing, acts: [{ t: 0, pose: "sit" }, ...acts] });
  return {
    a: {
      bg: ({ t }) => (t < w("a", "subiste") ? <Parada t={t} bus={kf(t, [0, 1.6], [0, 1])} /> : <Camion t={t} speed={0.5} />),
      chars: [{ who: "yobz", label: "Tú", x: 540, y: 1520, acts: [{ t: 0.2, pose: "hold", dur: 1 }, { t: 0, expr: "joy" }, { t: w("a", "subiste"), move: { x: 760, y: SIT }, dur: 0.01 }, { t: w("a", "subiste"), pose: "sit" }, { t: w("a", "dormido"), expr: "sleep" }] }],
      sfx: [{ t: 0.3, s: "engine", v: 0.4 }],
      overlay: ({ t }) => (
        <>
          <Musica k={kf(t, [0.4, 0.7, D("a") - 0.3, D("a")], [0, 1, 1, 0])} />
          <Cartel t={t} t0={w("a", "audifonos") - 0.2} t1={w("a", "viste")} text="🎧 VOLUMEN 100%" />
          <Reloj t={t} t0={0.1} t1={w("a", "audifonos") - 0.3} text="7:40 AM" color="#ffe14d" />
        </>
      ),
    },
    b: {
      bg: ({ t }) => <Camion t={t} speed={0} o={{ runners: 0.4 }} />,
      chars: [
        yo([{ t: 0, expr: "sleep" }, { t: w("b", "quitaste"), expr: "surprise" }, { t: w("b", "quitaste"), pose: "hold", dur: 1 }]),
        { who: "pancho", label: "Don Pancho", x: 300, y: 1050, s: 0.7, acts: [{ t: w("b", "pancho"), pose: "point", dur: 1.5 }, { t: 0, expr: "focus" }] },
        { who: "tere", label: "Doña Tere", x: 140, y: 1520, acts: [{ t: 0, pose: "hold" }] },
      ],
      fx: ({ t }) => <Gallina x={150} y={1250} t={t} s={1.1} />,
      sfx: [{ t: w("b", "bloqueado"), s: "clank", v: 0.7 }, { t: w("b", "gallina"), s: "cluck", v: 0.6 }],
      overlay: ({ t }) => <Inventario t={t} t0={w("b", "ocho")} t1={D("b") + 0.2} items={[["👥", "8"], ["🐔", "1"], ["⛽", "½ tanque"], ["🍞", "bolillos"]]} gap={0.6} />,
    },
    c: {
      bg: ({ t }) => <Camion t={t} speed={1.6} o={{ runners: 1, crashAt: 700, patrolAt: 1300, walker: true, smoke: 0.8 }} />,
      chars: [yo([{ t: 0, expr: "surprise" }, { t: w("c", "alertas"), pose: "hold", dur: 2 }])],
      sfx: [{ t: 0.3, s: "engine", v: 0.6 }, { t: w("c", "caos"), s: "siren", v: 0.4 }, { t: w("c", "alertas"), s: "vibrate", v: 0.6 }],
      shake: [[0.3, 0.3, 0.6]],
      overlay: ({ t }) => (
        <>
          <NotifBZ t={t} at={w("c", "alertas")} until={w("c", "carro")} kind="gov" title="⚠️ ALERTA" text="No ayude a personas con mordidas." />
          <NotifBZ t={t} at={w("c", "alertas") + 0.8} until={w("c", "carro")} kind="gov" title="⚠️ ALERTA" text="Permanezca en su domicilio." slot={1} />
        </>
      ),
    },
    d: {
      bg: ({ t }) => <Camion t={t} speed={1} o={{ runners: 0.5 }} />,
      chars: [
        yo([{ t: w("d", "toser"), expr: "surprise" }], -1),
        { who: "chamarra", label: "El de la chamarra", x: 330, y: SIT, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "sadness" }, { t: w("d", "toser"), rot: 8, dur: 0.2 }, { t: w("d", "toser") + 0.3, rot: 0, dur: 0.2 }, { t: w("d", "tapa"), pose: "hold", dur: 4 }] },
        { who: "tere", label: "Doña Tere", x: 130, y: 1520, acts: [{ t: 0, pose: "hold" }, { t: w("d", "gallina"), look: 1 }] },
      ],
      fx: ({ t }) => <Gallina x={140} y={1250} t={t} s={1.1} look={1} />,
      sfx: [{ t: w("d", "toser"), s: "hit", v: 0.4 }, { t: w("d", "gallina"), s: "cluck", v: 0.7 }, { t: w("d", "suda"), s: "heartbeat", v: 0.5 }],
      overlay: ({ t }) => (
        <>
          <Scare t={t} t0={w("d", "toser")} t1={w("d", "venda") - 0.2} text="😷 *cof cof*" color="#fff" size={100} top={300} />
          <Cartel t={t} t0={w("d", "venda") - 0.1} t1={D("d") + 0.2} text="🩹 UNA VENDA" color={PINK} />
        </>
      ),
    },
    e: {
      bg: ({ t }) => <Camion t={t} speed={0.6} />,
      chars: [
        yo([{ t: 0, expr: "surprise" }, { t: w("e", "miran"), pose: "cower", dur: 3 }], -1),
        { who: "chamarra", label: "El de la chamarra", x: 330, y: SIT, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "sadness" }] },
        { who: "pancho", label: "Don Pancho", x: 300, y: 1050, s: 0.7, acts: [{ t: w("e", "miran"), look: 1 }, { t: 0, expr: "focus" }] },
        { who: "tere", label: "Doña Tere", x: 130, y: 1520, acts: [{ t: 0, pose: "hold" }, { t: w("e", "miran"), look: 1 }] },
      ],
      sfx: [{ t: w("e", "miran"), s: "heartbeat", v: 0.8 }],
      overlay: ({ t }) => <Scare t={t} t0={w("e", "miran")} t1={D("e") + 0.2} text="👀👀👀" size={150} top={300} />,
    },
  };
})();
export const p1ruta: HorrorDef = { id: "p1ruta", audio: T2.audio, scenes: s2, hook: "El camión parecía seguro…\nhasta que el de la chamarra empezó a TOSER.", hookScene: "d", hookAt: T2.w("d", "venda"), hookSfx: "vibrate", question: "¿Qué hacen? 👇", vote: ["LO BAJAN DEL CAMIÓN", "LO AMARRAN Y SIGUEN"], cta: CTA, part: "CAPÍTULO 1", dyn: true, clotilde: { x: 960, y: 1450 } };

// ================================================================ 3 · EL RANCHO
const T3 = tools(dRancho, "p1rancho");
const s3: Scenes = (() => {
  const { w, D } = T3;
  return {
    a: {
      bg: ({ t }) => (t < w("a", "rancho") - 0.2 ? <Carretera t={t} sign="DURANGO 120 km" /> : <Rancho t={t} night={false} />),
      chars: [{ who: "yobz", label: "Nico", x: -200, y: 1580, acts: [{ t: w("a", "rancho") - 0.2, walk: 380, dur: 1.4 }] }, { who: "tere", label: "Abuela Cata", x: 760, y: 1580, facing: -1, show: false, acts: [{ t: w("a", "rancho") - 0.2, show: true }, { t: w("a", "abuela"), pose: "wave", dur: 2 }, { t: 0, expr: "joy" }] }],
      sfx: [{ t: 0.2, s: "engine", v: 0.5 }, { t: w("a", "rancho"), s: "cluck", v: 0.5 }],
      overlay: ({ t }) => <Cartel t={t} t0={0.2} t1={w("a", "rancho") - 0.3} text="🚗 6 HORAS DE CAMINO" />,
    },
    b: {
      bg: ({ t }) => <Rancho t={t} night={false} />,
      chars: [P("yobz", "Nico", 360, [{ t: 0, expr: "joy" }]), { ...P("tere", "Abuela Cata", 720, [{ t: w("b", "escopeta"), pose: "hold", dur: 2 }, { t: w("b", "regla"), pose: "point", dur: 2 }, { t: w("b", "regla"), talk: 3 }], -1), holding: (t) => (t > w("b", "escopeta") - 0.2 ? <Escopeta /> : null) }],
      sfx: [{ t: w("b", "gallinas"), s: "cluck", v: 0.5 }],
      overlay: ({ t }) => (
        <>
          <Inventario t={t} t0={w("b", "gallinas")} t1={w("b", "regla") - 0.1} items={[["🐔", "12"], ["🌽", "3 costales"], ["💧", "pozo"], ["🔫", "6 cartuchos"]]} gap={0.6} />
          <Cartel t={t} t0={w("b", "regla")} t1={D("b") + 0.2} text={"⚠️ NUNCA TE ASOMES\nAL POZO DE NOCHE"} color={PINK} />
        </>
      ),
    },
    c: {
      bg: ({ t }) => <Rancho t={t} night={t > w("c", "noches") - 0.3} />,
      chars: [P("yobz", "Nico", 760, [{ t: w("c", "primo"), face: -1 }], 1), E("flaco", "Primo Toño", 380, w("c", "primo") - 0.4, -300, [{ t: 0, expr: "sadness" }, { t: w("c", "noches"), look: 1 }, { t: w("c", "noches"), expr: "focus" }])],
      sfx: [{ t: w("c", "desaparecer"), s: "cluck", v: 0.6 }],
      overlay: ({ t }) => <Scare t={t} t0={w("c", "desaparecer")} t1={w("c", "casi")} text={t > w("c", "desaparecer") + 1.8 ? "🐔 12 → 11 → 10 → 9" : t > w("c", "desaparecer") + 0.9 ? "🐔 12 → 11 → 10" : "🐔 12 → 11"} color="#fff" size={84} top={300} />,
    },
    d: {
      bg: ({ t }) => <Pozo t={t} bucket={kf(t, [w("d", "cubeta"), w("d", "cubeta") + 0.3], [0, 1])} />,
      chars: [{ who: "flaco", label: "Primo Toño", x: 540, y: 1180, s: 0.8, show: false, acts: [{ t: w("d", "vio") - 0.1, show: true }, { t: 0, pose: "hold" }, { t: w("d", "bajando"), move: { y: 1500 }, dur: 2.5 }, { t: w("d", "bajando") + 2, alpha: 0, dur: 0.5 }] }, { ...P("yobz", "Nico", 160, [{ t: w("d", "asomo"), expr: "surprise" }, { t: w("d", "agarro"), pose: "hold", dur: 3 }]), holding: (t) => (t > w("d", "agarro") ? <Escopeta /> : null) }],
      sfx: [{ t: w("d", "cubeta"), s: "creak", v: 0.7 }, { t: w("d", "vio"), s: "heartbeat", v: 0.8 }],
      overlay: ({ t }) => <Scare t={t} t0={w("d", "vio")} t1={w("d", "agarro") - 0.2} text="😨 TOÑO" size={110} top={300} />,
    },
    e: {
      bg: ({ t }) => <Pozo t={t} hand={kf(t, [w("e", "asomarse") - 0.3, w("e", "asomarse") + 0.8], [0, 1])} />,
      chars: [{ ...P("yobz", "Nico", 300, [{ t: 0, expr: "surprise" }, { t: w("e", "asomarse"), pose: "cower", dur: 3 }]), holding: () => <Escopeta /> }, P("tere", "Abuela Cata", 120, [{ t: w("e", "hombro"), walk: 200, dur: 0.6 }, { t: w("e", "hombro") + 0.6, pose: "point", dur: 1 }, { t: w("e", "sabes") - 0.6, talk: 2.5 }, { t: 0, expr: "focus" }])],
      sfx: [{ t: w("e", "asomarse"), s: "roar", v: 0.5 }],
    },
  };
})();
export const p1rancho: HorrorDef = { id: "p1rancho", audio: T3.audio, scenes: s3, hook: "El rancho parecía seguro…\nhasta que algo subió del POZO.", hookScene: "e", hookAt: T3.D("e") - 0.5, hookSfx: "creak", question: "¿Qué hace Nico? 👇", vote: ["BAJA AL POZO", "LE PREGUNTA A LA ABUELA"], cta: CTA, part: "CAPÍTULO 1", dyn: true };

// ================================================================ 4 · PISO 14
const T4 = tools(dPiso, "p1piso");
const s4: Scenes = (() => {
  const { w, D } = T4;
  return {
    a: {
      bg: ({ t }) => <Elevador t={t} dark={0} />,
      chars: [{ ...E("yobz", "Leo", 560, 0.2, 1400, [{ t: w("a", "bloqueo"), pose: "hold", dur: 2 }, { t: w("a", "bate"), pose: "armsUp", dur: 1.2 }, { t: 0, expr: "focus" }], -1), holding: (t) => (t > w("a", "bate") - 0.2 ? <Bate /> : null) }],
      sfx: [{ t: w("a", "bloqueo"), s: "crash", v: 0.5 }],
      overlay: ({ t }) => <Cartel t={t} t0={0.2} t1={w("a", "bloqueo")} text="🏢 PISO 14 · GUADALAJARA" />,
    },
    b: {
      bg: ({ t }) => <Depto t={t} />,
      chars: [P("yobz", "Leo", 340, [{ t: 0, expr: "joy" }]), E("vecina", "Karla", 760, w("b", "vecina") - 0.3, 1400, [{ t: 0, expr: "focus" }, { t: w("b", "regla"), pose: "point", dur: 2 }], -1)],
      overlay: ({ t }) => (
        <>
          <Inventario t={t} t0={w("b", "tinacos") - 0.4} t1={w("b", "vecina") - 0.1} items={[["💧", "2 tinacos"], ["🥫", "4 despensas"], ["🩺", "botiquín"]]} gap={0.6} />
          <Cartel t={t} t0={w("b", "karla") - 0.2} t1={w("b", "regla") - 0.2} text="🩺 KARLA · ENFERMERA" />
          <Cartel t={t} t0={w("b", "regla")} t1={D("b") + 0.2} text="🚫 NO ABRIRLE A NADIE" color={PINK} />
        </>
      ),
    },
    c: {
      bg: ({ t }) => <Elevador t={t} dark={0.6} floor={t < w("c", "motor") ? 0 : kf(t, [w("c", "motor"), D("c")], [1, 13.4])} />,
      chars: [P("yobz", "Leo", 900, [{ t: w("c", "motor"), expr: "surprise" }, { t: w("c", "motor"), look: -1 }], -1)],
      sfx: [{ t: w("c", "motor"), s: "engine", v: 0.5 }, { t: w("c", "subiendo"), s: "heartbeat", v: 0.6 }],
      overlay: ({ t }) => <Reloj t={t} t0={w("c", "tres") - 0.2} t1={w("c", "motor") + 0.8} text="03:00 AM" />,
    },
    d: {
      bg: ({ t }) => <Elevador t={t} dark={0.5} floor={14} open={kf(t, [w("d", "abrieron"), w("d", "abrieron") + 0.8], [0, 1])} hand={kf(t, [w("d", "mano") - 0.2, w("d", "mano") + 0.4], [0, 1])} />,
      chars: [
        { ...P("ramiro", "Don Arturo", 470, [{ t: 0, expr: "joy" }, { t: w("d", "traje") - 0.4, talk: 2 }], 1, 1500), show: false, acts: [{ t: w("d", "abrieron") + 0.4, show: true }, { t: 0, expr: "joy" }, { t: w("d", "traje") - 0.4, talk: 2 }], holding: () => <Bolsa /> },
        P("yobz", "Leo", 900, [{ t: w("d", "mano"), expr: "surprise" }], -1),
        P("vecina", "Karla", 120, [{ t: w("d", "mano"), expr: "surprise" }]),
      ],
      sfx: [{ t: w("d", "abrieron"), s: "chime", v: 0.6 }, { t: w("d", "mano"), s: "roar", v: 0.4 }],
      overlay: ({ t }) => <Scare t={t} t0={w("d", "mano")} t1={D("d") + 0.2} text="🖐️🧟" size={150} top={300} />,
    },
    e: {
      bg: ({ t }) => <Elevador t={t} dark={0.5} floor={14} open={1} hand={1} />,
      chars: [P("ramiro", "Don Arturo", 470, [{ t: 0, expr: "joy" }], 1, 1500), P("yobz", "Leo", 900, [{ t: w("e", "dudo"), pose: "think", dur: 3 }], -1), { ...P("vecina", "Karla", 160, [{ t: w("e", "bate"), pose: "point", dur: 4 }, { t: 0, expr: "anger" }]), holding: () => <Bate /> }],
    },
  };
})();
export const p1piso: HorrorDef = { id: "p1piso", audio: T4.audio, scenes: s4, hook: "El piso 14 parecía seguro…\nhasta que el ELEVADOR empezó a subir.", hookScene: "c", hookAt: T4.D("c") - 0.3, hookSfx: "engine", question: "¿Qué hacen? 👇", vote: ["LO DEJAN PASAR", "CIERRAN EL ELEVADOR"], cta: CTA, part: "CAPÍTULO 1", dyn: true };

// ================================================================ 5 · ZONA SEGURA
const T5 = tools(dEstadio, "p1estadio");
const s5: Scenes = (() => {
  const { w, D } = T5;
  return {
    a: {
      bg: ({ t }) => <Atlanta t={t} />,
      chars: [{ who: "yobz", label: "Iván", x: -100, y: 1580, acts: [{ t: w("a", "caminaron"), walk: 1300, dur: 7 }] }, { who: "flaco", label: "El Chino", x: -300, y: 1580, acts: [{ t: w("a", "caminaron") + 0.2, walk: 1100, dur: 7 }] }],
      sfx: [{ t: w("a", "alerta"), s: "vibrate", v: 0.7 }],
      overlay: ({ t }) => (
        <>
          <NotifBZ t={t} at={w("a", "alerta")} until={w("a", "caminaron")} kind="gov" title="🏟️ ZONA SEGURA" text="Estadio Azteca. Cupo limitado." />
          <Cartel t={t} t0={w("a", "caminaron")} t1={w("a", "carros") - 0.2} text="🚶 12 HORAS CAMINANDO" />
        </>
      ),
    },
    b: {
      bg: ({ t }) => <Estadio t={t} />,
      chars: [P("yobz", "Iván", 300, [{ t: 0, expr: "joy" }, { t: w("b", "raro"), expr: "focus" }]), P("flaco", "El Chino", 480, [{ t: 0, expr: "joy" }]), { ...P("guero", "Soldado Ruiz", 820, [{ t: w("b", "verde"), talk: 2.5 }, { t: 0, expr: "focus" }], -1) }],
      sfx: [{ t: w("b", "pulsera"), s: "clank", v: 0.5 }],
      overlay: ({ t }) => (
        <>
          <Inventario t={t} t0={w("b", "comida")} t1={w("b", "pulsera") - 0.1} items={[["🍲", "3 comidas"], ["🛏️", "catres"], ["🩺", "médicos"], ["🪖", "soldados"]]} gap={0.4} />
          <Pulsera k={kf(t, [w("b", "pulsera"), w("b", "pulsera") + 0.3, w("b", "ruiz"), w("b", "ruiz") + 0.3], [0, 1, 1, 0])} />
          <Cartel t={t} t0={w("b", "raro")} t1={D("b") + 0.2} text="🤫 NADIE HABLABA FUERTE" />
        </>
      ),
    },
    c: {
      bg: ({ t }) => <Estadio t={t} />,
      chars: [P("yobz", "Iván", 420, [{ t: w("c", "volvia"), expr: "surprise" }]), P("flaco", "El Chino", 240, [{ t: w("c", "volvia"), expr: "sadness" }]), { who: "ramiro", label: "Señor", x: 640, y: 1580, acts: [{ t: w("c", "revision") + 0.3, walk: 1400, dur: 2.2 }] }, P("guero", "Soldado Ruiz", 880, [{ t: w("c", "revision"), pose: "point", dur: 1.5 }], -1)],
      overlay: ({ t }) => (
        <>
          <Reloj t={t} t0={w("c", "doce") - 0.2} t1={w("c", "revision") + 0.8} text="⏰ CADA 12 H" color="#ffe14d" />
          <Scare t={t} t0={w("c", "volvia")} t1={w("c", "contar")} text="❓ NO VOLVIÓ" size={100} top={300} />
          <Cartel t={t} t0={w("c", "contar")} t1={D("c") + 0.2} text={t > w("c", "segundo") ? "DÍA 1: −3 · DÍA 2: −7" : "DÍA 1: −3"} color={PINK} />
        </>
      ),
    },
    d: {
      bg: ({ t }) => <Estadio t={t} still />,
      chars: [{ who: "yobz", label: "Iván", x: 460, y: 1640, acts: [{ t: 0, rot: -80 }, { t: 0, expr: "sleep" }, { t: w("d", "desperto"), rot: 0, dur: 0.5 }, { t: w("d", "desperto"), move: { y: 1580 }, dur: 0.5 }, { t: w("d", "roja"), expr: "surprise" }] }, P("flaco", "El Chino", 760, [{ t: 0, expr: "sadness" }, { t: w("d", "mostro"), pose: "hold", dur: 3 }], -1)],
      sfx: [{ t: w("d", "roja"), s: "heartbeat", v: 0.8 }],
      overlay: ({ t }) => (
        <>
          <Pulsera k={kf(t, [w("d", "mostro"), w("d", "mostro") + 0.3, w("d", "sintoma") + 1.2, w("d", "sintoma") + 1.5], [0, 1, 1, 0])} red={t > w("d", "roja") - 0.1 ? 1 : 0} />
          <Cartel t={t} t0={w("d", "temblaba")} t1={D("d") + 0.2} text="SIN MORDIDA 🤔" color={PINK} />
        </>
      ),
    },
    e: {
      bg: ({ t }) => <Estadio t={t} still />,
      chars: [P("yobz", "Iván", 400, [{ t: 0, pose: "think", dur: 3 }, { t: 0, expr: "focus" }]), P("flaco", "El Chino", 700, [{ t: 0, expr: "sadness" }], -1)],
      overlay: ({ t }) => <Reloj t={t} t0={0} t1={D("e") + 0.3} text={clock(3600 - t * 9)} />,
    },
  };
})();
export const p1estadio: HorrorDef = { id: "p1estadio", audio: T5.audio, scenes: s5, hook: "La zona segura parecía segura…\nhasta que vimos que nadie SALÍA.", hookScene: "e", hookAt: 1, hookSfx: "heartbeat", question: "¿Qué hacen Iván y el Chino? 👇", vote: ["ESCAPAN DEL ESTADIO", "SE ARRIESGAN A LA REVISIÓN"], cta: CTA, part: "CAPÍTULO 1", dyn: true };

// ================================================================ 6 · MAR ADENTRO
const T6 = tools(dBarco, "p1barco");
const s6: Scenes = (() => {
  const { w, D } = T6;
  return {
    a: {
      bg: ({ t }) => <Barco t={t} night={false} dock />,
      chars: [{ who: "yobz", label: "Santi", x: -200, y: 1500, acts: [{ t: 0.2, walk: 360, dur: 1.2, run: true }, { t: 0, expr: "surprise" }] }, P("ramiro", "Capitán Chuy", 760, [{ t: w("a", "dejo"), pose: "wave", dur: 1.5 }, { t: 0, expr: "focus" }], -1, 1500)],
      sfx: [{ t: 0.2, s: "siren", v: 0.3 }, { t: w("a", "llamas"), s: "fire", v: 0.4 }],
      overlay: ({ t }) => <Cartel t={t} t0={w("a", "muelle") - 0.2} t1={w("a", "capitan")} text="⚓ ENSENADA" />,
    },
    b: {
      bg: ({ t }) => <Barco t={t} night={false} net={kf(t, [w("b", "condicion") - 1.5, w("b", "condicion") - 0.5], [0, 1])} />,
      chars: [P("yobz", "Santi", 300, [{ t: 0, expr: "joy" }], 1, 1500), P("ramiro", "Capitán Chuy", 800, [{ t: w("b", "condicion"), pose: "point", dur: 2 }], -1, 1500)],
      overlay: ({ t }) => (
        <>
          <Inventario t={t} t0={w("b", "pescado")} t1={w("b", "condicion") - 0.1} items={[["🐟", "la red"], ["💧", "7 días"], ["⛽", "400 km"], ["🏝️", "la isla"]]} gap={0.6} />
          <Cartel t={t} t0={w("b", "condicion")} t1={D("b") + 0.2} text="🚫 NADIE BAJA A LA BODEGA" color={PINK} />
        </>
      ),
    },
    c: {
      bg: ({ t }) => <Barco t={t} />,
      chars: [
        P("tere", "Doña Lupe", 140, [{ t: w("c", "cocinaba"), pose: "hold", dur: 2 }], 1, 1500),
        P("yobz", "Santi", 420, [{ t: w("c", "bajaba"), look: 1 }, { t: w("c", "escuchaba"), expr: "surprise" }], 1, 1500),
        { who: "ramiro", label: "Capitán Chuy", x: 760, y: 1500, facing: 1, acts: [{ t: w("c", "bajaba"), walk: 1300, dur: 1.5 }, { t: w("c", "volvia") - 0.8, face: -1 }, { t: w("c", "volvia") - 0.8, walk: 760, dur: 1 }], holding: (t) => (t < w("c", "volvia") - 1 ? <Cubeta /> : null) },
      ],
      sfx: [{ t: w("c", "escuchaba"), s: "clank", v: 0.5 }, { t: w("c", "cadenas"), s: "clank", v: 0.7 }],
      overlay: ({ t }) => <Scare t={t} t0={w("c", "volvia")} t1={w("c", "veces")} text="🪣 ¿PARA QUIÉN?" size={100} top={300} />,
    },
    d: {
      bg: ({ t }) => <BodegaBarco t={t} bride={kf(t, [w("d", "encadenada") - 0.2, w("d", "encadenada") + 0.6], [0, 1])} />,
      chars: [E("yobz", "Santi", 360, 0.3, -300, [{ t: w("d", "encadenada"), expr: "surprise" }, { t: w("d", "esposa"), pose: "cower", dur: 3 }])],
      sfx: [{ t: w("d", "encadenada"), s: "clank", v: 0.8 }, { t: w("d", "esposa"), s: "heartbeat", v: 0.8 }],
      overlay: ({ t }) => <Scare t={t} t0={w("d", "esposa")} t1={D("d") + 0.2} text="👰 SU ESPOSA" size={110} top={300} />,
    },
    e: {
      bg: ({ t }) => <BodegaBarco t={t} bride={1} />,
      chars: [P("yobz", "Santi", 400, [{ t: 0, pose: "cower" }, { t: 0, expr: "surprise" }], -1), { ...E("ramiro", "Capitán Chuy", 130, 0.2, -300, [{ t: w("e", "apunto"), pose: "point", dur: 6 }, { t: 0, expr: "anger" }, { t: w("e", "digas") - 0.6, talk: 1.5 }]), holding: () => <Arpon /> }],
      sfx: [{ t: w("e", "apunto"), s: "clank", v: 0.6 }],
    },
  };
})();
export const p1barco: HorrorDef = { id: "p1barco", audio: T6.audio, scenes: s6, hook: "El mar parecía seguro…\nhasta que subimos la RED.", hookScene: "b", hookAt: T6.w("b", "condicion") - 0.3, hookSfx: "roar", question: "¿Qué hace Santi? 👇", vote: ["GUARDA EL SECRETO", "LE CUENTA A DOÑA LUPE"], cta: CTA, part: "CAPÍTULO 1", dyn: true };

// ================================================================ 7 · 15 MINUTOS
const T7 = tools(dBomba, "p1bomba");
const s7: Scenes = (() => {
  const { w, D } = T7;
  const PINS = [{ x: 220, y: 300, label: "CASA" }, { x: 700, y: 220, label: "ESCUELA", c: "#3a6ad8" }, { x: 600, y: 600, label: "PLAZA 🅿️", c: "#1faa4a" }];
  return {
    a: {
      bg: ({ t }) => (t < w("a", "cielo") - 0.2 ? <Sala90 t={t} night={false} tvOff={t > w("a", "tele") ? 1 : 0} /> : <CiudadAlerta t={t} />),
      chars: [P("yobz", "Dani", 360, [{ t: w("a", "suenan"), expr: "surprise" }, { t: w("a", "suenan"), pose: "hold", dur: 2 }]), P("tere", "Mamá", 720, [{ t: w("a", "suenan"), expr: "surprise" }], -1)],
      sfx: [{ t: w("a", "suenan"), s: "siren", v: 0.6 }, { t: w("a", "suenan"), s: "vibrate", v: 0.7 }, { t: w("a", "tele"), s: "static", v: 0.5 }],
      overlay: ({ t }) => <NotifBZ t={t} at={w("a", "alerta")} until={w("a", "tele")} kind="gov" title="☢️ ALERTA NUCLEAR" text="Busque refugio inmediatamente." />,
    },
    b: {
      bg: ({ t }) => <Sala90 t={t} night={false} tvOff={1} />,
      chars: [P("yobz", "Dani", 360, [{ t: 0, expr: "focus" }, { t: w("b", "mano"), pose: "hold", dur: 2 }]), P("tere", "Mamá", 640, [{ t: w("b", "correr"), expr: "sadness" }, { t: w("b", "mano"), pose: "point", dur: 1.5 }], -1)],
      overlay: ({ t }) => (
        <>
          <Reloj t={t} t0={0} t1={w("b", "escuela") - 0.2} text={clock(900 - t)} />
          <Mapa t={t - w("b", "escuela")} k={kf(t, [w("b", "escuela") - 0.2, w("b", "escuela"), w("b", "mano") - 0.2, w("b", "mano")], [0, 1, 1, 0])} pins={PINS.slice(0, 2)} route={[0, 1]} title="20 MIN" />
        </>
      ),
    },
    c: {
      bg: ({ t }) => <Sala90 t={t} night={false} tvOff={1} />,
      chars: [P("yobz", "Dani", 540, [{ t: 0, pose: "think", dur: 3 }])],
      overlay: ({ t }) => (
        <>
          <Mapa t={t - w("c", "estacionamiento")} k={kf(t, [0, 0.3, w("c", "segundo") - 0.2, w("c", "segundo")], [0, 1, 1, 0])} pins={PINS} route={t > w("c", "hermano") ? [0, 1] : [0, 2]} />
          <Cartel t={t} t0={w("c", "segundo")} t1={D("c") + 0.2} text={t > w("c", "costo") ? "⏱️ CADA SEGUNDO CUENTA" : "🚽 BAÑO · 🅿️ 8 MIN · 🏫 20 MIN"} />
        </>
      ),
    },
    d: {
      bg: ({ t }) => (t < w("d", "esquina") - 0.2 ? <CarroNoche t={t} /> : <CiudadAlerta t={t} cars={1} />),
      chars: [{ who: "yobz", label: "Dani", x: 540, y: 1580, show: false, acts: [{ t: w("d", "esquina") - 0.2, show: true }, { t: w("d", "vibra"), pose: "hold", dur: 3 }, { t: w("d", "mensaje"), expr: "surprise" }] }],
      sfx: [{ t: 0.2, s: "engine", v: 0.6 }, { t: w("d", "parado"), s: "siren", v: 0.4 }, { t: w("d", "vibra"), s: "notify", v: 0.7 }],
      overlay: ({ t }) => (
        <>
          <Reloj t={t} t0={0} t1={w("d", "vibra")} text={clock(552 - t * 0.6)} />
          <Mensaje t={t} t0={w("d", "mensaje")} t1={D("d") + 0.3} from="Hermano" text="Estoy bien. Un señor nos va a llevar a su sótano. No vengas." />
        </>
      ),
    },
    e: {
      bg: ({ t }) => <CiudadAlerta t={t} cars={1} />,
      chars: [P("yobz", "Dani", 400, [{ t: 0, expr: "surprise" }, { t: 0.6, pose: "think", dur: 3 }]), P("tere", "Mamá", 700, [{ t: 0, expr: "sadness" }], -1)],
      sfx: [{ t: 0.2, s: "heartbeat", v: 0.7 }],
      overlay: ({ t }) => <Scare t={t} t0={0.3} t1={D("e") + 0.2} text="🤔 ¿QUÉ SEÑOR?" size={100} top={300} />,
    },
  };
})();
export const p1bomba: HorrorDef = { id: "p1bomba", audio: T7.audio, scenes: s7, hook: "Suena la alarma nuclear…\ny tienes 15 MINUTOS.", hookScene: "e", hookAt: 1, hookSfx: "siren", question: "¿Qué hace Dani? 👇", vote: ["VA POR SU HERMANO", "VA AL ESTACIONAMIENTO CON SU MAMÁ"], cta: CTA, part: "CAPÍTULO 1", dyn: true };

// ================================================================ 8 · LA CASA
const T8 = tools(dCasa, "p1casa");
const s8: Scenes = (() => {
  const { w, D } = T8;
  return {
    a: {
      bg: ({ t }) => <Depto t={t} />,
      chars: [P("yobz", "Mateo", 540, [{ t: 0.2, pose: "hold", dur: 4 }, { t: w("a", "estafa"), pose: "shrug", dur: 1.5 }, { t: w("a", "depositaron"), expr: "surprise" }])],
      sfx: [{ t: 0.3, s: "notify", v: 0.7 }, { t: w("a", "depositaron"), s: "coins", v: 0.6 }],
      overlay: ({ t }) => (
        <>
          <Mensaje t={t} t0={0.3} t1={w("a", "estafa")} from="Número desconocido" text="Felicidades. $10,000,000 por vivir 30 días en una casa." />
          <Cartel t={t} t0={w("a", "depositaron")} t1={D("a") + 0.2} text="💸 +$1,000 DE ADELANTO" />
        </>
      ),
    },
    b: {
      bg: ({ t }) => <CasaPrivada t={t} />,
      fx: ({ t }) => <Maletin k={kf(t, [0.3, 0.8, w("b", "regla") - 0.3, w("b", "regla")], [0, 1, 1, 0])} />,
      chars: [P("ramiro", "El señor", 300, [{ t: 0, expr: "joy" }, { t: w("b", "regla"), talk: 4 }, { t: w("b", "ventana"), pose: "point", dur: 2 }]), P("yobz", "Mateo", 760, [{ t: 0, expr: "joy" }, { t: w("b", "firmo"), pose: "hold", dur: 1.5 }], -1)],
      overlay: ({ t }) => (
        <>
          <Cartel t={t} t0={w("b", "ventana") - 0.2} t1={w("b", "firmo") - 0.2} text={"📜 REGLA: NO ABRIR\nNINGUNA VENTANA"} color={PINK} />
          <Inventario t={t} t0={w("b", "firmo")} t1={D("b") + 0.2} items={[["💰", "10 M"], ["📅", "30 días"], ["🪟", "0 ventanas"]]} gap={0.4} />
        </>
      ),
    },
    c: {
      bg: ({ t }) => <CasaPrivada t={t} inside />,
      chars: [P("yobz", "Mateo", 360, [{ t: 0, expr: "joy" }, { t: 0.5, pose: "cheer", dur: 1.5 }]), E("vecina", "Valeria", 720, w("c", "concursante") - 0.4, 1400, [{ t: 0, expr: "joy" }, { t: w("c", "mama"), expr: "sadness" }, { t: w("c", "amigos"), expr: "joy" }], -1)],
      overlay: ({ t }) => <Cartel t={t} t0={0.3} t1={w("c", "concursante") - 0.3} text="🍕 🎮 🏊" size={90} />,
    },
    d: {
      bg: ({ t }) => <VentanaTapada t={t} knock={t > w("d", "toco") && t < w("d", "toco") + 1.2 ? 1 : 0} />,
      chars: [P("yobz", "Mateo", 900, [{ t: w("d", "toco"), expr: "surprise" }, { t: w("d", "mateo"), walk: 760, dur: 1 }, { t: w("d", "helado"), pose: "cower", dur: 3 }], -1)],
      sfx: [{ t: w("d", "toco"), s: "knock", v: 0.9 }, { t: w("d", "toco") + 0.4, s: "knock", v: 0.9 }, { t: w("d", "toco") + 0.8, s: "knock", v: 0.9 }],
      overlay: ({ t }) => <Cartel t={t} t0={0.1} t1={w("d", "toco")} text="🌙 NOCHE 5" />,
    },
    e: {
      bg: ({ t }) => <VentanaTapada t={t} night={false} open={kf(t, [w("e", "abierta") - 0.3, w("e", "abierta") + 0.5], [0, 1])} />,
      chars: [E("yobz", "Mateo", 900, 0.2, 1400, [{ t: w("e", "vacio"), expr: "surprise" }], -1)],
      sfx: [{ t: w("e", "abierta"), s: "wind", v: 0.6 }],
      overlay: ({ t }) => <Cartel t={t} t0={w("e", "abierta") + 0.6} t1={D("e") + 0.2} text="✉️ CONCURSANTES RESTANTES: 1" color={PINK} />,
    },
    f: {
      bg: ({ t }) => <VentanaTapada t={t} knock={t > w("f", "tocar") && t < w("f", "tocar") + 1 ? 1 : 0} />,
      chars: [P("yobz", "Mateo", 760, [{ t: w("f", "tocar"), expr: "surprise" }, { t: w("f", "valeria"), pose: "think", dur: 4 }], -1)],
      sfx: [{ t: w("f", "tocar"), s: "knock", v: 0.9 }, { t: w("f", "tocar") + 0.4, s: "knock", v: 0.9 }],
    },
  };
})();
export const p1casa: HorrorDef = { id: "p1casa", audio: T8.audio, scenes: s8, hook: "10 MILLONES por 30 días…\ny una sola regla.", hookScene: "b", hookAt: 1.2, hookSfx: "coins", question: "¿Qué hace Mateo? 👇", vote: ["ABRE LA VENTANA", "SIGUE POR LOS 10 MILLONES"], cta: CTA, part: "CAPÍTULO 1", dyn: true };

// ================================================================ 9 · OTRA VEZ 2016
const T9 = tools(d2016, "p12016");
const s9: Scenes = (() => {
  const { w, D } = T9;
  return {
    a: {
      bg: ({ t }) => <Cuarto t={t} />,
      fx: ({ t }) => <Calendario k={1} year={t < w("a", "desperto") ? "2026" : "2016"} x={660} y={640} />,
      chars: [{ who: "yobz", label: "Rodrigo", x: 360, y: 1640, acts: [{ t: 0, rot: -80 }, { t: 0, expr: "sleep" }, { t: w("a", "desperto"), rot: 0, dur: 0.5 }, { t: w("a", "desperto"), move: { y: 1580 }, dur: 0.5 }, { t: w("a", "desperto"), expr: "surprise" }, { t: w("a", "celular"), pose: "hold", dur: 3 }] }],
      sfx: [{ t: w("a", "desperto"), s: "zap", v: 0.6 }, { t: w("a", "mama"), s: "doorbell", v: 0.3 }],
      shake: [[w("a", "desperto"), 0.5, 0.4]],
      overlay: ({ t }) => <Cartel t={t} t0={w("a", "mama") - 0.2} t1={D("a") + 0.2} text="📣 ¡SE TE HACE TARDE!" />,
    },
    b: {
      bg: ({ t }) => <Cuarto t={t} />,
      chars: [P("yobz", "Rodrigo", 540, [{ t: 0, pose: "think", dur: 2 }, { t: w("b", "millonario"), pose: "cheer", dur: 1.5 }, { t: w("b", "millonario"), expr: "joy" }])],
      overlay: ({ t }) => <Inventario t={t} t0={w("b", "mundial") - 0.3} t1={D("b") + 0.2} items={[["⚽", "mundiales"], ["📈", "cripto"], ["😷", "2020"], ["💔", "traiciones"]]} gap={0.6} />,
    },
    c: {
      bg: ({ t }) => <Cuarto t={t} />,
      chars: [P("yobz", "Rodrigo", 360, [{ t: w("c", "gana"), pose: "cheer", dur: 1.2 }, { t: 0, expr: "joy" }]), E("tere", "Mamá", 760, w("c", "mama") - 0.5, 1400, [{ t: 0, expr: "surprise" }, { t: w("c", "loco"), pose: "point", dur: 1.5 }], -1)],
      sfx: [{ t: w("c", "gana"), s: "coins", v: 0.7 }],
      overlay: ({ t }) => <Cartel t={t} t0={w("c", "apuesta") - 0.2} t1={D("c") + 0.2} text={t > w("c", "perro") ? "🐶 ✅  👊 ❌" : t > w("c", "mes") ? "💰💰💰" : t > w("c", "criptomonedas") ? "📈📈📈" : t > w("c", "gana") ? "🎟️ ✅ GANA" : "🎟️ APUESTA"} size={80} />,
    },
    d: {
      bg: ({ t }) => <Colonia t={t} />,
      chars: [E("yobz", "Rodrigo", 400, 0.2, -300, [{ t: w("d", "hombre"), expr: "surprise" }]), P("guero", "El desconocido", 780, [{ t: w("d", "recuerdas") - 0.6, talk: 4 }, { t: 0, expr: "focus" }], -1)],
      sfx: [{ t: w("d", "vienen"), s: "heartbeat", v: 0.7 }],
    },
    e: {
      bg: ({ t }) => <Boletin t={t} title="ÚLTIMA HORA" lines={["Ocurre algo que", "NUNCA pasó en 2016…"]} highlightLast />,
      chars: [],
      sfx: [{ t: 0.2, s: "static", v: 0.5 }],
    },
  };
})();
export const p12016: HorrorDef = { id: "p12016", audio: T9.audio, scenes: s9, hook: "Despertó en 2016…\ny recuerda TODO.", hookScene: "a", hookAt: T9.w("a", "celular") + 0.5, hookSfx: "zap", question: "¿Qué hace Rodrigo? 👇", vote: ["SIGUE CAMBIANDO EL FUTURO", "DEJA TODO COMO ESTABA"], cta: CTA, part: "CAPÍTULO 1", dyn: true };

// ================================================================ 10 · 6 HORAS
const T10 = tools(dMetro, "p1metro");
const s10: Scenes = (() => {
  const { w, D } = T10;
  const left = (t: number, start: number) => clock(start - t, true);
  return {
    a: {
      bg: ({ t }) => <Vagon t={t} />,
      chars: [
        { who: "pancho", label: "El señor", x: 760, y: 1580, facing: -1, acts: [{ t: w("a", "desmayo"), rot: 80, dur: 0.5 }, { t: w("a", "desmayo"), move: { y: 1640 }, dur: 0.5 }, { t: w("a", "desmayo"), expr: "sleep" }, { t: w("a", "desperto"), expr: "anger" }, { t: w("a", "mordio"), rot: 20, dur: 0.2 }] },
        P("yobz", "Óscar", 360, [{ t: w("a", "ayudar"), walk: 560, dur: 0.6 }, { t: w("a", "ayudar") + 0.6, pose: "cower", dur: 2 }, { t: w("a", "mordio"), expr: "surprise" }, { t: w("a", "mordio"), pose: "hold", dur: 4 }, { t: w("a", "bajo"), walk: -200, dur: 1.4 }]),
      ],
      sfx: [{ t: 0.2, s: "engine", v: 0.4 }, { t: w("a", "mordio"), s: "hit", v: 0.9 }],
      shake: [[w("a", "mordio"), 0.6, 0.4]],
      overlay: ({ t }) => (
        <>
          <Cartel t={t} t0={0.2} t1={w("a", "desmayo") - 0.2} text="🚇 LÍNEA 2 · 7:00 AM" />
          <Scare t={t} t0={w("a", "mordio")} t1={w("a", "nadie")} text="🦷 LO MORDIÓ" color={PINK} size={110} top={300} />
        </>
      ),
    },
    b: {
      bg: ({ t }) => <Anden t={t} />,
      chars: [P("yobz", "Óscar", 540, [{ t: 0, pose: "hold" }, { t: 0, expr: "sadness" }, { t: w("b", "mira"), expr: "surprise" }])],
      sfx: [{ t: 0.3, s: "static", v: 0.4 }],
      overlay: ({ t }) => (
        <>
          <Reloj t={t} t0={0} t1={D("b") + 0.3} text={left(t, 21130)} />
          <Inventario t={t} t0={w("b", "infeccion")} t1={w("b", "mira") - 0.1} items={[["🧟", "6 horas"], ["📱", "34%"], ["💸", "200 pesos"]]} gap={0.6} top={460} />
          <Cartel t={t} t0={w("b", "morada")} t1={D("b") + 0.2} text="🟣 SE PONE MORADA" color={PINK} />
        </>
      ),
    },
    c: {
      bg: ({ t }) => <Anden t={t} />,
      chars: [P("yobz", "Óscar", 540, [{ t: 0, expr: "focus" }, { t: w("c", "hija"), expr: "sadness" }])],
      overlay: ({ t }) => (
        <>
          <Reloj t={t} t0={0} t1={w("c", "hija") - 0.2} text={left(t, 20900)} />
          <Mapa t={t - w("c", "hija")} k={kf(t, [w("c", "hija") - 0.2, w("c", "hija"), D("c"), D("c") + 0.2], [0, 1, 1, 0])} pins={[{ x: 200, y: 700, label: "METRO" }, { x: 740, y: 220, label: "GUARDERÍA", c: "#ffb0c8" }]} route={[0, 1]} title="CDMX · 2 HORAS" />
        </>
      ),
    },
    d: {
      bg: ({ t }) => <Anden t={t} signs={kf(t, [w("d", "contraria") - 0.3, w("d", "contraria")], [0, 1])} />,
      chars: [P("yobz", "Óscar", 360, [{ t: 0, pose: "hold" }, { t: w("d", "acerca"), expr: "surprise" }]), E("vecina", "Ximena", 740, w("d", "chava") - 0.3, 1400, [{ t: 0, expr: "focus" }, { t: w("d", "ayudarte") - 1, talk: 3.5 }], -1)],
      overlay: ({ t }) => <Cartel t={t} t0={w("d", "medicina") - 0.4} t1={w("d", "ayudarte") - 1.2} text="🩺 XIMENA · MEDICINA" />,
    },
    e: {
      bg: ({ t }) => <Anden t={t} signs={1} />,
      chars: [P("yobz", "Óscar", 360, [{ t: 0.4, pose: "think", dur: 3 }, { t: 0, expr: "sadness" }]), P("vecina", "Ximena", 740, [{ t: 0, expr: "focus" }], -1)],
      sfx: [{ t: 0.2, s: "heartbeat", v: 0.7 }],
      overlay: ({ t }) => <Reloj t={t} t0={0} t1={D("e") + 0.3} text={left(t, 19800)} />,
    },
  };
})();
export const p1metro: HorrorDef = { id: "p1metro", audio: T10.audio, scenes: s10, hook: "Lo mordieron en el Metro…\nle quedaban 6 HORAS.", hookScene: "a", hookAt: T10.w("a", "mordio") + 0.4, hookSfx: "hit", question: "¿Qué hace Óscar? 👇", vote: ["VA CON SU HIJA", "VA POR LA CURA CON XIMENA"], cta: CTA, part: "CAPÍTULO 1", dyn: true };

export const PARTE1 = [p1oxxo, p1ruta, p1rancho, p1piso, p1estadio, p1barco, p1bomba, p1casa, p12016, p1metro];
