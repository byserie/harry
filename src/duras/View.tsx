import React from "react";
import { AbsoluteFill, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { Duran, DuranProps, Expr, Pose } from "./Duran";
import { Hero } from "./Hero";

/** Voz del cuadro actual: apertura de boca (talk) y energía promedio (act). */
const MouthCtx = React.createContext({ talk: 0, act: 0 });

/** Brunito vivo (Hero, con lip-sync y gestos) o su fantasma. */
const Char: React.FC<DuranProps> = (p) => {
  const m = React.useContext(MouthCtx);
  return p.ghost ? <Duran {...p} /> : <Hero talk={m.talk} act={m.act} {...p} />;
};
import { GasBG, INK, PL, PlanetDisc, PlanetKey, Rocket, Space, SurfaceBG, Vignette } from "./art";
import { P3, Planets3D } from "./Planets3D";
import { BigText, Captions, clamp, DataCard, ease, Timer, TimerState, Word } from "./hud";
import { Bg, CHAPTERS, FxKey, RANK, SceneDef, SCENES, SHORT_BG } from "./scenes";

export type DAudio = {
  fps: number;
  durationInFrames: number;
  scenes: { id: string; from: number; dur: number }[];
  words: Word[];
  /** Apertura de boca por cuadro, una cifra 0-9 (sale de la energía de la voz). */
  mouth?: string;
};

type Ctx = { audio: DAudio; vert: boolean; W: number; H: number; short?: string };

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");

/** Segundo (dentro de la escena) en que se dice una palabra. null si no está. */
export const wordAt = (audio: DAudio, id: string, word: string, nth = 0): number | null => {
  const sc = audio.scenes.find((s) => s.id === id);
  if (!sc) return null;
  const st = sc.from / audio.fps;
  const en = (sc.from + sc.dur) / audio.fps;
  const tg = norm(word);
  const hits = audio.words.filter((w) => w.start >= st - 0.01 && w.start < en && norm(w.text).startsWith(tg));
  const h = hits[nth] ?? hits[0];
  return h ? h.start - st : null;
};

const lay = (vert: boolean, W: number, H: number) =>
  vert
    ? { dx: W / 2, dy: H * 0.87, ds: 0.98, cx: W / 2, cy: H * 0.25, cw: W * 0.86, tx: W / 2, ty: H * 0.065, rx: W * 0.8, rs: 0.75 }
    : { dx: W * 0.32, dy: H * 0.9, ds: 0.92, cx: W * 0.71, cy: H * 0.43, cw: 780, tx: W - 250, ty: 92, rx: W * 0.32 + 420, rs: 0.95 };

type L = ReturnType<typeof lay>;


const fxState = (id: string, t: number, at: (w: string, n?: number) => number) => {
  const st: Record<FxKey, number> = { puff: 0, frost: 0, burn: 0, squash: 0, wind: 0, bubbles: 0 };
  const ch = CHAPTERS[id.split("_")[0]];
  if (ch) {
    for (const sid of ch.order) {
      if (sid === id) break;
      for (const f of SCENES[sid]?.fx ?? []) st[f.k] = f.v;
    }
  }
  for (const f of SCENES[id]?.fx ?? []) {
    const k = ease((t - at(f.w, f.n)) / 0.6);
    st[f.k] = st[f.k] + (f.v - st[f.k]) * k;
  }
  return st;
};

const exprAt = (d: SceneDef, t: number, at: (w: string, n?: number) => number, base: Expr): Expr => {
  let e = d.expr ?? base;
  for (const x of d.exprAt ?? []) if (t >= at(x.w, x.n)) e = x.e;
  return e;
};

const BG: React.FC<{ bg: Bg; W: number; H: number; t: number; fall?: number; wind?: number }> = ({ bg, W, H, t, fall = 0, wind = 0 }) => {
  if (bg === "space") return <Space W={W} H={H} t={t} drift={20} />;
  if (bg.startsWith("gas:")) return <GasBG W={W} H={H} t={t} k={bg.slice(4) as PlanetKey} fall={fall} wind={wind} />;
  return <SurfaceBG W={W} H={H} t={t} k={bg as never} horizon={0.66} />;
};

/** Capa de dibujo. Con `p3`, los planetas se dibujan en 3D (three.js) entre `under` (fondo) y `children`. */
const Svg: React.FC<{ W: number; H: number; children?: React.ReactNode; z?: number; fx?: number; fy?: number; shake?: number; t?: number; under?: React.ReactNode; p3?: P3[] }> = ({ W, H, children, z = 1, fx, fy, shake = 0, t = 0, under, p3 }) => {
  const ox = fx ?? W / 2;
  const oy = fy ?? H / 2;
  // temblor + cámara en mano muy suave (siempre viva)
  const sx = (shake ? Math.sin(t * 70) * 12 * shake : 0) + Math.sin(t * 0.43) * 5 + Math.sin(t * 1.1) * 1.5;
  const sy = (shake ? Math.cos(t * 55) * 9 * shake : 0) + Math.cos(t * 0.37) * 4;
  const tr = `translate(${ox + sx} ${oy + sy}) scale(${z * 1.012}) translate(${-ox} ${-oy})`;
  const layer = (c: React.ReactNode) => (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
      <g transform={tr}>{c}</g>
    </svg>
  );
  return (
    <>
      {under && layer(under)}
      {p3 && p3.length > 0 && (
        <div style={{ position: "absolute", inset: 0, transform: `translate(${sx}px, ${sy}px)` }}>
          <Planets3D W={W} H={H} t={t} planets={p3} z={z} fx={ox} fy={oy} />
        </div>
      )}
      {children && layer(children)}
    </>
  );
};

/** Cartel con dato: muestra el último que ya apareció. */
const Cards: React.FC<{ d: SceneDef; t: number; at: (w: string, n?: number) => number; l: L; p: PlanetKey }> = ({ d, t, at, l, p }) => {
  const cards = d.cards ?? [];
  if (!cards.length) return null;
  const pl = PL[p];
  return (
    <>
      {cards.map((c, i) => {
        const t0 = at(c.w, c.n);
        const next = cards[i + 1] ? at(cards[i + 1].w, cards[i + 1].n) : 1e9;
        return (
          <DataCard key={i} big={c.big} small={c.small} k={(t - t0) / 0.9} out={(t - next) / 0.25} color={pl.c} dark={pl.d} x={l.cx} y={l.cy} w={l.cw} rot={i % 2 ? 2 : -2} />
        );
      })}
    </>
  );
};

/* ================================================================== escenas */
type SP = { id: string; d: SceneDef; t: number; dur: number; ctx: Ctx; l: L; at: (w: string, n?: number, fb?: number) => number };

const planetOf = (id: string, d: SceneDef, short?: string): PlanetKey => d.p ?? CHAPTERS[id.split("_")[0]]?.p ?? ((short && short !== "ranking" ? short : "marte") as PlanetKey);

const DuranFx: React.FC<{ sp: SP; base?: Expr; pose?: Pose; x?: number; y?: number; rot?: number; float?: boolean; s?: number }> = ({ sp, base = "neutral", pose, x, y, rot = 0, float, s }) => {
  const { id, d, t, l, at } = sp;
  const f = fxState(id, t, at);
  const e = exprAt(d, t, at, base);
  const fl = float ? Math.sin(t * 1.6) * 18 : 0;
  return (
    <Char
      t={t}
      x={x ?? l.dx}
      y={(y ?? l.dy) + fl - (float ? 60 : 0)}
      s={s ?? l.ds}
      expr={e}
      pose={pose ?? d.pose ?? (e === "scared" || e === "shocked" ? "arms" : e === "cold" ? "hug" : "idle")}
      puff={f.puff}
      frost={f.frost}
      burn={f.burn}
      squash={f.squash}
      wind={f.wind}
      bubbles={f.bubbles}
      rot={rot + (float ? Math.sin(t * 0.9) * 7 : 0)}
      shadow={!float}
    />
  );
};

const isGas = (bg: Bg) => bg.startsWith("gas:");

const Fact: React.FC<{ sp: SP }> = ({ sp }) => {
  const { id, d, t, dur, ctx, l, at } = sp;
  const { W, H } = ctx;
  const ch = CHAPTERS[id.split("_")[0]];
  const bg = d.bg ?? ch.bg;
  const p = planetOf(id, d, ctx.short);
  const z = 1 + 0.05 * ease(t / dur);
  const flash = d.v === "lightning" ? Math.max(0, Math.sin(t * 3.1) > 0.97 ? 1 : 0, (t % 2.3) < 0.08 ? 1 : 0) : 0;
  return (
    <AbsoluteFill>
      <Svg
        W={W}
        H={H}
        t={t}
        z={z}
        fx={l.dx}
        fy={l.dy - 300}
        under={<BG bg={bg} W={W} H={H} t={t} fall={d.fall} wind={d.windBg} />}
        p3={d.v === "radiation" ? [{ k: "jupiter", x: ctx.vert ? W * 0.5 : W * 0.78, y: ctx.vert ? H * 1.02 : H * 0.95, r: ctx.vert ? 520 : 600, spin: 0.2 }] : undefined}
      >
        {d.v === "radiation" && (
          <g>
            {[0, 1, 2].map((i) => (
              <ellipse key={i} cx={ctx.vert ? W * 0.5 : W * 0.78} cy={ctx.vert ? H * 1.02 : H * 0.95} rx={(ctx.vert ? 700 : 820) + i * 130} ry={(ctx.vert ? 200 : 230) + i * 40} fill="none" stroke={i === 1 ? "#b6ff3b" : "#c77dff"} strokeWidth={26 - i * 6} opacity={0.35 + 0.25 * Math.sin(t * 6 + i)} />
            ))}
            {Array.from({ length: 30 }).map((_, i) => {
              const ph = (t * 0.7 + random(`rp${i}`)) % 1;
              return <circle key={i} cx={random(`rx${i}`) * W} cy={H - ph * H} r={5} fill="#b6ff3b" opacity={1 - ph} />;
            })}
          </g>
        )}
        {d.v === "spot" && (
          <g transform={`translate(${ctx.vert ? W * 0.5 : W * 0.72} ${ctx.vert ? H * 0.46 : H * 0.4})`}>
            <ellipse rx={ctx.vert ? 470 : 560} ry={ctx.vert ? 290 : 330} fill="#c4462b" stroke="#8c2a17" strokeWidth={14} />
            {[0.8, 0.6, 0.4].map((k, i) => (
              <ellipse key={i} rx={(ctx.vert ? 470 : 560) * k} ry={(ctx.vert ? 290 : 330) * k} fill="none" stroke="#e8735a" strokeWidth={10} strokeDasharray="120 60" transform={`rotate(${t * (40 + i * 25)})`} opacity={0.8} />
            ))}
            <g opacity={clamp((t - at("tierra", 0, 0.5)) / 0.5)}>
              <PlanetDisc k="tierra" x={0} y={0} r={ctx.vert ? 150 : 175} t={t} />
            </g>
          </g>
        )}
        {d.v === "lightning" &&
          [0, 1].map((i) => {
            const on = ((t + i * 1.1) % 2.3) < 0.18;
            if (!on) return null;
            const x0 = W * (0.15 + 0.6 * random(`lb${Math.floor((t + i * 1.1) / 2.3)}${i}`));
            return <path key={i} d={`M ${x0} 0 l -60 ${H * 0.2} l 70 0 l -90 ${H * 0.25} l 70 0 l -110 ${H * 0.25}`} stroke="#fffbd0" strokeWidth={14} fill="none" strokeLinejoin="round" />;
          })}
        <DuranFx sp={sp} float={isGas(bg) || bg === "space"} />
        <Vignette W={W} H={H} />
      </Svg>
      {flash > 0 && <AbsoluteFill style={{ background: "#fffbe0", opacity: 0.55 }} />}
      <Cards d={d} t={t} at={at} l={l} p={p} />
    </AbsoluteFill>
  );
};

const Arrive: React.FC<{ sp: SP }> = ({ sp }) => {
  const { id, d, t, ctx, l, at } = sp;
  const { W, H, vert } = ctx;
  const p = planetOf(id, d, ctx.short);
  const bg = d.bg ?? CHAPTERS[id.split("_")[0]].bg;
  const CARD = 2.3;
  const short = !!ctx.short;
  const cardT = short ? -1 : CARD;
  if (t < cardT) {
    const k = ease(t / 0.6);
    const two = id === "un_arrive";
    const worst = d.v === "worst";
    const r = Math.min(W, H) * (vert ? 0.28 : 0.27) * (0.8 + 0.2 * k);
    return (
      <AbsoluteFill>
        <Svg
          W={W}
          H={H}
          shake={worst ? 0.4 * (1 - clamp(t / 1.2)) : 0}
          t={t}
          under={<Space W={W} H={H} t={t} tint={worst ? "#3a0d0d" : "#1a1f4a"} drift={60} />}
          p3={
            two
              ? [
                  { k: "urano", x: W / 2 - r * (vert ? 0.55 : 1.1), y: H * (vert ? 0.4 : 0.45), r: r * 0.6, glow: 1 },
                  { k: "neptuno", x: W / 2 + r * (vert ? 0.55 : 1.1), y: H * (vert ? 0.56 : 0.45), r: r * 0.75, glow: 1 },
                ]
              : [{ k: p, x: W / 2, y: H * 0.45, r: p === "saturno" ? r * 0.7 : r, glow: 1 + 0.3 * Math.sin(t * 4), spin: 0.5 }]
          }
        />
        <BigText text={worst ? "EL PEOR" : `PARADA ${d.n}`} k={t / 0.5} x={W / 2} y={H * (vert ? 0.17 : 0.12)} size={worst ? 86 : 58} color={worst ? "#ff4d4d" : "#fff"} />
        <BigText text={two ? "URANO Y NEPTUNO" : PL[p].name} k={(t - 0.25) / 0.5} x={W / 2} y={H * (vert ? 0.76 : 0.84)} size={vert ? 120 : 130} color={PL[p].c} w={W * 0.95} />
      </AbsoluteFill>
    );
  }
  const u = t - Math.max(0, cardT);
  const flash = short ? 0 : 1 - clamp(u / 0.35);
  // Saturno en una bañera gigante
  if (d.v === "tub") {
    const b0 = at("banera", 0, 0.5) - 0.3;
    const b1 = at("flotaria", 0, 0.8) + 1.1;
    if (t > b0 && t < b1) {
      const k = ease((t - b0) / 0.5);
      return (
        <AbsoluteFill>
          <Svg W={W} H={H}>
            <Space W={W} H={H} t={t} />
            <g transform={`translate(${W / 2} ${H * 0.62}) scale(${(vert ? 0.75 : 1) * (0.7 + 0.3 * k)})`}>
              <rect x={-560} y={-60} width={1120} height={60} rx={30} fill="#7fd1ff" />
              <PlanetDisc k="saturno" x={0} y={-90 + Math.sin(t * 2) * 12} r={170} t={t} />
              <path d="M -600 -40 L 600 -40 L 540 220 Q 520 290 440 290 L -440 290 Q -520 290 -540 220 Z" fill="#f6f8fc" stroke={INK} strokeWidth={12} />
              <rect x={-620} y={-60} width={1240} height={44} rx={22} fill="#e3e8f2" stroke={INK} strokeWidth={10} />
              <path d="M -470 290 l -30 70 M 470 290 l 30 70" stroke={INK} strokeWidth={22} strokeLinecap="round" />
            </g>
          </Svg>
        </AbsoluteFill>
      );
    }
  }
  if (d.mode === "fall") {
    const k = clamp(u / 2.5);
    const fall = 1 - 0.6 * k;
    const rot = (1 - k) * u * 260 + k * 0;
    return (
      <AbsoluteFill>
        <Svg W={W} H={H}>
          <BG bg={bg} W={W} H={H} t={t} fall={fall} />
          <Rocket x={W * 0.75 + u * 60} y={H * 0.25 - u * 500} s={0.6} t={t} fire={1} pilot={false} />
          <DuranFx sp={sp} base="scared" pose="flail" x={l.dx + (vert ? 0 : 120)} y={l.dy - 120 - (1 - ease(u / 1.2)) * H * 0.6} rot={rot} float />
          <Vignette W={W} H={H} />
        </Svg>
        {flash > 0 && <AbsoluteFill style={{ background: "#fff", opacity: flash }} />}
        <Cards d={d} t={t} at={at} l={l} p={p} />
      </AbsoluteFill>
    );
  }
  // aterrizaje
  const land = ease(u / 1.6);
  const ry = l.dy - (1 - land) * H * 1.1;
  const door = clamp((u - 1.9) / 0.4);
  const walkK = clamp((u - 2.3) / 1.2);
  const dx = l.rx + (l.dx - l.rx) * walkK;
  const out = u > 2.3;
  const breath = at("larga", 0, 99);
  const bk = t > breath ? clamp((t - breath) / 1.2) : 0;
  return (
    <AbsoluteFill>
      <Svg W={W} H={H} shake={u > 1.5 && u < 1.9 ? 0.6 : 0} t={t}>
        <BG bg={bg} W={W} H={H} t={t} />
        <Rocket x={l.rx} y={ry} s={l.rs} t={t} fire={u < 1.7 ? 1 : 0} door={door} pilot={!out} />
        {u > 1.55 && u < 3 &&
          [0, 1, 2, 3, 4].map((i) => {
            const k2 = clamp((u - 1.55) / 1.4);
            return <circle key={i} cx={l.rx + (i - 2) * 90 * (0.6 + k2)} cy={l.dy - 20 - k2 * 40} r={40 + 50 * k2} fill="#e8d2b8" opacity={(1 - k2) * 0.8} />;
          })}
        {out && <DuranFx sp={sp} x={dx} />}
        {bk > 0 && bk < 1 && <ellipse cx={dx + 70 + bk * 120} cy={l.dy - 390 * l.ds} rx={30 + bk * 60} ry={18 + bk * 30} fill="#fff" opacity={0.7 * (1 - bk)} />}
        <Vignette W={W} H={H} />
      </Svg>
      {flash > 0 && <AbsoluteFill style={{ background: "#fff", opacity: flash }} />}
      <Cards d={d} t={t} at={at} l={l} p={p} />
    </AbsoluteFill>
  );
};

const Faint: React.FC<{ sp: SP }> = ({ sp }) => {
  const { id, d, t, ctx, l, at } = sp;
  const { W, H } = ctx;
  const bg = d.bg ?? CHAPTERS[id.split("_")[0]].bg;
  const tf = at(d.faintAt ?? "desmay", 0, 0.6);
  const k = ease((t - tf) / 0.5);
  const gas = isGas(bg);
  const wob = (1 - k) * Math.sin(t * 5) * 8;
  const dark = clamp((t - tf + 0.5) / 1);
  return (
    <AbsoluteFill>
      <Svg W={W} H={H} z={1 + 0.06 * k} fx={l.dx} fy={l.dy - 200}>
        <BG bg={bg} W={W} H={H} t={t} fall={gas ? 0.25 : 0} />
        <DuranFx sp={sp} base={t > tf ? "dizzy" : "dizzy"} pose={t > tf ? "limp" : "idle"} x={l.dx + k * (gas ? 0 : 230)} rot={wob - k * (gas ? 60 : 90)} float={gas} />
        <Vignette W={W} H={H} k={0.45 + 0.4 * dark} />
      </Svg>
    </AbsoluteFill>
  );
};

const Death: React.FC<{ sp: SP }> = ({ sp }) => {
  const { id, d, t, dur, ctx, l, at } = sp;
  const { W, H } = ctx;
  const bg = d.bg ?? CHAPTERS[id.split("_")[0]].bg;
  const gas = isGas(bg);
  const venus = id === "ve_death";
  const tEnd = venus ? at("segundos", 0, 0.3) : dur * 0.6;
  const g = clamp((t - tEnd - 0.3) / 1.6);
  const ash = venus && t > tEnd;
  const smoke = venus ? clamp((t - tEnd) / 1.2) : 0;
  const bodyX = l.dx + (gas ? 0 : 230);
  return (
    <AbsoluteFill>
      <Svg W={W} H={H} z={1.04} fx={l.dx} fy={l.dy - 200}>
        <BG bg={bg} W={W} H={H} t={t} fall={gas ? 0.15 : 0} />
        {!ash && <DuranFx sp={sp} base={venus ? "pain" : "dead"} pose={venus ? "arms" : "limp"} x={venus ? l.dx : bodyX} rot={venus ? 0 : gas ? -60 : -90} float={gas} />}
        {ash && (
          <g>
            <ellipse cx={l.dx} cy={l.dy} rx={140} ry={34} fill="#3a2a22" />
            <ellipse cx={l.dx} cy={l.dy - 22} rx={90} ry={30} fill="#4a3a30" />
            <circle cx={l.dx + 40} cy={l.dy - 40} r={26} fill="#d9e1ea" stroke={INK} strokeWidth={5} />
            {smoke < 1 &&
              [0, 1, 2, 3, 4, 5].map((i) => (
                <circle key={i} cx={l.dx + (i - 2.5) * 60 * (1 + smoke)} cy={l.dy - 150 - smoke * 300} r={80 + smoke * 120} fill="#6b5f57" opacity={0.8 * (1 - smoke)} />
              ))}
          </g>
        )}
        {g > 0 && <Char t={t} x={venus ? l.dx : bodyX - (gas ? 0 : 150)} y={l.dy - 40 - g * 260} s={l.ds * 0.9} ghost opacity={clamp(g * 2)} />}
        <Vignette W={W} H={H} k={0.6} color={venus ? "#5a0000" : "#000"} />
      </Svg>
      <BigText text={d.deathText ?? ""} k={(t - tEnd) / 0.45} x={ctx.vert ? W / 2 : W * 0.7} y={ctx.vert ? H * 0.3 : H * 0.42} size={ctx.vert ? 110 : 120} color="#ff4d4d" rot={-4} w={ctx.vert ? W * 0.9 : 900} />
    </AbsoluteFill>
  );
};

const Final: React.FC<{ sp: SP }> = ({ sp }) => {
  const { id, d, t, dur, ctx, l, at } = sp;
  const { W, H, vert } = ctx;
  const p = planetOf(id, d, ctx.short);
  const bg = d.bg ?? CHAPTERS[id.split("_")[0]].bg;
  const gx = vert ? W * 0.5 : d.v === "tilt" || d.v === "dayyear" || d.v === "spotShrink" ? W * 0.12 : W * 0.28;
  const gy = vert ? H * 0.82 : H * 0.8;
  let scene: React.ReactNode = <BG bg={bg} W={W} H={H} t={t} />;
  const spaceFinal = d.v === "tilt" || d.v === "dayyear" || d.v === "spotShrink";
  const cx = vert ? W * 0.5 : spaceFinal ? W * 0.4 : W * 0.66;
  const cy = vert ? H * 0.5 : H * 0.5;
  if (d.v === "ice") {
    scene = (
      <g>
        <BG bg={bg} W={W} H={H} t={t} />
        <ellipse cx={cx} cy={H * 0.8} rx={vert ? 420 : 560} ry={vert ? 120 : 150} fill="#15171f" stroke="#4b5060" strokeWidth={14} />
        <ellipse cx={cx} cy={H * 0.81} rx={vert ? 300 : 400} ry={vert ? 70 : 90} fill="#cfefff" opacity={clamp((t - at("hielo", 0, 0.4)) / 0.6)} />
        {Array.from({ length: 10 }).map((_, i) => {
          const tw = Math.max(0, Math.sin(t * 4 + i * 1.7));
          return <path key={i} d={`M ${cx + (random(`ix${i}`) - 0.5) * 600} ${H * 0.78 + (random(`iy${i}`) - 0.5) * 80} m -14 0 l 14 -4 l 4 -14 l 4 14 l 14 4 l -14 4 l -4 14 l -4 -14 Z`} fill="#fff" opacity={tw * clamp((t - at("hielo", 0, 0.4)) / 0.6)} />;
        })}
      </g>
    );
  } else if (d.v === "tilt") {
    scene = (
      <g>
        <Space W={W} H={H} t={t} />
        <circle cx={vert ? W * 0.12 : W * 0.07} cy={H * 0.16} r={80} fill="#ffcf40" />
        <circle cx={vert ? W * 0.12 : W * 0.07} cy={H * 0.16} r={140} fill="#ffcf40" opacity={0.25} />
        <line x1={cx - 30} y1={cy - 330} x2={cx + 30} y2={cy + 330} stroke="#fff" strokeWidth={6} strokeDasharray="20 16" transform={`rotate(70 ${cx} ${cy})`} />
      </g>
    );
  } else if (d.v === "diamonds") {
    scene = (
      <g>
        <BG bg={bg} W={W} H={H} t={t} fall={0.1} />
        <rect width={W} height={H} fill="#2a1d0a" opacity={0.45} />
        {Array.from({ length: 26 }).map((_, i) => {
          const y0 = ((random(`dy${i}`) * H + t * (180 + random(`dv${i}`) * 160)) % (H + 100)) - 50;
          const x0 = random(`dx${i}`) * W;
          const s = 0.7 + random(`ds${i}`) * 0.9;
          return (
            <g key={i} transform={`translate(${x0} ${y0}) scale(${s}) rotate(${Math.sin(t + i) * 15})`}>
              <path d="M -22 -10 L -12 -24 L 12 -24 L 22 -10 L 0 26 Z" fill="#d8f6ff" stroke="#6ab8d8" strokeWidth={4} />
              <path d="M -22 -10 L 22 -10 M -12 -24 L -6 -10 L 0 26 L 6 -10 L 12 -24" stroke="#6ab8d8" strokeWidth={2.5} fill="none" />
            </g>
          );
        })}
      </g>
    );
  } else if (d.v === "spotShrink") {
    const shrink = clamp((t - at("achicando", 0, 0.7)) / 1.5);
    scene = (
      <g>
        <Space W={W} H={H} t={t} />
        <g transform={`translate(${cx} ${cy})`}>
          <defs>
            <clipPath id="jupclip">
              <circle r={vert ? 400 : 380} />
            </clipPath>
          </defs>
          <circle r={vert ? 400 : 380} fill="#e9cfa6" />
          <g clipPath="url(#jupclip)">
            {[-0.6, -0.3, 0.05, 0.35, 0.65].map((k, i) => (
              <rect key={i} x={-420} y={k * (vert ? 400 : 380) - 26} width={840} height={52} fill={i % 2 ? "#c98b5a" : "#b8703f"} opacity={0.7} />
            ))}
          </g>
          <circle r={vert ? 400 : 380} fill="none" stroke={INK} strokeWidth={10} />
          <ellipse cx={60} cy={110} rx={200 * (1 - 0.35 * shrink)} ry={110 * (1 - 0.25 * shrink)} fill="#c4462b" stroke="#8c2a17" strokeWidth={10} />
          <ellipse cx={60} cy={110} rx={130 * (1 - 0.35 * shrink)} ry={60} fill="none" stroke="#e8735a" strokeWidth={8} strokeDasharray="60 30" transform={`rotate(${t * 50} 60 110)`} />
        </g>
      </g>
    );
  } else if (d.v === "venera") {
    const v0 = at("aguanto", 0, 0.5);
    const mins = Math.round(127 * clamp((t - v0) / 1.6));
    scene = (
      <g>
        <BG bg={bg} W={W} H={H} t={t} />
        <g transform={`translate(${vert ? cx : W * 0.5} ${vert ? H * 0.62 : H * 0.76}) scale(${vert ? 0.85 : 0.9})`}>
          <ellipse cx={0} cy={60} rx={230} ry={40} fill="#3e1d08" opacity={0.6} />
          <rect x={-200} y={20} width={400} height={44} rx={20} fill="#9aa3b5" stroke={INK} strokeWidth={8} />
          <circle cx={0} cy={-80} r={130} fill="#c9ced8" stroke={INK} strokeWidth={10} />
          <rect x={-120} y={-30} width={240} height={60} fill="#aab0bd" stroke={INK} strokeWidth={8} />
          <line x1={60} y1={-200} x2={110} y2={-320} stroke={INK} strokeWidth={10} />
          <circle cx={112} cy={-326} r={16} fill="#e8463c" stroke={INK} strokeWidth={6} />
          <rect x={-110} y={-130} width={220} height={70} rx={14} fill="#1b1b2f" />
          <text x={0} y={-80} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={50} fill="#7dff7d">{`${mins} min`}</text>
        </g>
      </g>
    );
  } else if (d.v === "dayyear") {
    const sunK = clamp((t - at("oeste", 0, 0.6)) / 1.4);
    scene = (
      <g>
        <Space W={W} H={H} t={t} />
        <circle cx={cx - (vert ? 380 : 520)} cy={cy + 200 - sunK * 300} r={70} fill="#ffcf40" opacity={sunK} />
        <text x={cx - (vert ? 380 : 520)} y={cy + 330} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={70} fill="#fff" opacity={sunK}>O</text>
        <text x={cx + (vert ? 380 : 520)} y={cy + 330} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={70} fill="#fff" opacity={sunK * 0.5}>E</text>
      </g>
    );
  }
  const ghostReach = d.v === "diamonds";
  return (
    <AbsoluteFill>
      <Svg
        W={W}
        H={H}
        t={t}
        z={1 + 0.04 * ease(t / dur)}
        under={scene}
        p3={d.v === "tilt" ? [{ k: "urano", x: cx, y: cy, r: vert ? 200 : 220, tilt: 82, spin: 0.8 }] : d.v === "dayyear" ? [{ k: "venus", x: cx, y: cy + 60, r: vert ? 260 : 280, spin: -0.15 }] : undefined}
      >
        <Char t={t} x={gx + (ghostReach ? Math.sin(t * 2) * 60 : 0)} y={gy} s={l.ds * 0.8} ghost />
        <Vignette W={W} H={H} />
      </Svg>
      <Cards d={d} t={t} at={at} l={l} p={p} />
    </AbsoluteFill>
  );
};

const LINEUP: PlanetKey[] = ["marte", "mercurio", "urano", "neptuno", "saturno", "jupiter", "venus"];

const lineup = (o: { W: number; H: number; t: number; y: number; vert: boolean; hi?: PlanetKey; hiK?: number; r?: number; question?: boolean; target?: number }) => {
  const { W, t, y, vert, hi, hiK = 0, r, question, target } = o;
  const n = LINEUP.length;
  const rr = r ?? (vert ? 62 : 82);
  const p3: P3[] = [];
  const over: React.ReactNode[] = [];
  LINEUP.forEach((k, i) => {
    const cols = vert ? 4 : n;
    const row = vert ? Math.floor(i / 4) : 0;
    const col = vert ? i % 4 : i;
    const inRow = vert ? (row === 0 ? 4 : 3) : n;
    const x = W / 2 + (col - (inRow - 1) / 2) * (W / (cols + 0.6));
    const yy = y + row * rr * 3.2 + Math.sin(t * 2 + i) * 6;
    const big = k === "jupiter" || k === "saturno" ? rr * 1.15 : rr;
    p3.push({ k, x, y: yy, r: k === "saturno" ? big * 0.8 : big, glow: hi === k ? hiK * 2 : 0 });
    over.push(
      <g key={k}>
        {hi === k && hiK > 0 && <circle cx={x} cy={yy} r={rr * 1.6} fill="none" stroke="#ff4d4d" strokeWidth={10} opacity={hiK} />}
        {question && <text x={x} y={yy + rr * 0.35} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={rr} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">?</text>}
        {target === i && <circle cx={x} cy={yy} r={rr * 1.45} fill="none" stroke="#ff4d4d" strokeWidth={12} strokeDasharray="30 18" transform={`rotate(${t * 120} ${x} ${yy})`} />}
      </g>,
    );
  });
  return { p3, over: <g>{over}</g> };
};

const Teaser: React.FC<{ sp: SP }> = ({ sp }) => {
  const { t, dur, ctx, l } = sp;
  const { W, H, vert } = ctx;
  const split = dur * 0.45;
  if (t < split) {
    const target = Math.floor(t * 5) % 7;
    return (
      <AbsoluteFill>
        {(() => {
          const lu = lineup({ W, H, t, y: vert ? H * 0.42 : H * 0.5, vert, question: true, target });
          return (
            <Svg W={W} H={H} z={1 + 0.08 * (t / split)} t={t} under={<Space W={W} H={H} t={t} drift={40} />} p3={lu.p3}>
              {lu.over}
            </Svg>
          );
        })()}
      </AbsoluteFill>
    );
  }
  const u = t - split;
  return (
    <AbsoluteFill>
      <Svg W={W} H={H} z={1.1 + 0.05 * u} fx={l.dx} fy={l.dy - 200} shake={u < 0.4 ? 0.7 : 0} t={t}>
        <SurfaceBG W={W} H={H} t={t} k="venus" horizon={0.66} />
        <Char t={t} x={l.dx} y={l.dy} s={l.ds} expr="dead" burn={1} squash={0.85} pose="limp" />
        <Vignette W={W} H={H} k={0.7} color="#5a0000" />
      </Svg>
      <AbsoluteFill style={{ background: "#ff2a2a", opacity: 0.35 * (1 - clamp(u / 0.4)) }} />
      <BigText text="NO DURARÍAS NI ESTA FRASE" k={u / 0.4} x={vert ? W / 2 : W * 0.68} y={vert ? H * 0.28 : H * 0.4} size={vert ? 96 : 100} w={vert ? W * 0.9 : 900} color="#fff" rot={-3} />
    </AbsoluteFill>
  );
};

const Earth: React.FC<{ sp: SP }> = ({ sp }) => {
  const { d, t, ctx, l, at } = sp;
  const { W, H } = ctx;
  const tName = at("brunito", 0, 0.1);
  const tW = at("cronometro", 0, 0.8);
  const pose: Pose = t > tW ? "watch" : t > tName && t < tName + 2.2 ? "wave" : "idle";
  return (
    <AbsoluteFill>
      <Svg W={W} H={H} z={1 + 0.04 * ease(t / 8)} fx={l.dx} fy={l.dy - 300}>
        <SurfaceBG W={W} H={H} t={t} k="tierra" horizon={0.66} />
        <rect x={l.rx - 160 * l.rs} y={l.dy - 6} width={320 * l.rs} height={30} fill="#7a7f86" stroke={INK} strokeWidth={6} />
        <Rocket x={l.rx} y={l.dy} s={l.rs} t={t} pilot={false} />
        <Char t={t} x={l.dx} y={l.dy} s={l.ds} pose={pose} expr={t > tW ? "smug" : "happy"} />
      </Svg>
      <BigText text="BRUNITO" k={(t - tName) / 0.4} x={l.dx} y={l.dy - 820 * l.ds} size={64} color="#ffffff" bg="#e8392f" rot={-3} />
      <Cards d={d} t={t} at={at} l={l} p="tierra" />
    </AbsoluteFill>
  );
};

const Launch: React.FC<{ sp: SP }> = ({ sp }) => {
  const { t, dur, ctx, l, at } = sp;
  const { W, H, vert } = ctx;
  const split = Math.min(dur * 0.42, 3.4);
  if (t < split) {
    const k = clamp((t - 0.6) / (split - 0.6));
    const ry = l.dy - k * k * H * 1.3;
    return (
      <AbsoluteFill>
        <Svg W={W} H={H} shake={t > 0.3 ? 0.5 : 0} t={t}>
          <SurfaceBG W={W} H={H} t={t} k="tierra" horizon={0.66} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <circle key={i} cx={l.rx + (i - 3) * 70 * (1 + k)} cy={l.dy - 10 - k * 30} r={60 + 70 * clamp(t / 1.5)} fill="#f2f2f2" opacity={0.85} />
          ))}
          <Rocket x={l.rx} y={ry} s={l.rs} t={t} fire={clamp(t / 0.3)} />
        </Svg>
      </AbsoluteFill>
    );
  }
  const u = t - split;
  const tp = at("peor", 1, 0.5);
  const hiK = clamp((t - tp) / 0.4);
  return (
    <AbsoluteFill>
      <Svg W={W} H={H} t={t} under={<Space W={W} H={H} t={t} drift={80} />} p3={lineup({ W, H, t, y: vert ? H * 0.5 : H * 0.62, vert, hi: "venus", hiK }).p3}>
        {lineup({ W, H, t, y: vert ? H * 0.5 : H * 0.62, vert, hi: "venus", hiK }).over}
        <Rocket x={-200 + u * (W + 400) / Math.max(1, dur - split)} y={vert ? H * 0.3 : H * 0.3} s={0.45} t={t} fire={1} rot={90} />
      </Svg>
      <BigText text="¿VOS CUÁNTO DURARÍAS?" k={(t - at("durarias", 0, 0.85)) / 0.4} x={W / 2} y={vert ? H * 0.2 : H * 0.17} size={vert ? 92 : 96} w={W * 0.92} />
    </AbsoluteFill>
  );
};

