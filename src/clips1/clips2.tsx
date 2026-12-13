import { Atlanta, Campamento } from "../twd/sets";
import { TiendaDepto, Bosque, Asilo, Lluvia } from "../twd/sets2";
import { RED } from "../twd3/kit";
import { Sprs, Props } from "./spr";
import { def, card } from "./clips";
import d6 from "../data/x1e6.audio.json";
import d7 from "../data/x1e7.audio.json";
import d8 from "../data/x1e8.audio.json";
import d9 from "../data/x1e9.audio.json";
import d10 from "../data/x1e10.audio.json";

const zs = (n: number, t0 = 0, y = 1540) =>
  Array.from({ length: n }, (_, i) => ({ n: `zombi${(i % 3) + 1}`, x: 100 + ((i * 290) % 900), from: i % 2 ? 1250 : -170, in: t0 + i * 0.4, dur: 7, shamble: true, flip: i % 2 === 1, w: 210, y: y - (i % 3) * 30 }));

export const x1e6 = def("x1e6", d6, 6, "Para cruzar Atlanta… se disfrazaron de MUERTOS.", "c", "¿Vos te habrías animado a hacer eso? SÍ o NO 👇", (D) => ({
  a: { bg: ({ t }) => <TiendaDepto t={t} bang={1} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "rick", x: 380 }, { n: "glenn", x: 680, flip: true }]} />, overlay: card(D("a") * 0.4, D("a"), "🧟 *CIENTOS* AFUERA", RED), sfx: [{ t: 0.5, s: "knock", v: 0.7 }] },
  b: { bg: ({ t }) => <TiendaDepto t={t} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "rick", x: 400, hop: D("b") * 0.3 }, { n: "glenn", x: 680, flip: true }]} />, overlay: card(D("b") * 0.3, D("b"), "💡 *OLER COMO MUERTOS*"), sfx: [{ t: D("b") * 0.3, s: "chime", v: 0.6 }] },
  c: { bg: ({ t }) => <Atlanta t={t} />, chars: [], under: ({ t }) => <><Props t={t} list={zs(4, 0, 1500)} /><Sprs t={t} list={[{ n: "rick", x: 600, from: -150, dur: D("c") * 0.7, quiet: true }, { n: "glenn", x: 380, from: -350, dur: D("c") * 0.7, quiet: true }]} /><Props t={t} list={zs(2, 0.5, 1760)} /></>, overlay: card(D("c") * 0.5, D("c"), "🤫 *ENTRE LA HORDA*"), sfx: [{ t: 0.3, s: "step", v: 0.5 }] },
  d: { bg: ({ t }) => <Atlanta t={t} />, chars: [], under: ({ t }) => <><Props t={t} list={zs(4, 0, 1500)} /><Sprs t={t} list={[{ n: "rick", x: 600, out: D("d") * 0.55, to: 1300, run: true }, { n: "glenn", x: 380, out: D("d") * 0.58, to: 1300, run: true }]} /></>, fx: ({ t }) => <Lluvia t={t} k={1} />, overlay: card(D("d") * 0.45, D("d"), "🌧️ ¡LA LLUVIA *LOS DELATA*!", RED), shake: [[D("d") * 0.55, 6, 0.6]], sfx: [{ t: 0.2, s: "wind", v: 0.6 }, { t: D("d") * 0.5, s: "roar", v: 0.8 }] },
}));

export const x1e7 = def("x1e7", d7, 7, "Volvió de la muerte… y encontró a su familia en el bosque.", "c", "¿Cuál fue el momento más emotivo de la T1? 👇", (D) => ({
  a: { bg: ({ t }) => <Campamento t={t} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "lori", x: 360 }, { n: "carl", x: 520 }, { n: "shane", x: 760, flip: true }]} />, overlay: card(D("a") * 0.3, D("a"), "💔 CREEN QUE *RICK MURIÓ*", RED) },
  b: { bg: ({ t }) => <Campamento t={t} />, chars: [], under: ({ t }) => <><Props t={t} list={[{ n: "patrullero", x: 560, from: -400, dur: 2.5, w: 560, y: 1640 }]} /><Sprs t={t} list={[{ n: "glenn", x: 850, in: D("b") * 0.5 }]} /></>, overlay: card(D("b") * 0.2, D("b"), "🚨 *ALARMA* SONANDO"), sfx: [{ t: 0.2, s: "siren", v: 0.6 }] },
  c: { bg: ({ t }) => <Bosque t={t} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "carl", x: 320, in: D("c") * 0.45 }, { n: "lori", x: 180, in: D("c") * 0.75 }, { n: "rick", x: 820, flip: true }]} />, overlay: card(D("c") * 0.45, D("c"), "😭 *ES CARL*"), sfx: [{ t: D("c") * 0.45, s: "heartbeat", v: 0.8 }] },
  d: { bg: ({ t }) => <Bosque t={t} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "carl", x: 470 }, { n: "lori", x: 330 }, { n: "rick", x: 600, from: 820, flip: true, run: true }, { n: "shane", x: 950, flip: true, quiet: true, in: D("d") * 0.7 }]} />, overlay: card(D("d") * 0.7, D("d"), "😠 TODOS, *MENOS SHANE*", RED), sfx: [{ t: 0.8, s: "cheer", v: 0.6 }] },
}));

