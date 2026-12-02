import React from "react";
import { AbsoluteFill } from "remotion";
import { SceneSpec } from "../engine/types";
import { kf, POSES } from "../lib/pose";
import { Figure } from "../characters/Figure";
import { Svg } from "../scenes/bg1";
import { Clock, HorrorDef, Scare } from "./horror";
import { ChatScreen, Cuarto, Notif } from "./sets";
import { Cabina, Hoja } from "./sets2";
import { Colonia, Fiscalia } from "../rd/world3";
import { tools } from "./stories2";
import { BancoApp, BodegaObjetos, CarroNoche, CasaPrivada, CintaMaleta, Cocina, Depto, Estacionamiento, FilaPolicia, MansionFuera, Perro, Recamara, Tianguis } from "./sets4";
import a1 from "../data/s1.audio.json";
import a2 from "../data/s2.audio.json";
import a3 from "../data/s3.audio.json";
import a4 from "../data/s4.audio.json";
import a5 from "../data/s5.audio.json";
import a6 from "../data/s6.audio.json";
import a9 from "../data/s9.audio.json";
import a10 from "../data/s10.audio.json";

type Who = Parameters<typeof Figure>[0]["who"];
const Fig: React.FC<{ who: Who; x: number; y: number; s?: number; pose?: keyof typeof POSES; f?: number; expr?: "neutral" | "joy" | "surprise" | "anger" | "sadness" | "focus" | "sleep"; facing?: 1 | -1 }> = ({ who, x, y, s = 2.4, pose = "stand", f = 0, expr = "neutral", facing = 1 }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
    <Figure who={who} x={x} y={y} scale={s} facing={facing} pose={POSES[pose](f)} expression={expr} showName={false} />
  </svg>
);
const Full: React.FC<{ t: number; t0: number; t1: number; children: React.ReactNode }> = ({ t, t0, t1, children }) => (t >= t0 && t < t1 ? <AbsoluteFill>{children}</AbsoluteFill> : null);

// ================================================================ #1 el depósito
const T1 = tools(a1, "s1");
const s1: Record<string, SceneSpec> = (() => {
  const { w, D } = T1;
  return {
    a: { bg: ({ t }) => <Depto t={t} />, chars: [{ who: "prota", x: 0, y: 1500, acts: [{ t: 0, pose: "sit" }, { t: 0, pose: "hold" }, { t: 0, expr: "sadness" }] }], overlay: ({ t }) => <Full t={t} t0={w("a", "tenias")} t1={D("a") + 0.3}><BancoApp saldo="$112.00" red /></Full> },
    b: {
      bg: ({ t }) => <Depto t={t} />,
      chars: [{ who: "prota", x: 0, y: 1500, acts: [{ t: 0, pose: "sit" }, { t: w("b", "notificacion"), expr: "surprise" }] }],
      sfx: [{ t: w("b", "notificacion"), s: "notify", v: 0.6 }],
      overlay: ({ t }) => (
        <>
          <Clock t={t} t0={w("b", "once") - 0.3} t1={D("b")} text="23:00" />
          <Full t={t} t0={w("b", "cincuenta") - 0.2} t1={D("b") + 0.3}><BancoApp saldo="+$50,000.00" mov="Depósito recibido · Concepto: lo de la camioneta 🚙" /></Full>
          <Notif t={t} at={w("b", "notificacion")} until={w("b", "cincuenta") - 0.3} title="Mi Banco" text="Depósito recibido 💰" />
        </>
      ),
    },
    c: {
      bg: ({ t }) => <Depto t={t} />,
      chars: [{ who: "prota", x: 0, y: 1500, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "focus" }, { t: w("c", "cuentas"), pose: "think", dur: 4 }] }],
      overlay: ({ t }) => (
        <>
          <Full t={t} t0={w("c", "recargas")} t1={w("c", "noche") - 0.2}><BancoApp saldo="$50,112.00" /></Full>
          <Scare t={t} t0={w("c", "renta")} t1={D("c") + 0.2} text={t > w("c", "tenis") ? "🏠 💳 👟" : t > w("c", "tarjeta") ? "🏠 💳" : "🏠"} color="#fff" size={150} top={330} />
        </>
      ),
    },
    d: { bg: ({ t }) => <Depto t={t} />, chars: [{ who: "prota", x: 200, y: 1500, acts: [{ t: w("d", "pagaste"), pose: "hold", dur: 2 }, { t: 0, expr: "joy" }] }, { who: "dueno", x: 700, y: 1500, facing: -1, acts: [{ t: w("d", "pagaste"), expr: "joy" }] }], sfx: [{ t: w("d", "pagaste"), s: "coins", v: 0.6 }] },
    e: {
      bg: ({ t }) => <Depto t={t} street={t > w("e", "mina") - 0.3} />,
      chars: [{ who: "prota", x: 0, y: 1500, acts: [{ t: 0, pose: "sit" }, { t: w("e", "suena"), pose: "hold", dur: 9 }, { t: w("e", "mina"), expr: "surprise" }] }],
      sfx: [{ t: w("e", "suena"), s: "vibrate", v: 0.7 }],
      overlay: ({ t }) => (
        <>
          <Clock t={t} t0={w("e", "dos") - 0.3} t1={D("e")} text="02:00 AM" />
          <Notif t={t} at={w("e", "privado") - 0.2} until={w("e", "voz")} title="📞 Llamada entrante" text="Número privado" />
          <Scare t={t} t0={w("e", "mina")} t1={D("e") + 0.2} text="📍 C. MINA #14" size={100} top={330} />
        </>
      ),
    },
    f: { bg: ({ t }) => <Depto t={t} />, chars: [{ who: "prota", x: 0, y: 1500, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "sadness" }] }], overlay: ({ t }) => <Full t={t} t0={w("f", "gastaste") - 0.3} t1={D("f") + 0.3}><BancoApp saldo="$37,112.00" red /></Full> },
    g: {
      bg: ({ t }) => <Depto t={t} phones={t > w("g", "suena") ? 2 : 1} />,
      chars: [{ who: "prota", x: 820, y: 1500, facing: -1, acts: [{ t: 0, pose: "sit" }, { t: w("g", "suena"), expr: "surprise" }] }],
      sfx: [{ t: w("g", "suena"), s: "vibrate", v: 0.8 }],
    },
    h: {
      bg: ({ t }) => <Depto t={t} phones={2} />,
      chars: [{ who: "prota", x: 820, y: 1500, facing: -1, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "surprise" }, { t: w("h", "reir"), expr: "joy" }, { t: w("h", "reir"), pose: "shrug", dur: 3 }] }],
      sfx: [{ t: 0, s: "vibrate", v: 0.6 }, { t: 1.2, s: "vibrate", v: 0.6 }],
    },
  };
})();
export const s1def: HorrorDef = { id: "s1", audio: T1.audio, scenes: s1, hook: "Me depositaron 50 MIL por error… y me llamaron DOS personas.", hookScene: "h", hookAt: 0.2, hookSfx: "vibrate", question: "¿A quién le darías el dinero? ¿AL SEÑOR o A LA SEÑORA? 👇" };