const Board: React.FC<{ sp: SP }> = ({ sp }) => {
  const { t, ctx, at } = sp;
  const { W, H, vert } = ctx;
  const k = clamp((t - at("primera", 0, 0.2)) / 0.5);
  return (
    <AbsoluteFill>
      {(() => {
        const lu = lineup({ W, H, t, y: vert ? H * 0.42 : H * 0.55, vert, question: k < 0.5, hi: "marte", hiK: k });
        return (
          <Svg W={W} H={H} t={t} z={1 + 0.15 * ease((t - at("casa", 0, 0.7)) / 1)} fx={vert ? W * 0.17 : W * 0.12} fy={vert ? H * 0.42 : H * 0.55} under={<Space W={W} H={H} t={t} />} p3={lu.p3}>
            {lu.over}
          </Svg>
        );
      })()}
      <BigText text="RANKING" k={t / 0.4} x={W / 2} y={vert ? H * 0.2 : H * 0.18} size={90} color="#ffd34d" />
    </AbsoluteFill>
  );
};

const Rank: React.FC<{ sp: SP }> = ({ sp }) => {
  const { d, t, ctx, l, at } = sp;
  const { W, H, vert } = ctx;
  const note = d.v === "note";
  const x0 = vert ? 70 : 300;
  const rowH = vert ? 170 : 120;
  const y0 = vert ? H * 0.4 : H * 0.22;
  return (
    <AbsoluteFill>
      <Svg W={W} H={H}>
        <Space W={W} H={H} t={t} />
      </Svg>
      {!(vert && note) && <BigText text="¿CUÁNTO DURÁS?" k={t / 0.4} x={W / 2} y={vert ? H * 0.31 : H * 0.1} size={vert ? 90 : 80} color="#ffd34d" />}
      {RANK.map((r, i) => {
        const tr = note ? -1 : at(r.w, 0, 0.1 + i * 0.13);
        const k = clamp((t - tr) / 0.35);
        const barW = (vert ? 330 : 700) * (r.v / 120);
        const venus = r.p === "venus";
        return (
          <div key={r.p} style={{ position: "absolute", left: x0, top: y0 + i * rowH, display: "flex", alignItems: "center", gap: 22, opacity: k * (note ? 0.35 : 1), transform: `translateX(${(1 - k) * -80}px)` }}>
            <svg width={100} height={100} viewBox="-50 -50 100 100">
              <PlanetDisc k={r.p} x={0} y={0} r={36} t={t} />
            </svg>
            <div style={{ width: vert ? 310 : 440, fontFamily: "Fredoka", fontWeight: 700, fontSize: vert ? 44 : 50, color: "#fff" }}>{`${i + 1}. ${r.name}`}</div>
            <div style={{ width: barW * k, height: 46, borderRadius: 23, background: venus ? "#ff4d4d" : PL[r.p].c, border: `5px solid ${INK}` }} />
            <div style={{ fontFamily: "Fredoka", fontWeight: 700, fontSize: vert ? 46 : 52, color: venus ? "#ff4d4d" : "#fff" }}>{r.t}</div>
          </div>
        );
      })}
      {note && <Cards d={d} t={t} at={at} l={{ ...l, cy: vert ? H * 0.27 : H * 0.55, cx: vert ? W / 2 : W * 0.5 }} p="venus" />}
    </AbsoluteFill>
  );
};

