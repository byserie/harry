import type { Expr, Pose } from "./Duran";
import type { PlanetKey } from "./art";

/** Guion visual del video 1. Cada escena tiene el mismo id que en specs/duras1/full.json.
 *  Las palabras (w) son las de la narración: los efectos caen justo cuando se dicen. */
export type FxKey = "puff" | "frost" | "burn" | "squash" | "wind" | "bubbles";
export type Fx = { w: string; n?: number; k: FxKey; v: number };
export type Card = { w: string; n?: number; big: string; small: string };
export type Sfx = { w?: string; n?: number; at?: number; s: string; v?: number };
export type Tm = { a: number; b: number; s?: string; e?: string; label?: string; dead?: boolean };
export type Kind = "teaser" | "earth" | "launch" | "board" | "arrive" | "fact" | "faint" | "death" | "final" | "rank" | "sun" | "hook" | "close";
export type Bg = "marte" | "marteAzul" | "mercurioDia" | "mercurioNoche" | "venus" | "tierra" | "space" | "gas:urano" | "gas:neptuno" | "gas:saturno" | "gas:jupiter";

export type SceneDef = {
  k: Kind;
  p?: PlanetKey;
  bg?: Bg;
  n?: number;
  mode?: "land" | "fall";
  v?: string;
  cards?: Card[];
  fx?: Fx[];
  sfx?: Sfx[];
  tm?: Tm;
  pose?: Pose;
  expr?: Expr;
  exprAt?: { w: string; n?: number; e: Expr }[];
  faintAt?: string;
  deathText?: string;
  fall?: number;
  windBg?: number;
};

export const CHAPTERS: Record<string, { p: PlanetKey; bg: Bg; order: string[] }> = {
  ma: { p: "marte", bg: "marte", order: ["ma_arrive", "ma_pressure", "ma_cold", "ma_air", "ma_faint", "ma_death", "ma_final"] },
  me: { p: "mercurio", bg: "mercurioDia", order: ["me_arrive", "me_day", "me_night", "me_trick", "me_faint", "me_death", "me_final"] },
  un: { p: "urano", bg: "gas:urano", order: ["un_arrive", "un_air", "un_cold", "un_wind", "un_faint", "un_death", "un_final"] },
  sa: { p: "saturno", bg: "gas:saturno", order: ["sa_arrive", "sa_sink", "sa_storm", "sa_faint", "sa_death", "sa_final"] },
  ju: { p: "jupiter", bg: "gas:jupiter", order: ["ju_arrive", "ju_rad", "ju_grav", "ju_spot", "ju_faint", "ju_death", "ju_final"] },
  ve: { p: "venus", bg: "venus", order: ["ve_arrive", "ve_heat", "ve_pressure", "ve_death", "ve_venera", "ve_final"] },
};

export const SHORT_BG: Record<string, Bg> = {
  marte: "marte", mercurio: "mercurioDia", urano: "gas:neptuno", saturno: "gas:saturno", jupiter: "gas:jupiter", venus: "venus", ranking: "space",
};