// ================================================================ #2 el pasajero
const T2 = tools(a2, "s2");
const s2: Record<string, SceneSpec> = (() => {
  const { w, D } = T2;
  const pas = (extra: SceneSpec["chars"][number]["acts"] = []): SceneSpec["chars"][number] => ({ who: "pasajero", x: 760, y: 1760, s: 1.4, facing: -1, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "joy" }, ...extra] });
  return {
    a: { bg: ({ t }) => <CarroNoche t={t} />, chars: [pas(), { who: "chofer", x: 260, y: 1760, acts: [{ t: 0, pose: "sit" }] }], sfx: [{ t: 0, s: "engine", v: 0.3 }] },
    b: {
      bg: ({ t }) => <CarroNoche t={t} />,
      chars: [pas([{ t: w("b", "billetes"), pose: "hold", dur: 6 }]), { who: "chofer", x: 260, y: 1760, acts: [{ t: 0, pose: "sit" }, { t: w("b", "billetes"), expr: "surprise" }] }],
      overlay: ({ t }) => <Scare t={t} t0={w("b", "billetes")} t1={w("b", "sin")} text="💵 $5,000" color="#7dff4a" size={120} top={330} />,
    },
    c: { bg: ({ t }) => <CarroNoche t={t} />, chars: [pas(), { who: "chofer", x: 260, y: 1760, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "focus" }] }], sfx: [{ t: w("c", "arrancas"), s: "engine", v: 0.5 }] },
    d: { bg: ({ t }) => <CarroNoche t={t} streets={t < w("d", "via") ? "BLVD. AGUA CALIENTE" : t < w("d", "otra") ? "VÍA RÁPIDA" : "BLVD. AGUA CALIENTE"} />, chars: [pas([{ t: 0, talk: 0 }])] },
    e: {
      bg: ({ t }) => <CarroNoche t={t} follow={kf(t, [w("e", "jetta"), w("e", "media"), w("e", "pegado")], [0.2, 0.5, 1])} />,
      chars: [{ who: "chofer", x: 260, y: 1760, acts: [{ t: 0, pose: "sit" }, { t: w("e", "pegado"), expr: "surprise" }] }],
      overlay: ({ t }) => <Scare t={t} t0={w("e", "hora")} t1={D("e") + 0.2} text={t > w("e", "pegado") ? "+2:00" : t > w("e", "media") ? "+1:30" : "+1:00"} color="#f0e8d0" size={110} top={420} />,
    },
    f: { bg: ({ t }) => <CarroNoche t={t} follow={1} />, chars: [pas([{ t: w("f", "papitas") - 0.3, pose: "point", dur: 2 }]), { who: "chofer", x: 260, y: 1760, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "sadness" }] }] },
    g: { bg: ({ t }) => <CarroNoche t={t} follow={1} fuel={kf(t, [w("g", "luz"), w("g", "luz") + 0.2], [0, 1])} />, chars: [], sfx: [{ t: w("g", "luz"), s: "chime", v: 0.5 }], overlay: ({ t }) => <Scare t={t} t0={w("g", "reserva")} t1={D("g") + 0.2} text="⛽ RESERVA" color="#ffa020" size={110} top={330} /> },
    h: { bg: ({ t }) => <CarroNoche t={t} follow={1} fuel={1} />, chars: [{ who: "pasajero", x: 760, y: 1760, s: 1.4, facing: -1, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "joy" }, { t: w("h", "sonreir") - 0.2, expr: "focus" }] }] },
  };
})();
export const s2def: HorrorDef = { id: "s2", audio: T2.audio, scenes: s2, hook: "Un pasajero me pagó 5 MIL por manejar en círculos 3 horas.", hookScene: "f", hookAt: 1, hookSfx: "engine", question: "¿Tú pararías a cargar gasolina? SÍ o NO 👇" };