const Sun: React.FC<{ sp: SP }> = ({ sp }) => {
  const { t, ctx, l, at } = sp;
  const { W, H, vert } = ctx;
  const ks = ease((t - at("sol", 0, 0.4)) / 1.2);
  return (
    <AbsoluteFill>
      <Svg W={W} H={H} t={t} under={<Space W={W} H={H} t={t} tint="#3a1a08" />} p3={[{ k: "sol", x: vert ? W * 0.5 : W * 0.85, y: vert ? H * 0.95 : H * 0.55, r: (vert ? 380 : 420) * (0.6 + 0.4 * ks), spin: 0.1 }]}>
        <Rocket x={vert ? W * 0.3 : W * 0.4} y={vert ? H * 0.68 : H * 0.75} s={0.6} t={t} fire={1} rot={vert ? 150 : 60} pilot={false} />
        <Char t={t} x={vert ? W * 0.62 : W * 0.2} y={vert ? H * 0.62 : H * 0.8} s={l.ds * 0.8} ghost />
      </Svg>
      <BigText text="¿Y SI CAYERAS EN EL SOL?" k={(t - at("cayeras", 0, 0.3)) / 0.4} x={W / 2} y={vert ? H * 0.2 : H * 0.18} size={vert ? 96 : 104} w={W * 0.9} color="#ffd34d" />
      <BigText text="SUSCRIBITE" k={(t - at("suscribite", 0, 0.7)) / 0.4} x={vert ? W / 2 : W * 0.46} y={vert ? H * 0.38 : H * 0.42} size={64} color="#fff" bg="#e8463c" rot={-3} />
    </AbsoluteFill>
  );
};