export const x1e8 = def("x1e8", d8, 8, "Llegó del bosque con su ballesta… y casi mata al nene.", "b", "¿Daryl fue el mejor personaje de la T1? SÍ o NO 👇", (D) => ({
  a: { bg: ({ t }) => <Campamento t={t} />, chars: [], under: ({ t }) => <><Props t={t} list={[{ n: "zombi2", x: 760, w: 240, shamble: true }, { n: "bate", x: 330, y: 1500, w: 140 }]} /><Sprs t={t} list={[{ n: "shane", x: 260 }, { n: "glenn", x: 480 }, { n: "tdog", x: 960, flip: true }]} /></>, overlay: card(D("a") * 0.3, D("a"), "🦌 UN MUERTO *EN EL CAMPAMENTO*", RED), sfx: [{ t: D("a") * 0.6, s: "hit", v: 0.8 }] },
  b: { bg: ({ t }) => <Bosque t={t} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "daryl", x: 600, from: 1250, flip: true, dur: 2 }]} />, overlay: card(D("b") * 0.4, D("b"), "🏹 *DARYL DIXON*"), sfx: [{ t: 0.3, s: "step", v: 0.6 }] },
  c: { bg: ({ t }) => <Campamento t={t} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "rick", x: 340 }, { n: "daryl", x: 720, flip: true }]} />, overlay: card(D("c") * 0.6, D("c"), "⛓️ “LO DEJAMOS *ESPOSADO*”", RED) },
  d: { bg: ({ t }) => <Campamento t={t} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "rick", x: 300 }, { n: "daryl", x: 470, from: 720, flip: true, run: true, in: 0.3 }, { n: "shane", x: 620, from: 1100, flip: true, run: true, in: 0.8 }]} />, overlay: card(D("d") * 0.55, D("d"), "🤝 DARYL *SE UNE*"), shake: [[0.5, 8, 0.6]], sfx: [{ t: 0.5, s: "hit", v: 0.9 }] },
}));

export const x1e9 = def("x1e9", d9, 9, "Fueron a rescatar a Glenn… y encontraron un asilo de ancianos.", "b", "¿Rick hizo bien en dejarles armas a los Vatos? SÍ o NO 👇", (D) => ({
  a: { bg: ({ t }) => <Atlanta t={t} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "glenn", x: 540, quiet: true }]} />, overlay: card(D("a") * 0.3, D("a"), "😰 SECUESTRAN *A GLENN*", RED), shake: [[0.5, 5, 0.5]] },
  b: { bg: ({ t }) => <Asilo t={t} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "tdog", x: 220, from: -200, in: 0.2 }, { n: "rick", x: 450, from: -150, in: 0.4 }, { n: "daryl", x: 700, from: -100, in: 0.6 }]} />, overlay: card(D("b") * 0.55, D("b"), "🔫 *TODO PUEDE EXPLOTAR*", RED), shake: [[D("b") * 0.6, 3, 1.5]], sfx: [{ t: D("b") * 0.6, s: "heartbeat", v: 0.9 }] },
  c: { bg: ({ t }) => <Asilo t={t} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "rick", x: 450 }, { n: "daryl", x: 700 }]} />, overlay: card(D("c") * 0.5, D("c"), "👵 CUIDAN *UN ASILO*"), sfx: [{ t: D("c") * 0.5, s: "chime", v: 0.6 }] },
  d: { bg: ({ t }) => <Atlanta t={t} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "glenn", x: 260, from: -200, in: 0.2 }, { n: "rick", x: 480, from: -200, in: 0.4 }, { n: "daryl", x: 700, from: -200, in: 0.6 }, { n: "tdog", x: 900, from: -200, in: 0.8 }]} />, overlay: card(D("d") * 0.6, D("d"), "🤔 LOS MALOS *NO ERAN MALOS*") },
}));

export const x1e10 = def("x1e10", d10, 10, "Su mejor amigo le apuntó con un rifle… y nadie lo vio. CASI.", "b", "¿Shane habría disparado? SÍ o NO 👇", (D) => ({
  a: { bg: ({ t }) => <Bosque t={t} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "shane", x: 250, from: -150, in: 0.2 }, { n: "rick", x: 850, quiet: true }]} />, overlay: card(D("a") * 0.5, D("a"), "🌲 RICK, *DE ESPALDAS*") },
  b: { bg: ({ t }) => <Bosque t={t} scope={1} />, chars: [], overlay: card(D("b") * 0.3, D("b"), "🎯 *APUNTA A RICK*", RED), sfx: [{ t: 0.3, s: "heartbeat", v: 1 }] },
  c: { bg: ({ t }) => <Bosque t={t} scope={t < D("c") * 0.5 ? 1 : 0} />, chars: [], under: ({ t }) => (t < D("c") * 0.5 ? null : <Sprs t={t} list={[{ n: "shane", x: 700, flip: true, quiet: true }, { n: "dale", x: 300, from: -150, in: D("c") * 0.5 }]} />), overlay: card(D("c") * 0.55, D("c"), "👀 *DALE LO VIO*", RED), shake: [[D("c") * 0.5, 6, 0.5]], sfx: [{ t: D("c") * 0.5, s: "creak", v: 0.8 }] },
  d: { bg: ({ t }) => <Bosque t={t} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "shane", x: 720, flip: true, quiet: true }, { n: "dale", x: 320, quiet: true }]} />, overlay: card(D("d") * 0.5, D("d"), "🤐 DALE *SABE LA VERDAD*") },
}));

export const CLIPS2 = [x1e6, x1e7, x1e8, x1e9, x1e10];