// ================================================================ #3 el celular usado
const T3 = tools(a3, "s3");
const s3: Record<string, SceneSpec> = (() => {
  const { w, D } = T3;
  const C = (t: number, extra: { me?: boolean; text?: string; at: number; ticks?: boolean; photo?: React.ReactNode }[]) => <ChatScreen t={t} title="+52 664 ••• ••••" sub="sin foto" avatar="❔" msgs={extra} />;
  const foto = (
    <svg width="100%" height="100%" viewBox="0 0 700 700">
      <rect width={700} height={700} fill="#0a0c14" />
      <path d="M 0 520 L 700 500 L 700 700 L 0 700 Z" fill="#2a2418" />
      <ellipse cx={330} cy={520} rx={180} ry={50} fill="#4a3a28" />
      <rect x={520} y={200} width={40} height={320} fill="#2a2018" />
      <rect x={470} y={330} width={14} height={200} fill="#8a8a8a" transform="rotate(14 477 430)" />
    </svg>
  );
  return {
    a: { bg: ({ t }) => <Tianguis t={t} />, chars: [{ who: "vecino", x: 300, y: 1600, acts: [{ t: w("a", "vendia"), pose: "hold", dur: 3 }, { t: 0, look: 1 }] }, { who: "prota", x: 760, y: 1600, facing: -1, acts: [] }], overlay: ({ t }) => <Scare t={t} t0={w("a", "ochocientos")} t1={D("a") + 0.2} text="📱 $800" color="#7dff4a" size={110} top={330} /> },
    b: { bg: ({ t }) => C(t, [{ text: "¿Ya lo enterraste? 😂", at: w("b", "enterraste") }, { me: true, text: "número equivocado", at: w("b", "contestas"), ticks: true }]), chars: [], sfx: [{ t: w("b", "enterraste"), s: "notify", v: 0.6 }] },
    c: { bg: ({ t }) => C(t, [{ text: "¿Ya lo enterraste? 😂", at: 0 }, { me: true, text: "número equivocado", at: 0, ticks: true }, { text: "Rolo, no te hagas. El patrón quiere la pala de regreso.", at: w("c", "rolo") }, { text: "Si no contestas, vamos por ti al tianguis. Domingo, como siempre.", at: w("c", "contestas") }]), chars: [], sfx: [{ t: w("c", "rolo"), s: "notify", v: 0.6 }, { t: w("c", "contestas"), s: "notify", v: 0.6 }] },
    d: { bg: ({ t }) => (t < w("d", "terreno") - 0.3 ? <ChatScreen t={t} title="Galería" avatar="🖼️" msgs={[]} /> : <AbsoluteFill style={{ background: "#000" }}>{foto}</AbsoluteFill>), chars: [], sfx: [{ t: w("d", "pala"), s: "boom", v: 0.5 }] },
    e: { bg: ({ t }) => <FilaPolicia t={t} />, chars: [{ who: "prota", x: 540, y: 1600, acts: [{ t: w("e", "mensaje"), pose: "hold", dur: 4 }] }, { who: "amigo1", x: 220, y: 1600, acts: [] }, { who: "vecina", x: 860, y: 1600, acts: [] }], sfx: [{ t: w("e", "mensaje"), s: "vibrate", v: 0.6 }] },
    f: {
      bg: ({ t }) => C(t, [{ photo: <AbsoluteFill style={{ background: "#c8ccc0" }}><Fig who="prota" x={350} y={900} s={1.6} facing={-1} /></AbsoluteFill>, at: 0 }, { text: "Bonita chamarra, Rolo. ¿Ya les contaste?", at: w("f", "bonita") }]),
      chars: [],
      sfx: [{ t: w("f", "bonita"), s: "notify", v: 0.6 }],
    },
    g: {
      bg: ({ t }) => <FilaPolicia t={t} screens={kf(t, [w("g", "diez"), w("g", "diez") + 0.6], [0, 1])} />,
      chars: [
        { who: "prota", x: 540, y: 1700, s: 1.2, acts: [{ t: 0.2, face: -1 }, { t: 0, expr: "surprise" }] },
        ...[0, 1, 2, 3, 4].map((i) => ({ who: (["amigo1", "vecina", "companero", "amigo2", "vecino"] as Who[])[i], x: -300 + i * 420, y: 1520, s: 1, acts: [{ t: 0, pose: "hold" as const }] })),
      ],
      sfx: [{ t: w("g", "diez") + 0.4, s: "heartbeat", v: 0.7 }],
    },
  };
})();
export const s3def: HorrorDef = { id: "s3", audio: T3.audio, scenes: s3, hook: "Compré un celular usado… y le siguen llegando mensajes al DUEÑO anterior.", hookScene: "b", hookAt: 0.5, hookSfx: "notify", question: "¿Tú te saldrías de la fila? SÍ o NO 👇" };