const SIG: Record<string, Partial<Record<FxKey, number>> & { e: Expr; pose?: Pose }> = {
  marte: { puff: 0.8, bubbles: 1, e: "scared" },
  mercurio: { burn: 0.7, e: "pain" },
  urano: { wind: 1, frost: 0.5, e: "scared", pose: "flail" },
  saturno: { frost: 0.5, e: "shocked" },
  jupiter: { squash: 0.8, e: "pain" },
  venus: { burn: 1, squash: 0.5, e: "pain" },
  ranking: { e: "scared" },
};

const Hook: React.FC<{ sp: SP; text: string }> = ({ sp, text }) => {
  const { t, ctx, l } = sp;
  const { W, H } = ctx;
  const pk = ctx.short ?? "marte";
  const bg = SHORT_BG[pk] ?? "space";
  const s = SIG[pk] ?? SIG.ranking;
  return (
    <AbsoluteFill>
      <Svg W={W} H={H} t={t} z={1.15 - 0.1 * ease(t / 0.5)} fx={l.dx} fy={l.dy - 300} under={<BG bg={bg} W={W} H={H} t={t} wind={s.wind} />} p3={pk === "ranking" ? lineup({ W, H, t, y: H * 0.42, vert: true, r: 60 }).p3 : undefined}>
        <Char t={t} x={l.dx} y={l.dy - (isGas(bg) ? 60 : 0)} s={l.ds} expr={s.e} pose={s.pose ?? "arms"} puff={s.puff} bubbles={s.bubbles} burn={s.burn} frost={s.frost} squash={s.squash} wind={s.wind} shadow={!isGas(bg) && bg !== "space"} />
        <Vignette W={W} H={H} k={0.55} />
      </Svg>
      <BigText text={text} k={0.5 + t / 0.25} x={W / 2} y={H * 0.25} size={92} w={W * 0.92} />
    </AbsoluteFill>
  );
};

