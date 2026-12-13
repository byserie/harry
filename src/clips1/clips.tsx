import { SceneSpec } from "../engine/types";
import { HorrorDef } from "../terror/horror";
import { tools } from "../terror/stories2";
import { HospitalPasillo, Atlanta, Tanque, Campamento } from "../twd/sets";
import { Azotea, CDCFuera, Explosion, MiniZ, TiendaDepto, Laboratorio } from "../twd/sets2";
import { Card, RED } from "../twd3/kit";
import { Fogata } from "../twd3/c1";
import { W } from "../twd3/kit";
import { Sprs } from "./spr";
import d1 from "../data/x1e1.audio.json";
import d2 from "../data/x1e2.audio.json";
import d3 from "../data/x1e3.audio.json";
import d4 from "../data/x1e4.audio.json";
import d5 from "../data/x1e5.audio.json";

const def = (id: string, data: any, n: number, hook: string, hookScene: string, q: string, mk: (D: (s: string) => number) => Record<string, SceneSpec>): HorrorDef => {
  const T = tools(data, id);
  return { id, audio: T.audio, scenes: mk(T.D), hook, hookScene, hookAt: 0.3, hookSfx: "heartbeat", question: q, cta: "Sígueme para más momentos épicos 👆", part: `T1 · ÉPICO ${n}`, dyn: true };
};
const card = (t0: number, t1: number, text: string, color?: string) => ({ t }: { t: number }) => <Card t={t} t0={t0} t1={t1} text={text} color={color} />;

export const x1e1 = def("x1e1", d1, 1, "Se despertó solo en un hospital… y el mundo ya se había TERMINADO.", "b", "¿Vos habrías abierto esa puerta? SÍ o NO 👇", (D) => ({
  a: { bg: ({ t }) => <HospitalPasillo t={t} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "rick", x: 540, from: -200, in: 1 }]} />, overlay: card(0.5, D("a"), "🏥 *SOLO* EN EL HOSPITAL"), sfx: [{ t: 0.3, s: "heartbeat", v: 0.6 }] },
  b: { bg: ({ t }) => <HospitalPasillo t={t} hands={t > D("b") * 0.6 ? 1 : 0} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "rick", x: 300, from: 120, in: 0.3, out: D("b") * 0.75, to: 220 }]} />, overlay: card(D("b") * 0.6, D("b"), "🚪 NO ABRIR: *MUERTOS ADENTRO*", RED), shake: [[D("b") * 0.62, 6, 0.6]], sfx: [{ t: D("b") * 0.6, s: "knock", v: 0.9 }] },
  c: { bg: ({ t }) => <Atlanta t={t} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "rick", x: 540, from: -200, in: 0.2, run: true }]} />, overlay: card(D("c") * 0.55, D("c"), "❤️ BUSCAR A *LORI Y CARL*"), sfx: [{ t: 0.2, s: "wind", v: 0.5 }] },
}));

export const x1e2 = def("x1e2", d2, 2, "Entró a Atlanta a caballo… y terminó ENCERRADO en un tanque.", "b", "¿Glenn fue el mejor personaje de la T1? SÍ o NO 👇", (D) => ({
  a: { bg: ({ t }) => <Atlanta t={t} horse={1} horde={t > D("a") * 0.5 ? 1 : 0} />, chars: [], overlay: card(D("a") * 0.5, D("a"), "🧟 *CIENTOS* DE MUERTOS", RED), sfx: [{ t: D("a") * 0.5, s: "roar", v: 0.6 }], shake: [[D("a") * 0.5, 4, 1]] },
  b: { bg: ({ t }) => <Atlanta t={t} tank horde={1} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "rick", x: 560, from: 200, in: 0.2, run: true, out: D("b") * 0.6, to: 640, alpha: t > D("b") * 0.7 ? 0 : 1 }]} />, overlay: card(D("b") * 0.6, D("b"), "🔒 *ATRAPADO* EN EL TANQUE", RED), sfx: [{ t: D("b") * 0.7, s: "clank", v: 0.9 }] },
  c: { bg: ({ t }) => <Tanque t={t} radio={1} bang={1} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "rick", x: 540, y: 1700 }]} />, overlay: card(D("c") * 0.35, D("c"), "📻 “¿ESTÁS *CÓMODO* AHÍ?”"), sfx: [{ t: D("c") * 0.3, s: "zap", v: 0.5 }] },
  d: { bg: ({ t }) => <Atlanta t={t} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "glenn", x: 420, from: -200, in: 0.3, run: true }, { n: "rick", x: 680, from: -100, in: 0.6, run: true }]} />, overlay: card(D("d") * 0.5, D("d"), "🤝 RICK *CONOCE A GLENN*") },
}));