// ================================================================ #4 el niño del pedido
const T4 = tools(a4, "s4");
const s4: Record<string, SceneSpec> = (() => {
  const { w, D } = T4;
  return {
    a: { bg: ({ t }) => <CasaPrivada t={t} />, chars: [{ who: "repartidor", x: -200, y: 1560, acts: [{ t: 0.3, walk: 600, dur: 3 }] }], overlay: ({ t }) => <><Clock t={t} t0={w("a", "diez") - 0.3} t1={D("a")} text="22:00" /><Scare t={t} t0={w("a", "seis")} t1={D("a") + 0.2} text="🍔×6 🥤×6 🍟×6" color="#fff" size={80} top={330} /></> },
    b: { bg: ({ t }) => <CasaPrivada t={t} door={kf(t, [w("b", "abre") - 0.3, w("b", "abre")], [0, 1])} />, chars: [{ who: "repartidor", x: 700, y: 1560, facing: -1, acts: [] }, { who: "nino2", x: 390, y: 1560, show: false, acts: [{ t: w("b", "nino"), show: true }, { t: 0, expr: "joy" }] }], sfx: [{ t: w("b", "abre") - 0.3, s: "creak", v: 0.5 }] },
    c: { bg: ({ t }) => <CasaPrivada t={t} door={1} />, chars: [{ who: "repartidor", x: 700, y: 1560, facing: -1, acts: [{ t: 0, pose: "hold", dur: 1.5 }] }, { who: "nino2", x: 390, y: 1560, acts: [{ t: 0, expr: "joy" }, { t: w("c", "recibe"), pose: "hold", dur: 4 }] }] },
    d: { bg: ({ t }) => <CasaPrivada t={t} />, chars: [], overlay: ({ t }) => <Scare t={t} t0={w("d", "pijama")} t1={D("d") + 0.2} text="🦖 LA MISMA PIJAMA" color="#7dff9a" size={90} top={330} /> },
    e: { bg: ({ t }) => <CasaPrivada t={t} />, chars: [{ who: "repartidor", x: 700, y: 1560, facing: -1, acts: [{ t: w("e", "abres"), pose: "hold", dur: 4 }, { t: w("e", "papelito"), expr: "surprise" }] }], sfx: [{ t: w("e", "papelito"), s: "paper", v: 0.6 }] },
    f: { bg: ({ t }) => <CasaPrivada t={t} />, chars: [], overlay: ({ t }) => <Hoja k={kf(t, [0, 0.3], [0, 1])} title="✏️ (letra de crayón)" lines={["No somos seis.", "Soy yo solo.", "Ellos no han salido del sótano desde mayo."]} red={2} /> },
    g: { bg: ({ t }) => <CasaPrivada t={t} inside={t > w("g", "asomas")} />, chars: [{ who: "repartidor", x: 700, y: 1560, facing: -1, acts: [{ t: w("g", "tocas"), pose: "point", dur: 1 }] }], sfx: [{ t: w("g", "tocas"), s: "knock", v: 0.7 }] },
    h: { bg: ({ t }) => <InsideView t={t} />, chars: [{ who: "nino2", x: 760, y: 1560, s: 1.6, acts: [{ t: w("h", "saluda"), pose: "wave", dur: 4 }, { t: 0, expr: "joy" }] }], sfx: [{ t: w("h", "saluda") + 0.5, s: "heartbeat", v: 0.7 }], overlay: ({ t }) => <Scare t={t} t0={w("h", "sotano")} t1={w("h", "nino")} text="🚪 EL SÓTANO" size={100} top={330} /> },
  };
})();
export const s4def: HorrorDef = { id: "s4", audio: T4.audio, scenes: s4, hook: "Cada noche llevo comida para 6… y siempre abre un niño SOLO.", hookScene: "c", hookAt: 1, hookSfx: "doorbell", question: "¿Llamarías a la policía? SÍ o NO 👇" };