const Close: React.FC<{ sp: SP; text: string }> = ({ sp, text }) => {
  const { t, ctx, l } = sp;
  const { W, H } = ctx;
  const bg = SHORT_BG[ctx.short ?? "marte"] ?? "space";
  return (
    <AbsoluteFill>
      <Svg W={W} H={H}>
        <BG bg={bg} W={W} H={H} t={t} />
        <Char t={t} x={l.dx} y={l.dy - 80} s={l.ds} ghost />
        <Vignette W={W} H={H} k={0.6} />
      </Svg>
      <BigText text="¿Y VOS?" k={t / 0.3} x={W / 2} y={H * 0.2} size={150} color="#ffd34d" />
      <BigText text={text.replace(/^¿Y vos\? /, "")} k={(t - 0.3) / 0.3} x={W / 2} y={H * 0.33} size={64} w={W * 0.88} />
    </AbsoluteFill>
  );
};

const SceneView: React.FC<{ id: string; ctx: Ctx; texts?: Record<string, string> }> = ({ id, ctx, texts }) => {
  const f = useCurrentFrame();
  const sc = ctx.audio.scenes.find((s) => s.id === id)!;
  const t = f / ctx.audio.fps;
  const dur = sc.dur / ctx.audio.fps;
  const d = SCENES[id];
  const l = lay(ctx.vert, ctx.W, ctx.H);
  const at = (w: string, n = 0, fb = 0.5) => wordAt(ctx.audio, id, w, n) ?? fb * dur;
  const sp: SP = { id, d, t, dur, ctx, l, at };
  const fade = sc.from === 0 ? 1 : clamp(f / 8);
  let body: React.ReactNode = null;
  switch (d?.k) {
    case "teaser": body = <Teaser sp={sp} />; break;
    case "earth": body = <Earth sp={sp} />; break;
    case "launch": body = <Launch sp={sp} />; break;
    case "board": body = <Board sp={sp} />; break;
    case "arrive": body = <Arrive sp={sp} />; break;
    case "fact": body = <Fact sp={sp} />; break;
    case "faint": body = <Faint sp={sp} />; break;
    case "death": body = <Death sp={sp} />; break;
    case "final": body = <Final sp={sp} />; break;
    case "rank": body = <Rank sp={sp} />; break;
    case "sun": body = <Sun sp={sp} />; break;
    case "hook": body = <Hook sp={sp} text={texts?.s_hook ?? ""} />; break;
    case "close": body = <Close sp={sp} text={texts?.s_close ?? ""} />; break;
    default: body = <AbsoluteFill style={{ background: "#000" }} />;
  }
  return <AbsoluteFill style={{ opacity: fade }}>{body}</AbsoluteFill>;
};