export const SCENES: Record<string, SceneDef> = {
  i_hook: { k: "teaser", sfx: [{ at: 0.1, s: "whoosh", v: 0.5 }] },
  i_duran: {
    k: "earth",
    cards: [{ w: "traje", big: "SIN TRAJE", small: "" }, { w: "oxigeno", big: "SIN OXÍGENO", small: "" }],
    sfx: [{ w: "brunito", s: "pop", v: 0.5 }, { w: "traje", s: "pop" }, { w: "oxigeno", s: "pop" }, { w: "cronometro", s: "duras/tick", v: 0.8 }],
  },
  i_launch: { k: "launch", sfx: [{ at: 0.2, s: "duras/rocket", v: 0.7 }, { w: "peor", n: 1, s: "boom", v: 0.5 }, { w: "durarias", s: "pop" }] },
  i_board: { k: "board", sfx: [{ w: "primera", s: "chime", v: 0.5 }] },

  // ---------------------------------------------------------------- MARTE
  ma_arrive: { k: "arrive", p: "marte", bg: "marte", n: 1, mode: "land", tm: { a: 0, b: 2, s: "larga" }, exprAt: [{ w: "larga", e: "talk" }, { w: "revienta", e: "shocked" }] },
  ma_pressure: {
    k: "fact", p: "marte", tm: { a: 2, b: 7 },
    cards: [{ w: "presion", big: "0,6 %", small: "de la presión de la Tierra" }],
    fx: [{ w: "saliva", k: "bubbles", v: 1 }, { w: "hinchas", k: "puff", v: 1 }],
    exprAt: [{ w: "saliva", e: "shocked" }, { w: "sangre", e: "neutral" }, { w: "hinchas", e: "scared" }],
    sfx: [{ w: "saliva", s: "duras/bubble", v: 0.8 }, { w: "hinchas", s: "pop", v: 0.7 }],
  },
  ma_cold: {
    k: "fact", p: "marte", tm: { a: 7, b: 10 },
    cards: [{ w: "sesenta", big: "−60 °C", small: "temperatura media" }],
    fx: [{ w: "frio", k: "frost", v: 0.7 }], exprAt: [{ w: "frio", e: "cold" }], sfx: [{ w: "frio", s: "duras/freeze", v: 0.7 }],
  },
  ma_air: {
    k: "fact", p: "marte", tm: { a: 10, b: 14 },
    cards: [{ w: "noventa", big: "95 % CO₂", small: "dióxido de carbono" }],
    exprAt: [{ w: "respirar", e: "scared" }, { w: "vacio", e: "shocked" }],
  },
  ma_faint: { k: "faint", p: "marte", tm: { a: 14, b: 15, e: "desmay", label: "DESMAYO" }, faintAt: "desmay" },
  ma_death: { k: "death", p: "marte", tm: { a: 15, b: 120, dead: true }, deathText: "≈ 2 MINUTOS" },
  ma_final: { k: "final", p: "marte", v: "sunset", bg: "marteAzul", tm: { a: 120, b: 120, dead: true }, cards: [{ w: "azules", big: "ATARDECER AZUL", small: "el polvo dispersa la luz azul" }] },

  // ---------------------------------------------------------------- MERCURIO
  me_arrive: { k: "arrive", p: "mercurio", bg: "mercurioDia", n: 2, mode: "land", tm: { a: 0, b: 2, s: "aire" }, exprAt: [{ w: "vacio", e: "scared" }] },
  me_day: {
    k: "fact", p: "mercurio", bg: "mercurioDia", tm: { a: 2, b: 6 },
    cards: [{ w: "cuatrocientos", big: "430 °C", small: "el suelo, de día" }, { w: "siete", big: "×7", small: "más fuerte que en la Tierra" }],
    fx: [{ w: "cuatrocientos", k: "burn", v: 0.6 }], exprAt: [{ w: "cuatrocientos", e: "pain" }], sfx: [{ w: "zapatillas", s: "duras/sizzle", v: 0.8 }, { w: "cuatrocientos", s: "fire", v: 0.4 }],
  },
  me_night: {
    k: "fact", p: "mercurio", bg: "mercurioNoche", tm: { a: 6, b: 10 },
    cards: [{ w: "ciento", big: "−180 °C", small: "de noche" }, { w: "tres", big: "≈ 3 MESES", small: "dura una noche" }],
    fx: [{ w: "noche", k: "burn", v: 0.15 }, { w: "ciento", k: "frost", v: 0.55 }], exprAt: [{ w: "mala", e: "scared" }, { w: "ciento", e: "cold" }], sfx: [{ w: "ciento", s: "duras/freeze", v: 0.6 }],
  },
  me_trick: {
    k: "fact", p: "mercurio", bg: "mercurioNoche", v: "thermos", tm: { a: 10, b: 13 },
    cards: [{ w: "termo", big: "VACÍO = TERMO", small: "no hay aire que te robe el calor" }],
    fx: [{ w: "curioso", k: "frost", v: 0.25 }], exprAt: [{ w: "curioso", e: "smug" }, { w: "mata", e: "scared" }],
  },
  me_faint: { k: "faint", p: "mercurio", bg: "mercurioNoche", tm: { a: 13, b: 15, e: "desmayo", label: "DESMAYO" }, faintAt: "desmayo" },
  me_death: { k: "death", p: "mercurio", bg: "mercurioDia", tm: { a: 15, b: 90, dead: true }, deathText: "≈ 1:30" },
  me_final: { k: "final", p: "mercurio", v: "ice", bg: "mercurioNoche", tm: { a: 90, b: 90, dead: true }, cards: [{ w: "hielo", big: "HIELO", small: "en cráteres siempre a la sombra" }] },

  // ---------------------------------------------------------------- URANO Y NEPTUNO
  un_arrive: { k: "arrive", p: "urano", bg: "gas:urano", n: 3, mode: "fall", tm: { a: 0, b: 2, s: "cae" }, exprAt: [{ w: "suelo", e: "shocked" }, { w: "cae", e: "scared" }] },
  un_air: {
    k: "fact", p: "urano", bg: "gas:urano", fall: 0.35, tm: { a: 2, b: 5 },
    cards: [{ w: "hidrogeno", big: "H₂ + He", small: "hidrógeno y helio" }, { w: "oxigeno", big: "O₂: 0 %", small: "nada de oxígeno" }],
    exprAt: [{ w: "oxigeno", e: "scared" }],
  },
  un_cold: {
    k: "fact", p: "urano", bg: "gas:urano", fall: 0.2, tm: { a: 5, b: 7 },
    cards: [{ w: "doscientos", big: "−200 °C", small: "en las nubes" }, { w: "veinticuatro", big: "−224 °C", small: "récord medido en Urano" }],
    fx: [{ w: "frio", k: "frost", v: 0.9 }], exprAt: [{ w: "frio", e: "cold" }], sfx: [{ w: "frio", s: "duras/freeze", v: 0.7 }],
  },
  un_wind: {
    k: "fact", p: "neptuno", bg: "gas:neptuno", windBg: 1, tm: { a: 7, b: 9 }, pose: "flail",
    cards: [{ w: "novecientos", big: "900 km/h", small: "vientos en Urano" }, { w: "dos", big: "+2.000 km/h", small: "vientos en Neptuno" }],
    fx: [{ w: "viento", k: "wind", v: 1 }], exprAt: [{ w: "viento", e: "scared" }], sfx: [{ w: "viento", s: "wind", v: 0.7 }, { w: "dos", s: "whoosh", v: 0.6 }],
  },
  un_faint: { k: "faint", p: "neptuno", bg: "gas:neptuno", tm: { a: 9, b: 10, e: "desmayo", label: "DESMAYO" }, faintAt: "desmayo", fx: [{ w: "respirar", k: "wind", v: 0.2 }] },
  un_death: { k: "death", p: "neptuno", bg: "gas:neptuno", tm: { a: 10, b: 60, dead: true }, deathText: "≈ 1 MINUTO" },
  un_final: {
    k: "final", p: "urano", v: "tilt", bg: "space", tm: { a: 60, b: 60, dead: true },
    cards: [{ w: "acostado", big: "98°", small: "de inclinación" }, { w: "cuarenta", big: "42 AÑOS", small: "de día en cada polo" }],
  },

  // ---------------------------------------------------------------- SATURNO
  sa_arrive: { k: "arrive", p: "saturno", bg: "gas:saturno", n: 4, mode: "fall", v: "tub", tm: { a: 0, b: 1, s: "flotaria" }, sfx: [{ w: "banera", s: "splash", v: 0.6 }] },
  sa_sink: {
    k: "fact", p: "saturno", bg: "gas:saturno", fall: 0.5, windBg: 0.4, tm: { a: 1, b: 5 },
    cards: [{ w: "ciento", big: "−140 °C", small: "en las nubes" }, { w: "mil", big: "1.800 km/h", small: "vientos" }],
    fx: [{ w: "ciento", k: "frost", v: 0.6 }, { w: "vientos", k: "wind", v: 0.7 }], exprAt: [{ w: "hundis", e: "scared" }, { w: "ciento", e: "cold" }], sfx: [{ w: "vientos", s: "wind", v: 0.6 }],
  },
  sa_storm: {
    k: "fact", p: "saturno", bg: "gas:saturno", v: "lightning", tm: { a: 5, b: 8 },
    cards: [{ w: "miles", big: "×10.000", small: "rayos más potentes que en la Tierra" }],
    exprAt: [{ w: "rayos", e: "shocked" }], sfx: [{ w: "tormentas", s: "thunder", v: 0.6 }, { w: "rayos", s: "zap", v: 0.6 }],
  },
  sa_faint: { k: "faint", p: "saturno", bg: "gas:saturno", tm: { a: 8, b: 10, e: "desmayo", label: "DESMAYO" }, faintAt: "desmayo", fx: [{ w: "oxigeno", k: "wind", v: 0.2 }] },
  sa_death: { k: "death", p: "saturno", bg: "gas:saturno", tm: { a: 10, b: 50, dead: true }, deathText: "≈ 50 SEGUNDOS" },
  sa_final: {
    k: "final", p: "saturno", v: "diamonds", bg: "gas:saturno", tm: { a: 50, b: 50, dead: true },
    cards: [{ w: "diamantes", big: "LLUVIA DE DIAMANTES", small: "hipótesis científica" }], sfx: [{ w: "lluvia", s: "sparkle", v: 0.6 }],
  },

  // ---------------------------------------------------------------- JÚPITER
  ju_arrive: { k: "arrive", p: "jupiter", bg: "gas:jupiter", n: 5, mode: "fall", tm: { a: 0, b: 1, s: "tierras" }, cards: [{ w: "mil", big: "+1.000", small: "Tierras entran adentro" }], sfx: [{ w: "mil", s: "pop" }] },
  ju_rad: {
    k: "fact", p: "jupiter", bg: "space", v: "radiation", tm: { a: 1, b: 4 },
    cards: [{ w: "radiacion", big: "RADIACIÓN", small: "la más intensa de los planetas" }],
    fx: [{ w: "radiacion", k: "burn", v: 0.25 }], exprAt: [{ w: "radiacion", e: "shocked" }], sfx: [{ w: "radiacion", s: "static", v: 0.5 }],
  },
  ju_grav: {
    k: "fact", p: "jupiter", bg: "gas:jupiter", tm: { a: 4, b: 6 },
    cards: [{ w: "gravedad", big: "×2,5", small: "la gravedad de la Tierra" }],
    fx: [{ w: "gravedad", k: "squash", v: 0.8 }], exprAt: [{ w: "gravedad", e: "pain" }], sfx: [{ w: "gravedad", s: "boom", v: 0.6 }],
  },
  ju_spot: {
    k: "fact", p: "jupiter", bg: "gas:jupiter", v: "spot", tm: { a: 6, b: 8 },
    cards: [{ w: "tormenta", big: "MÁS GRANDE QUE LA TIERRA", small: "la Gran Mancha Roja" }, { w: "seiscientos", big: "+600 km/h", small: "vientos" }],
    fx: [{ w: "mancha", k: "squash", v: 0.3 }, { w: "vientos", k: "wind", v: 0.8 }], exprAt: [{ w: "mancha", e: "shocked" }], sfx: [{ w: "vientos", s: "wind", v: 0.6 }],
  },
  ju_faint: { k: "faint", p: "jupiter", bg: "gas:jupiter", tm: { a: 8, b: 10, e: "desmayo", label: "DESMAYO" }, faintAt: "desmayo", fx: [{ w: "hidrogeno", k: "wind", v: 0.1 }] },
  ju_death: { k: "death", p: "jupiter", bg: "gas:jupiter", tm: { a: 10, b: 40, dead: true }, deathText: "≈ 40 SEGUNDOS" },
  ju_final: {
    k: "final", p: "jupiter", v: "spotShrink", bg: "space", tm: { a: 40, b: 40, dead: true },
    cards: [{ w: "doscientos", big: "≈ 200 AÑOS", small: "girando sin parar" }, { w: "achicando", big: "SE ACHICA", small: "cada año un poco más" }],
  },

  // ---------------------------------------------------------------- VENUS
  ve_arrive: {
    k: "arrive", p: "venus", bg: "venus", n: 6, mode: "land", v: "worst", tm: { a: 0, b: 0.4, s: "acido" },
    cards: [{ w: "acido", big: "ÁCIDO SULFÚRICO", small: "así son sus nubes" }], exprAt: [{ w: "acido", e: "scared" }], sfx: [{ w: "acido", s: "duras/sizzle", v: 0.6 }],
  },
  ve_heat: {
    k: "fact", p: "venus", bg: "venus", tm: { a: 0.4, b: 1.5 },
    cards: [{ w: "cuatrocientos", big: "465 °C", small: "en la superficie" }, { w: "invernadero", big: "INVERNADERO", small: "más caliente que Mercurio" }],
    fx: [{ w: "cuatrocientos", k: "burn", v: 1 }], exprAt: [{ w: "cuatrocientos", e: "pain" }], sfx: [{ w: "cuatrocientos", s: "duras/sizzle", v: 0.8 }, { w: "cuatrocientos", s: "fire", v: 0.5 }],
  },
  ve_pressure: {
    k: "fact", p: "venus", bg: "venus", tm: { a: 1.5, b: 2.6 },
    cards: [{ w: "novecientos", big: "900 m", small: "bajo el mar: misma presión" }],
    fx: [{ w: "aplasta", k: "squash", v: 1 }], exprAt: [{ w: "aplasta", e: "pain" }], sfx: [{ w: "aplasta", s: "crash", v: 0.6 }],
  },
  ve_death: { k: "death", p: "venus", bg: "venus", tm: { a: 2.6, b: 3, e: "segundos", dead: true, label: "SEGUNDOS" }, deathText: "SEGUNDOS", sfx: [{ w: "ay", s: "pop", v: 0.6 }] },
  ve_venera: { k: "final", p: "venus", v: "venera", bg: "venus", tm: { a: 3, b: 3, dead: true, label: "SEGUNDOS" }, cards: [{ w: "ciento", big: "127 MIN", small: "Venera 13 (1982), blindada" }], sfx: [{ w: "record", s: "fanfare", v: 0.4 }] },
  ve_final: {
    k: "final", p: "venus", v: "dayyear", bg: "space",
    cards: [{ w: "dia", big: "1 DÍA > 1 AÑO", small: "243 días contra 225" }, { w: "oeste", big: "SALE POR EL OESTE", small: "el Sol, en Venus" }],
  },

  // ---------------------------------------------------------------- CIERRE
  c_rank: { k: "rank" },
  c_note: { k: "rank", v: "note", cards: [{ w: "aire", big: "LA FALTA DE AIRE", small: "el asesino principal" }, { w: "estimados", big: "TIEMPOS ESTIMADOS", small: "el ranking de sufrimiento, real" }] },
  c_hook: { k: "sun", sfx: [{ w: "sol", s: "boom", v: 0.5 }, { w: "suscribite", s: "pop" }] },

  // ---------------------------------------------------------------- SHORTS
  s_hook: { k: "hook", sfx: [{ at: 0.05, s: "boom", v: 0.6 }] },
  s_close: { k: "close", sfx: [{ at: 0.1, s: "duras/ghost", v: 0.5 }] },
};

export const RANK = [
  { p: "marte" as PlanetKey, name: "MARTE", t: "≈ 2:00", v: 120, w: "marte" },
  { p: "mercurio" as PlanetKey, name: "MERCURIO", t: "≈ 1:30", v: 90, w: "mercurio" },
  { p: "urano" as PlanetKey, name: "URANO Y NEPTUNO", t: "≈ 1:00", v: 60, w: "urano" },
  { p: "saturno" as PlanetKey, name: "SATURNO", t: "≈ 0:50", v: 50, w: "saturno" },
  { p: "jupiter" as PlanetKey, name: "JÚPITER", t: "≈ 0:40", v: 40, w: "jupiter" },
  { p: "venus" as PlanetKey, name: "VENUS", t: "SEGUNDOS", v: 3, w: "venus" },
];