/** Vista por la ventana: comedor con 6 lugares (5 platos viejos), la puerta del sótano abierta. */
function InsideView({ t }: { t: number }) {
  return (
    <Svg>
      <rect x={-460} y={0} width={2000} height={1920} fill="#2a2018" />
      <rect x={-460} y={1300} width={2000} height={620} fill="#1a1410" />
      <rect x={-200} y={1160} width={760} height={40} fill="#5a3a22" stroke="#1b1b2f" strokeWidth={6} />
      {Array.from({ length: 6 }).map((_, i) => (
        <g key={i}>
          <ellipse cx={-140 + i * 130} cy={1150} rx={52} ry={16} fill="#e8e4dc" stroke="#1b1b2f" strokeWidth={4} />
          {i < 5 ? <ellipse cx={-140 + i * 130} cy={1138} rx={32} ry={14} fill="#7a5a2a" /> : null}
        </g>
      ))}
      <rect x={880} y={620} width={300} height={680} fill="#050505" stroke="#1b1b2f" strokeWidth={8} />
      <path d="M 880 620 L 960 660 L 960 1260 L 880 1300 Z" fill="#4a3020" />
      <rect x={-460} y={0} width={2000} height={1920} fill="#000010" opacity={0.25 + 0.05 * Math.sin(t * 9)} />
    </Svg>
  );
}

// ================================================================ #5 el vecino de los jueves
const T5 = tools(a5, "s5");
const s5: Record<string, SceneSpec> = (() => {
  const { w, D } = T5;
  return {
    a: { bg: ({ t }) => <Colonia t={t} />, chars: [{ who: "efrain", x: 300, y: 1480, acts: [{ t: w("a", "pastel"), pose: "hold", dur: 3 }, { t: 0, expr: "joy" }] }, { who: "prota", x: 760, y: 1480, facing: -1, acts: [{ t: 0, expr: "joy" }] }] },
    b: { bg: ({ t }) => <Colonia t={t} />, chars: [{ who: "efrain", x: 360, y: 1480, acts: [{ t: 0, talk: 6 }, { t: 0, expr: "joy" }] }, { who: "prota", x: 760, y: 1480, facing: -1, acts: [] }], overlay: ({ t }) => <Scare t={t} t0={w("b", "mil")} t1={D("b") + 0.2} text="$1,000 / SEMANA" color="#7dff4a" size={100} top={330} /> },
    c: { bg: ({ t }) => <Colonia t={t} />, chars: [{ who: "prota", x: 700, y: 1480, facing: -1, acts: [{ t: 0, expr: "joy" }, { t: w("c", "aceptaste"), pose: "point", dur: 1 }] }, { who: "efrain", x: 380, y: 1480, acts: [{ t: 0, expr: "focus" }, { t: w("c", "aceptaste"), pose: "point", dur: 1 }] }] },
    d: { bg: ({ t }) => <Cuarto t={t} />, chars: [], sfx: [{ t: w("d", "sobre"), s: "paper", v: 0.5 }], overlay: ({ t }) => <Scare t={t} t0={w("d", "ocho")} t1={D("d") + 0.2} text={`✉️ $${Math.min(8, 1 + Math.floor(kf(t, [w("d", "ocho"), D("d")], [0, 8])))},000`} color="#7dff4a" size={120} top={330} /> },
    e: { bg: ({ t }) => <Cuarto t={t} glow={0.6} />, chars: [{ who: "prota", x: 360, y: 1700, acts: [{ t: 0, pose: "sit" }, { t: w("e", "grito"), expr: "surprise" }] }], sfx: [{ t: w("e", "carros"), s: "engine", v: 0.25 }, { t: w("e", "puertas"), s: "knock", v: 0.4 }, { t: w("e", "grito"), s: "whistle", v: 0.25 }] },
    f: { bg: ({ t }) => <Cuarto t={t} lightOff={kf(t, [w("f", "luz"), w("f", "luz") + 0.1], [0, 1])} />, chars: [{ who: "prota", x: 360, y: 1700, acts: [{ t: 0, pose: "sit" }, { t: w("f", "luz"), expr: "surprise" }] }], sfx: [{ t: w("f", "luz"), s: "zap", v: 0.5 }] },
    g: { bg: ({ t }) => <Cuarto t={t} lightOff={1} />, chars: [{ who: "prota", x: 360, y: 1700, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "surprise" }] }], overlay: ({ t }) => <Scare t={t} t0={w("g", "nombre")} t1={D("g") + 0.2} text="“…”" color="#ffd0c0" size={140} top={330} /> },
    h: { bg: ({ t }) => <Colonia t={t} night />, chars: [{ who: "efrain", x: 540, y: 1480, acts: [{ t: 0, pose: "hold" }, { t: 0, expr: "focus" }, { t: w("h", "labios"), talk: 2 }] }], overlay: ({ t }) => <Scare t={t} t0={w("h", "semana")} t1={D("h") + 0.2} text={"ESTA SEMANA\nNO HAY SOBRE"} size={110} top={330} /> },
  };
})();
export const s5def: HorrorDef = { id: "s5", audio: T5.audio, scenes: s5, hook: "Mi vecino me paga mil pesos para que NO mire por la ventana los jueves.", hookScene: "h", hookAt: 1, hookSfx: "wind", question: "¿Tú hubieras abierto la cortina? SÍ o NO 👇" };