export const x1e3 = def("x1e3", d3, 3, "Esposaron a Merle en una azotea… y la LLAVE se perdió.", "b", "¿Rick hizo bien en esposar a Merle? SÍ o NO 👇", (D) => ({
  a: { bg: ({ t }) => <TiendaDepto t={t} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "glenn", x: 200, y: 1620 }, { n: "tdog", x: 420, hop: D("a") * 0.55 }, { n: "merle", x: 760, flip: true, from: 1200, in: 0.5 }]} />, overlay: card(D("a") * 0.5, D("a"), "😤 MERLE *FUERA DE CONTROL*", RED), shake: [[D("a") * 0.55, 6, 0.5]], sfx: [{ t: D("a") * 0.55, s: "hit", v: 0.8 }] },
  b: { bg: ({ t }) => <Azotea t={t} cuffs={t > D("b") * 0.3 ? 1 : 0} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "rick", x: 380, from: 100, in: 0.2 }, { n: "merle", x: 720, flip: true, hop: D("b") * 0.5 }]} />, overlay: card(D("b") * 0.3, D("b"), "⛓️ *ESPOSADO* AL CAÑO"), sfx: [{ t: D("b") * 0.3, s: "clank", v: 1 }] },
  c: { bg: ({ t }) => <Azotea t={t} cuffs={1} door={1} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "tdog", x: 360, from: -150, in: 0.3, run: true, out: D("c") * 0.75, to: -200 }, { n: "merle", x: 760, flip: true }]} />, overlay: card(D("c") * 0.55, D("c"), "🔑 SE CAYÓ *LA LLAVE*", RED), sfx: [{ t: D("c") * 0.55, s: "clank", v: 0.8 }] },
  d: { bg: ({ t }) => <Azotea t={t} saw />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "daryl", x: 540, from: -200, in: 0.2, run: true }]} />, overlay: card(D("d") * 0.6, D("d"), "😱 MERLE *DESAPARECIÓ*", RED), sfx: [{ t: D("d") * 0.6, s: "heartbeat", v: 0.8 }] },
}));

export const x1e4 = def("x1e4", d4, 4, "Estaban cenando junto al fuego… y los muertos ATACARON el campamento.", "b", "¿El campamento tendría que haber tenido guardia? SÍ o NO 👇", (D) => ({
  a: { bg: ({ t }) => <Campamento t={t} night />, chars: [], under: ({ t }) => <><W><Fogata t={t} x={540} y={1640} /></W><Sprs t={t} list={[{ n: "shane", x: 150, y: 1560 }, { n: "lori", x: 320, y: 1560 }, { n: "carl", x: 440, y: 1580 }, { n: "dale", x: 760, y: 1560, flip: true }, { n: "andrea", x: 920, y: 1560, flip: true }, { n: "carol", x: 640, y: 1720 }]} /></>, overlay: card(0.5, D("a"), "🔥 CENA *EN PAZ*") },
  b: { bg: ({ t }) => <Campamento t={t} night />, chars: [], under: ({ t }) => <W><MiniZ x={880} y={1600} t={t} i={1} s={1.3} />{t > D("b") * 0.6 && <MiniZ x={980} y={1620} t={t} i={2} s={1.3} />}<g /></W>, fx: ({ t }) => <Sprs t={t} list={[{ n: "andrea", x: 420, from: 650, in: D("b") * 0.4, flip: true }]} />, overlay: card(D("b") * 0.55, D("b"), "🧟 *ES UN ATAQUE*", RED), shake: [[D("b") * 0.55, 6, 0.8]], sfx: [{ t: D("b") * 0.55, s: "roar", v: 0.7 }] },
  c: { bg: ({ t }) => <Campamento t={t} night />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "shane", x: 260 }, { n: "daryl", x: 720, from: 1200, in: D("c") * 0.25, run: true, flip: true }]} />, overlay: card(D("c") * 0.6, D("c"), "💔 NO TODOS *SOBREVIVEN*", RED), sfx: [{ t: 0.3, s: "shot", v: 0.7 }, { t: 1.1, s: "shot", v: 0.6 }] },
  d: { bg: ({ t }) => <Campamento t={t} night />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "andrea", x: 540 }]} />, overlay: card(D("d") * 0.5, D("d"), "😢 *NINGÚN LUGAR* ES SEGURO") },
}));