/* ================================================================== cronómetro global */
const timerAt = (ctx: Ctx, frame: number): TimerState => {
  const { audio } = ctx;
  const sc = [...audio.scenes].reverse().find((s) => s.from <= frame) ?? audio.scenes[0];
  const id = sc.id;
  const d = SCENES[id];
  const t = (frame - sc.from) / audio.fps;
  const dur = sc.dur / audio.fps;
  const at = (w: string, n = 0, fb = 0.5) => wordAt(audio, id, w, n) ?? fb * dur;
  const pre = id.split("_")[0];
  const color = CHAPTERS[pre] ? PL[CHAPTERS[pre].p].c : "#ff3b3b";
  const off: TimerState = { value: 0, show: 0, color };
  if (id === "i_hook" || id === "s_hook") return { value: 0, show: 1, mystery: true, color: "#ff4d4d" };
  if (id === "i_duran") return { value: 0, show: clamp((t - at("cronometro", 0, 0.8)) / 0.3), color };
  if (id === "i_launch" || id === "i_board") return { value: 0, show: 1, color };
  if (!d?.tm) return off;
  const tm = d.tm;
  const t0 = tm.s ? at(tm.s) : 0;
  const t1 = tm.e ? at(tm.e) : d.k === "death" ? dur * 0.6 : dur;
  const k = clamp((t - t0) / Math.max(0.01, t1 - t0));
  const value = tm.a + (tm.b - tm.a) * k;
  const show = d.k === "arrive" ? clamp((t - t0) / 0.3) : 1;
  const rate = (tm.b - tm.a) / Math.max(0.01, t1 - t0);
  const running = t >= t0 && t < t1 && tm.b > tm.a;
  const speed = running ? (rate > 1.6 ? `×${Math.round(rate)}` : rate < 0.6 ? "CÁMARA LENTA" : undefined) : undefined;
  const done = t >= t1;
  const dead = !!tm.dead && (d.k !== "death" || done);
  const label = done && tm.label ? tm.label : undefined;
  return { value, show, color, speed: label ? undefined : speed, label, dead };
};