// ================================================================ #6 la casa del testamento
const T6 = tools(a6, "s6");
const s6: Record<string, SceneSpec> = (() => {
  const { w, D } = T6;
  return {
    a: { bg: ({ t }) => <Cabina t={t} dawn={1} />, chars: [{ who: "trailero", x: 260, y: 1760, acts: [{ t: 0, pose: "sit" }, { t: 0, expr: "joy" }] }], overlay: ({ t }) => <Scare t={t} t0={w("a", "quince")} t1={w("a", "murio")} text="15 DÍAS · 5 DÍAS" color="#f0e8d0" size={90} top={330} /> },
    b: { bg: ({ t }) => <Fiscalia t={t} />, chars: [{ who: "licen", x: 860, y: 1480, facing: -1, acts: [{ t: w("b", "sobre"), pose: "hold", dur: 2 }] }, { who: "mama", x: -60, y: 1480, acts: [] }, { who: "prota", x: 200, y: 1480, acts: [{ t: w("b", "sobre"), expr: "surprise" }] }] },
    c: { bg: ({ t }) => <Fiscalia t={t} />, chars: [], overlay: ({ t }) => <Hoja k={kf(t, [0.1, 0.4], [0, 1])} title="🔑 Calle Pino 22, Culiacán" lines={["", "Perdóname.", "Cuídalos."]} red={2} /> },
    d: { bg: ({ t }) => <Colonia t={t} />, chars: [{ who: "mama", x: 400, y: 1480, acts: [{ t: w("d", "palida"), expr: "surprise" }, { t: w("d", "encierra") - 0.2, walk: -400, dur: 1.4 }] }, { who: "prota", x: 760, y: 1480, facing: -1, acts: [] }] },
    e: { bg: ({ t }) => <Colonia t={t} />, chars: [], overlay: ({ t }) => <Scare t={t} t0={w("e", "igual")} t1={D("e") + 0.2} text="🏠 = 🏠" size={150} top={330} /> },
    f: {
      bg: ({ t }) => <Colonia t={t} />,
      chars: [
        { who: "prota", x: 760, y: 1480, facing: -1, acts: [{ t: w("f", "ninos"), expr: "surprise" }] },
        { who: "gemelo", x: 250, y: 1480, show: false, acts: [{ t: w("f", "ninos") - 0.2, show: true }, { t: 0, expr: "joy" }] },
        { who: "gemelo", x: 410, y: 1480, show: false, acts: [{ t: w("f", "ninos") - 0.2, show: true }, { t: 0, expr: "joy" }] },
      ],
      sfx: [{ t: w("f", "sola"), s: "creak", v: 0.6 }],
    },
    g: { bg: ({ t }) => <Colonia t={t} />, chars: [{ who: "gemelo", x: 250, y: 1480, acts: [{ t: 0, expr: "joy" }] }, { who: "gemelo", x: 410, y: 1480, acts: [{ t: 0, expr: "joy" }] }, { who: "tiarosa", x: 100, y: 1480, show: false, acts: [{ t: w("g", "senora"), show: true }, { t: w("g", "llora"), expr: "sadness" }] }, { who: "prota", x: 760, y: 1480, facing: -1, acts: [{ t: 0, expr: "surprise" }] }], overlay: ({ t }) => <Scare t={t} t0={w("g", "mama", 0)} t1={D("g") + 0.2} text={"LA VERDAD SOBRE\nTU MAMÁ"} size={100} top={330} /> },
  };
})();
export const s6def: HorrorDef = { id: "s6", audio: T6.audio, scenes: s6, hook: "Mi papá murió y me dejó la llave de una casa que NADIE sabía que existía.", hookScene: "f", hookAt: 4, hookSfx: "creak", question: "¿Tú entrarías a la casa? SÍ o NO 👇" };