export const x1e5 = def("x1e5", d5, 5, "Encontraron el último hospital del mundo… y estaba por EXPLOTAR.", "e", "¿Vos te habrías quedado en el CDC? SÍ o NO 👇", (D) => ({
  a: { bg: ({ t }) => <CDCFuera t={t} door={t > D("a") * 0.85 ? 1 : 0} light={t > D("a") * 0.85 ? 1 : 0} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "shane", x: 200 }, { n: "rick", x: 420, hop: D("a") * 0.6 }, { n: "lori", x: 640 }, { n: "carl", x: 760 }, { n: "daryl", x: 920, flip: true }]} />, overlay: card(D("a") * 0.85, D("a"), "🚪 ¡LA PUERTA *SE ABRE*!"), sfx: [{ t: D("a") * 0.85, s: "creak", v: 0.9 }] },
  b: { bg: ({ t }) => <Laboratorio t={t} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "carol", x: 260 }, { n: "dale", x: 500 }, { n: "andrea", x: 760, flip: true }]} />, overlay: card(D("b") * 0.5, D("b"), "😌 POR FIN *A SALVO*") },
  c: { bg: ({ t }) => <Laboratorio t={t} clock="30:00" spark={1} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "rick", x: 340 }, { n: "shane", x: 700, flip: true }]} />, overlay: card(D("c") * 0.35, D("c"), "⚠️ *NO HAY CURA*", RED), shake: [[D("c") * 0.7, 5, 0.6]], sfx: [{ t: D("c") * 0.35, s: "heartbeat", v: 0.9 }, { t: D("c") * 0.7, s: "siren", v: 0.6 }] },
  d: { bg: ({ t }) => <Laboratorio t={t} clock="04:00" spark={1} />, chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "rick", x: 200, out: D("d") * 0.3, to: -200, run: true }, { n: "andrea", x: 560 }, { n: "dale", x: 800, flip: true }]} />, overlay: card(D("d") * 0.5, D("d"), "⏰ *CUENTA REGRESIVA*", RED), sfx: [{ t: 0.3, s: "siren", v: 0.5 }] },
  e: { bg: ({ t }) => (t < D("e") * 0.35 ? <CDCFuera t={t} /> : <Explosion t={t} k={(t - D("e") * 0.35) / 2} />), chars: [], under: ({ t }) => <Sprs t={t} list={[{ n: "andrea", x: 380, from: 700, in: 0.2, run: true }, { n: "dale", x: 600, from: 900, in: 0.4, run: true }]} />, overlay: card(D("e") * 0.35, D("e"), "💥 *EL CDC EXPLOTA*", RED), shake: [[D("e") * 0.35, 12, 1.4]], sfx: [{ t: D("e") * 0.35, s: "boom", v: 1 }] },
}));

export const CLIPS1: HorrorDef[] = [x1e1, x1e2, x1e3, x1e4, x1e5];