/* ================================================================== efectos de sonido */
type Hit = { f: number; s: string; v: number };

const sfxList = (ctx: Ctx): Hit[] => {
  const out: Hit[] = [];
  const { audio } = ctx;
  for (const sc of audio.scenes) {
    const d = SCENES[sc.id];
    if (!d) continue;
    const dur = sc.dur / audio.fps;
    const at = (w: string, n = 0, fb = 0.5) => wordAt(audio, sc.id, w, n) ?? fb * dur;
    const add = (tt: number, s: string, v = 0.5) => out.push({ f: sc.from + Math.max(0, Math.round(tt * audio.fps)), s, v });
    for (const x of d.sfx ?? []) add(x.at ?? at(x.w ?? "", x.n), x.s, x.v);
    const used = new Set((d.sfx ?? []).map((x) => x.w));
    for (const c of d.cards ?? []) if (!used.has(c.w)) add(at(c.w, c.n), "pop", 0.4);
    if (d.k === "arrive") {
      if (!ctx.short) add(0.05, "duras/stinger", 0.55);
      add(ctx.short ? 0 : 2.3, d.mode === "land" ? "duras/rocket" : "whoosh", 0.5);
    }
    if (d.k === "faint") {
      add(0.1, "heartbeat", 0.5);
      add(at(d.faintAt ?? "desmay"), "whoosh", 0.4);
    }
    if (d.k === "death") {
      const tEnd = sc.id === "ve_death" ? at("segundos", 0, 0.3) : dur * 0.6;
      if (sc.id !== "ve_death") for (let k = 0.2; k < tEnd - 0.1; k += 0.25) add(k, "duras/tick", 0.35);
      add(tEnd, "duras/ding", 0.6);
      add(tEnd, sc.id === "ve_death" ? "boom" : "hit", 0.5);
      add(tEnd + 0.4, "duras/ghost", 0.45);
    }
    if (d.k === "rank" && d.v !== "note") RANK.forEach((r, i) => add(at(r.w, 0, 0.1 + i * 0.13), r.p === "venus" ? "boom" : "pop", 0.5));
    if (d.k === "launch") add(0.5, "rumble", 0.5);
  }
  return out;
};