// ================================================================ #9 la maleta
const T9 = tools(a9, "s9");
const s9: Record<string, SceneSpec> = (() => {
  const { w, D } = T9;
  return {
    a: { bg: ({ t }) => <BodegaObjetos t={t} />, chars: [{ who: "aerop", x: 540, y: 1600, acts: [] }] },
    b: { bg: ({ t }) => <BodegaObjetos t={t} dia29 />, chars: [], overlay: ({ t }) => <Scare t={t} t0={w("b", "destruye") - 0.2} t1={D("b") + 0.2} text="🔥 MAÑANA" size={110} top={330} /> },
    c: { bg: ({ t }) => <Estacionamiento t={t} />, chars: [{ who: "aerop", x: 200, y: 1560, acts: [{ t: w("c", "hija"), expr: "surprise" }] }, { who: "trajeo", x: 760, y: 1560, facing: -1, show: false, acts: [{ t: w("c", "hombre") - 0.2, show: true }, { t: w("c", "sobre"), pose: "hold", dur: 3 }] }], overlay: ({ t }) => <Scare t={t} t0={w("c", "veinte")} t1={D("c") + 0.2} text="💵 $20,000" color="#7dff4a" size={110} top={330} /> },
    d: { bg: ({ t }) => <Estacionamiento t={t} />, chars: [{ who: "trajeo", x: 540, y: 1700, s: 1.25, acts: [{ t: 0, talk: 6 }, { t: 0, expr: "focus" }] }], overlay: ({ t }) => <Scare t={t} t0={w("d", "seis")} t1={w("d", "olvidas")} text="🚪 PUERTA 6 · 05:00" color="#f0e8d0" size={80} top={330} /> },
    e: { bg: ({ t }) => (t < w("e", "cuatro") - 0.3 ? <Cuarto t={t} glow={0.4} /> : <BodegaObjetos t={t} dia29 />), chars: [{ who: "aerop", x: 360, y: 1700, acts: [{ t: 0, pose: "sit" }, { t: w("e", "cuentas"), pose: "hold", dur: 3 }, { t: w("e", "cuatro") - 0.3, move: { x: 540, y: 1600 }, dur: 0.01 }, { t: w("e", "cuatro") - 0.3, pose: "stand" }, { t: w("e", "pesa"), pose: "hold", dur: 3 }] }], overlay: ({ t }) => <Clock t={t} t0={w("e", "cuatro") - 0.3} t1={D("e")} text="04:30 AM" /> },
    f: { bg: ({ t }) => <CintaMaleta t={t} vib={1} call={t > w("f", "llamada") - 0.3 ? "Mi amor ❤️" : undefined} />, chars: [], sfx: [{ t: w("f", "vibrar"), s: "vibrate", v: 0.8 }, { t: w("f", "suena"), s: "notify", v: 0.6 }] },
    g: { bg: ({ t }) => <CintaMaleta t={t} vib={t > w("g", "golpea") ? 0.6 : 0} />, chars: [], sfx: [{ t: w("g", "golpea"), s: "knock", v: 0.8 }, { t: w("g", "golpea") + 0.7, s: "knock", v: 0.7 }], overlay: ({ t }) => <Scare t={t} t0={w("g", "golpea")} t1={D("g") + 0.2} text="TOC… TOC" color="#f0e8d0" size={120} top={330} /> },
  };
})();
export const s9def: HorrorDef = { id: "s9", audio: T9.audio, scenes: s9, hook: "Trabajo en objetos perdidos. Me ofrecieron 20 MIL por PERDER una maleta.", hookScene: "f", hookAt: 1.5, hookSfx: "vibrate", question: "¿Tú abrirías la maleta? SÍ o NO 👇" };