/* ================================================================== video */
export const DurasVideo: React.FC<{ audio: DAudio; audioFile: string; short?: string; texts?: Record<string, string> }> = ({ audio, audioFile, short, texts }) => {
  const { width: W, height: H } = useVideoConfig();
  const frame = useCurrentFrame();
  const vert = H > W;
  const ctx: Ctx = { audio, vert, W, H, short };
  const l = lay(vert, W, H);
  const st = timerAt(ctx, frame);
  const hits = React.useMemo(() => sfxList(ctx), [audio, short]); // eslint-disable-line react-hooks/exhaustive-deps
  const mo = audio.mouth ?? "";
  const mAt = (f: number) => (f >= 0 && f < mo.length ? +mo[f] / 9 : 0);
  let acc = 0;
  for (let k = -14; k <= 6; k++) acc += mAt(frame + k) > 0.15 ? 1 : 0;
  const mouth = { talk: mAt(frame), act: Math.min(1, acc / 14) };
  return (
    <MouthCtx.Provider value={mouth}>
    <AbsoluteFill style={{ background: "#070a1c" }}>
      {audio.scenes.map((sc) => (
        <Sequence key={sc.id} from={sc.from} durationInFrames={sc.dur} layout="none">
          <AbsoluteFill>
            <SceneView id={sc.id} ctx={ctx} texts={texts} />
          </AbsoluteFill>
        </Sequence>
      ))}
      <Timer st={st} x={l.tx} y={l.ty} scale={vert ? 1.05 : 0.95} t={frame / audio.fps} />
      {vert && (
        <Captions
          words={audio.words.filter((w) => !(audio.scenes[0].id === "s_hook" && w.end <= audio.scenes[1].from / audio.fps))}
          time={frame / audio.fps}
          y={SCENES[[...audio.scenes].reverse().find((s) => s.from <= frame)?.id ?? ""]?.k === "rank" ? H * 0.11 : H * 0.44}
          W={W}
        />
      )}
      <Audio src={staticFile(audioFile)} />
      {hits.map((h, i) => (
        <Sequence key={i} from={h.f} durationInFrames={90} layout="none">
          <Audio src={staticFile(`sfx/${h.s}.wav`)} volume={h.v} />
        </Sequence>
      ))}
    </AbsoluteFill>
    </MouthCtx.Provider>
  );
};