// ================================================================ #10 la casa de los ricos
const T10 = tools(a10, "s10");
const s10: Record<string, SceneSpec> = (() => {
  const { w, D } = T10;
  return {
    a: { bg: ({ t }) => <MansionFuera t={t} />, chars: [{ who: "prota", x: 760, y: 1600, facing: -1, acts: [] }], fx: ({ t }) => <Perro x={380} y={1600} t={t} />, overlay: ({ t }) => <Scare t={t} t0={w("a", "quince")} t1={w("a", "regar")} text="💵 $15,000" color="#7dff4a" size={110} top={330} /> },
    b: {
      bg: ({ t }) => <MansionFuera t={t} />,
      chars: [],
      overlay: ({ t }) => (
        <Full t={t} t0={w("b", "app") - 0.4} t1={D("b") + 0.3}>
          <AbsoluteFill style={{ background: "#0a0c12", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, padding: "260px 30px" }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} style={{ background: "#3a3a3a", border: "3px solid #666", position: "relative", fontFamily: "Courier New", color: "#fff", fontSize: 28, padding: 8 }}>CAM {i + 1}</div>
            ))}
          </AbsoluteFill>
        </Full>
      ),
    },
    c: { bg: ({ t }) => <Cocina t={t} plates={1} />, chars: [{ who: "prota", x: 540, y: 1700, acts: [{ t: w("c", "plato"), expr: "surprise" }, { t: w("c", "revisas"), pose: "hold", dur: 3 }] }], overlay: ({ t }) => <Scare t={t} t0={0.1} t1={1.8} text="DÍA 2" color="#f0e8d0" size={110} top={330} /> },
    d: { bg: ({ t }) => <Cocina t={t} plates={2} fridge={t > w("d", "refri") ? 1 : 0} />, chars: [], overlay: ({ t }) => <Scare t={t} t0={0.1} t1={1.8} text="DÍA 3" color="#f0e8d0" size={110} top={330} /> },
    e: { bg: ({ t }) => <Cocina t={t} plates={2} />, chars: [{ who: "prota", x: 760, y: 1700, facing: -1, acts: [{ t: w("e", "sigues"), walk: -300, dur: 2 }] }], fx: ({ t }) => <Perro x={kf(t, [w("e", "agarra"), w("e", "arriba")], [300, -400])} y={1700} t={t} plate={t > w("e", "agarra")} facing={-1} />, overlay: ({ t }) => <Scare t={t} t0={0.1} t1={1.8} text="DÍA 4" color="#f0e8d0" size={110} top={330} /> },
    f: { bg: ({ t }) => <Recamara t={t} plate={t > w("f", "plato")} />, chars: [{ who: "prota", x: 800, y: 1700, facing: -1, acts: [{ t: w("f", "conoce"), expr: "surprise" }] }], fx: ({ t }) => <Perro x={330} y={1700} t={t} tail={t > w("f", "cola") ? 1 : 0.1} /> },
    g: { bg: ({ t }) => <Recamara t={t} plate />, chars: [{ who: "prota", x: 800, y: 1700, facing: -1, acts: [{ t: w("g", "lucas"), expr: "surprise" }, { t: w("g", "conoces"), pose: "cower", dur: 3 }] }], fx: ({ t }) => <Perro x={330} y={1700} t={t} tail={1} />, overlay: ({ t }) => <Scare t={t} t0={w("g", "nino")} t1={w("g", "conoces")} text="“Buen niño, Lucas.”" color="#ffd0c0" size={80} top={330} /> },
    h: {
      bg: ({ t }) => <Recamara t={t} plate />,
      chars: [{ who: "prota", x: 800, y: 1700, facing: -1, acts: [{ t: w("h", "vibra"), pose: "hold", dur: 6 }, { t: 0, expr: "surprise" }] }],
      fx: ({ t }) => <Perro x={330} y={1700} t={t} tail={1} />,
      sfx: [{ t: w("h", "vibra"), s: "vibrate", v: 0.7 }, { t: w("h", "paris") + 0.5, s: "heartbeat", v: 0.7 }],
      overlay: ({ t }) => <Notif t={t} at={w("h", "todo") - 0.3} title="👨 Sr. de la casa" text="¿Todo bien en la casa? Aquí en París está precioso 🗼" />,
    },
  };
})();
export const s10def: HorrorDef = { id: "s10", audio: T10.audio, scenes: s10, hook: "Cuido la casa de unos ricos en Europa… pero alguien sigue VIVIENDO ahí.", hookScene: "f", hookAt: 3, hookSfx: "creak", question: "¿Tú abrirías el clóset? SÍ o NO 👇" };
