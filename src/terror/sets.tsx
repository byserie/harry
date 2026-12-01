import React from "react";
import { AbsoluteFill, random } from "remotion";
import { INK } from "../characters/cast";
import { H, Svg } from "../scenes/bg1";
import { FONT } from "../lib/font";

const rnd = (k: string | number) => random(String(k));

// ================================================================ celular a pantalla completa
export type ChatMsg = { from?: string; text?: string; me?: boolean; audio?: { dur: string; p: number }; photo?: React.ReactNode; sticker?: string; at: number; ticks?: boolean };

/** Pantalla de chat genérica (no es una app real): encabezado, burbujas que aparecen en su segundo. */
export const ChatScreen: React.FC<{ t: number; title: string; sub?: string; avatar?: string; msgs: ChatMsg[]; typing?: [number, number]; scroll?: number; dim?: number }> = ({ t, title, sub, avatar = "👥", msgs, typing, scroll = 0, dim = 0 }) => {
  const shown = msgs.filter((m) => t >= m.at);
  return (
    <AbsoluteFill style={{ background: "#0e1621", fontFamily: FONT }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 250, background: "#17212b", display: "flex", alignItems: "flex-end", padding: "0 30px 26px", gap: 22, boxShadow: "0 4px 20px rgba(0,0,0,0.5)", zIndex: 2 }}>
        <div style={{ fontSize: 46, color: "#8aa" }}>←</div>
        <div style={{ width: 96, height: 96, borderRadius: 48, background: "#2b5278", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 54 }}>{avatar}</div>
        <div>
          <div style={{ fontSize: 46, fontWeight: 700, color: "#fff" }}>{title}</div>
          <div style={{ fontSize: 30, color: typing && t > typing[0] && t < typing[1] ? "#5ec46e" : "#7f91a4" }}>{typing && t > typing[0] && t < typing[1] ? "escribiendo…" : sub ?? ""}</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 260, bottom: 160, overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-start", padding: "20px 26px 0" }}>
        <div style={{ translate: `0 ${scroll}px` }}>
          {shown.map((m, i) => {
            const k = Math.min(1, (t - m.at) / 0.18);
            return (
              <div key={i} style={{ display: "flex", justifyContent: m.me ? "flex-end" : "flex-start", margin: "14px 0", opacity: k, translate: `0 ${(1 - k) * 40}px` }}>
                {m.sticker ? (
                  <div style={{ fontSize: 190 }}>{m.sticker}</div>
                ) : (
                  <div style={{ maxWidth: 900, background: m.me ? "#2b5278" : "#182533", color: "#fff", borderRadius: 34, padding: "22px 30px", fontSize: 54, lineHeight: 1.25 }}>
                    {m.from ? <div style={{ fontSize: 40, fontWeight: 700, color: ["#e17076", "#7bc862", "#65aadd", "#ee7aae", "#faa774"][(m.from.length * 7) % 5], marginBottom: 6 }}>{m.from}</div> : null}
                    {m.photo ? <div style={{ width: 840, height: 840, borderRadius: 18, overflow: "hidden", position: "relative", marginBottom: 8 }}>{m.photo}</div> : null}
                    {m.audio ? (
                      <div style={{ display: "flex", alignItems: "center", gap: 20, minWidth: 560 }}>
                        <div style={{ width: 84, height: 84, borderRadius: 42, background: "#5ea3e0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40 }}>{m.audio.p > 0 && m.audio.p < 1 ? "❚❚" : "▶"}</div>
                        <svg width={400} height={70}>
                          {Array.from({ length: 34 }).map((_, j) => {
                            const hh = 10 + rnd(`w${j}`) * 50;
                            return <rect key={j} x={j * 12} y={35 - hh / 2} width={7} height={hh} rx={3} fill={j / 34 < m.audio!.p ? "#5ea3e0" : "#4a5a6a"} />;
                          })}
                        </svg>
                        <div style={{ fontSize: 32, color: "#9ab" }}>{m.audio.dur}</div>
                      </div>
                    ) : null}
                    {m.text ? <div>{m.text}</div> : null}
                    <div style={{ textAlign: "right", fontSize: 26, color: m.ticks ? "#5ec4ff" : "#7f91a4", marginTop: 4 }}>{m.me || m.ticks ? "✓✓" : ""}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 150, background: "#17212b", display: "flex", alignItems: "center", padding: "0 30px", gap: 20 }}>
        <div style={{ flex: 1, height: 84, borderRadius: 42, background: "#242f3d", color: "#6a7a8a", fontSize: 36, display: "flex", alignItems: "center", padding: "0 30px" }}>Mensaje</div>
        <div style={{ fontSize: 50 }}>🎤</div>
      </div>
      <AbsoluteFill style={{ background: "#000", opacity: dim }} />
    </AbsoluteFill>
  );
};

/** Notificación que baja desde arriba sobre cualquier escena. */
export const Notif: React.FC<{ t: number; at: number; title: string; text: string; until?: number }> = ({ t, at, title, text, until = 99 }) => {
  const k = Math.min(1, Math.max(0, (t - at) / 0.25)) * (t < until ? 1 : Math.max(0, 1 - (t - until) / 0.3));
  if (k <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: 40 + (k - 1) * 240, background: "rgba(40,44,52,0.96)", borderRadius: 36, padding: "26px 30px", display: "flex", gap: 24, alignItems: "center", fontFamily: FONT, boxShadow: "0 20px 40px rgba(0,0,0,0.6)" }}>
      <div style={{ width: 90, height: 90, borderRadius: 22, background: "#2b5278", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50 }}>💬</div>
      <div>
        <div style={{ fontSize: 38, fontWeight: 700, color: "#fff" }}>{title}</div>
        <div style={{ fontSize: 36, color: "#c8d0d8" }}>{text}</div>
      </div>
    </div>
  );
};

// ================================================================ cuarto de noche
/** Tu cuarto de noche: cama, ventana con luna, esquina del techo. `glow` = luz del celular. */
export const Cuarto: React.FC<{ t: number; glow?: number; shadow?: number; lightOff?: number }> = ({ t, glow = 0, shadow = 0, lightOff = 0 }) => (
  <Svg>
    <g transform="translate(0 260)">
    <defs>
      <radialGradient id="phg" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#9fd0ff" stopOpacity="0.55" />
        <stop offset="1" stopColor="#9fd0ff" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect x={-460} y={-400} width={2000} height={H + 400} fill="#222c48" />
    {/* esquina del techo */}
    <path d="M -460 0 L 1540 0 L 1540 260 L 540 420 L -460 260 Z" fill="#141a2c" />
    <line x1={540} y1={420} x2={540} y2={1300} stroke="#10162a" strokeWidth={6} />
    {/* ventana */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={720} y={560} width={300} height={380} fill="#0a1024" />
      <circle cx={900} cy={650} r={40} fill="#e8e8d8" stroke="none" />
      <line x1={870} y1={560} x2={870} y2={940} />
      <line x1={720} y1={750} x2={1020} y2={750} />
    </g>
    {/* cama */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={-200} y={1180} width={1000} height={260} rx={20} fill="#3a4a6a" />
      <rect x={-200} y={1060} width={60} height={380} fill="#5a3a22" />
      <rect x={-120} y={1130} width={260} height={110} rx={40} fill="#d8dce8" />
      <path d="M 120 1210 Q 450 1150 800 1220 L 800 1440 L 120 1440 Z" fill="#4a6a9a" />
    </g>
    <rect x={-460} y={1440} width={2000} height={H - 1440} fill="#2a2030" />
    {/* buró y lámpara */}
    <g stroke={INK} strokeWidth={6}>
      <rect x={830} y={1250} width={180} height={190} fill="#4a3424" />
      <path d="M 870 1250 L 970 1250 L 950 1170 L 890 1170 Z" fill={lightOff > 0.5 ? "#3a3a3a" : "#e8d8a0"} />
    </g>
    {glow > 0 ? <circle cx={360} cy={1060} r={420} fill="url(#phg)" opacity={glow * (0.85 + 0.15 * Math.sin(t * 9))} /> : null}
    {/* algo en la esquina del techo */}
    {shadow > 0 ? (
      <g opacity={shadow}>
        <ellipse cx={540} cy={470} rx={120} ry={170} fill="#05060c" />
        <circle cx={505} cy={440} r={9} fill="#e8e0d0" />
        <circle cx={575} cy={440} r={9} fill="#e8e0d0" />
      </g>
    ) : null}
    </g>
    <rect x={-460} y={0} width={2000} height={H} fill="#000010" opacity={0.12 + lightOff * 0.5} />
  </Svg>
);

/** Foto "desde el techo": tu cuarto visto desde arriba, con vos en la cama. */
export const FotoTecho: React.FC = () => (
  <svg width="100%" height="100%" viewBox="0 0 700 700">
    <rect width={700} height={700} fill="#1c2236" />
    <rect x={120} y={140} width={420} height={480} rx={18} fill="#3a4a6a" stroke="#0a0a10" strokeWidth={6} />
    <rect x={160} y={160} width={340} height={90} rx={30} fill="#d8dce8" />
    <path d="M 120 330 L 540 330 L 540 620 L 120 620 Z" fill="#4a6a9a" />
    <circle cx={330} cy={250} r={52} fill="#e8b48f" stroke="#0a0a10" strokeWidth={5} />
    <path d="M 282 240 Q 330 180 378 240" fill="#141418" />
    <rect x={300} y={330} width={60} height={34} rx={6} fill="#9fd0ff" />
    <rect x={560} y={420} width={110} height={120} fill="#4a3424" />
    <rect x={0} y={0} width={700} height={700} fill="#000" opacity={0.25} />
    <text x={20} y={680} fontFamily="Courier New" fontSize={28} fill="#ff4040">● 03:05</text>
  </svg>
);

/** Retrato del abuelo con veladoras. */
export const RetratoAbuelo: React.FC<{ t: number }> = ({ t }) => (
  <Svg>
    <rect x={-460} y={0} width={2000} height={H} fill="#1a1410" />
    <g stroke={INK} strokeWidth={10}>
      <rect x={240} y={420} width={600} height={760} fill="#6a4a2a" />
      <rect x={290} y={470} width={500} height={660} fill="#d8c8a8" />
    </g>
    <g transform="translate(540 820)">
      <rect x={-150} y={110} width={300} height={200} rx={50} fill="#d8d0c0" stroke={INK} strokeWidth={6} />
      <circle cx={0} cy={0} r={120} fill="#e0b090" stroke={INK} strokeWidth={6} />
      <path d="M -170 -60 L 170 -60 L 120 -110 Q 0 -230 -120 -110 Z" fill="#c8a860" stroke={INK} strokeWidth={6} />
      <circle cx={-40} cy={10} r={10} fill={INK} />
      <circle cx={40} cy={10} r={10} fill={INK} />
      <path d="M -50 60 Q 0 90 50 60" stroke={INK} strokeWidth={6} fill="none" />
      <path d="M -60 40 Q 0 30 60 40" stroke="#e8e8e0" strokeWidth={14} fill="none" />
    </g>
    <rect x={240} y={1190} width={600} height={60} fill="#2a1a10" />
    {[300, 440, 640, 780].map((x, i) => (
      <g key={i}>
        <rect x={x - 25} y={1250} width={50} height={110} fill="#f0e8d0" stroke={INK} strokeWidth={4} />
        <ellipse cx={x} cy={1225 + Math.sin(t * 9 + i) * 4} rx={14} ry={28} fill="#ffb03a" />
        <circle cx={x} cy={1230} r={60} fill="#ffb03a" opacity={0.18} />
      </g>
    ))}
    <rect x={-460} y={1360} width={2000} height={H - 1360} fill="#100c08" />
  </Svg>
);

// ================================================================ sala de los 90 y tele VHS
export const Sala90: React.FC<{ t: number; tv?: number; night?: boolean; tvOff?: number }> = ({ t, tv = 1, night = true, tvOff = 0 }) => {
  const scan = tvOff > 0 ? 1 - tvOff : 1;
  return (
    <Svg>
      <rect x={-460} y={0} width={2000} height={H} fill={night ? "#1c1a24" : "#c8b890"} />
      {Array.from({ length: 30 }).map((_, i) => (
        <rect key={i} x={-460 + i * 70} y={0} width={30} height={1300} fill={night ? "#221f2c" : "#bca880"} />
      ))}
      <rect x={-460} y={1300} width={2000} height={H - 1300} fill={night ? "#2a2018" : "#8a6a4a"} />
      {/* tele de tubo */}
      <g stroke={INK} strokeWidth={8}>
        <rect x={560} y={980} width={420} height={330} rx={30} fill="#3a3530" />
        <rect x={600} y={1010} width={300} height={250} rx={40} fill="#0a0a10" />
        {tv > 0 ? <rect x={610} y={1020 + (1 - scan) * 120} width={280} height={230 * scan + 2} rx={36} fill="#2a5ad8" opacity={tv * (0.85 + 0.15 * Math.sin(t * 30))} /> : null}
        <circle cx={940} cy={1060} r={14} fill="#888" />
        <circle cx={940} cy={1110} r={14} fill="#888" />
        <rect x={600} y={1310} width={340} height={140} fill="#5a3a22" />
        <line x1={700} y1={980} x2={640} y2={880} />
        <line x1={840} y1={980} x2={900} y2={880} />
      </g>
      {tv > 0 && night ? <ellipse cx={760} cy={1200} rx={700} ry={500} fill="#3a6aff" opacity={0.12 * tv} /> : null}
      {/* sillón */}
      <g stroke={INK} strokeWidth={8}>
        <rect x={-120} y={1080} width={420} height={360} rx={50} fill="#6a2a2a" />
        <rect x={-150} y={1180} width={90} height={280} rx={30} fill="#5a2222" />
        <rect x={260} y={1180} width={90} height={280} rx={30} fill="#5a2222" />
      </g>
      {/* cuadro de la virgen / foto */}
      <rect x={60} y={560} width={160} height={210} fill="#8a6a3a" stroke={INK} strokeWidth={6} />
      <rect x={75} y={575} width={130} height={180} fill={night ? "#3a3a5a" : "#bfd8e8"} />
      {night ? <rect x={-460} y={0} width={2000} height={H} fill="#000010" opacity={0.35} /> : null}
    </Svg>
  );
};

/** Pantalla de tele con filtro VHS (líneas, colores lavados, temblor, fecha). */
export const VHS: React.FC<{ t: number; children: React.ReactNode; date?: string }> = ({ t, children, date = "PLAY ▶" }) => {
  const jitter = rnd(`j${Math.floor(t * 30)}`) < 0.08 ? (rnd(`jj${Math.floor(t * 30)}`) - 0.5) * 30 : 0;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <AbsoluteFill style={{ translate: `${jitter}px 0`, filter: "saturate(0.65) contrast(1.15) blur(1.2px)" }}>{children}</AbsoluteFill>
      <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.28) 0px, rgba(0,0,0,0.28) 3px, transparent 3px, transparent 7px)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: ((t * 220) % 2200) - 200, height: 60, background: "rgba(255,255,255,0.08)" }} />
      <div style={{ position: "absolute", left: 50, top: 230, fontFamily: "'Courier New', monospace", fontSize: 50, color: "#fff", textShadow: "3px 0 #f0f, -3px 0 #0ff" }}>{date}</div>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,0.75) 100%)" }} />
    </AbsoluteFill>
  );
};

/** Boletín de Protección Civil en la tele: fondo azul y texto que sube despacio. */
export const Boletin: React.FC<{ t: number; lines: string[]; speed?: number; start?: number; title?: string; highlightLast?: boolean }> = ({ t, lines, speed = 70, start = 0, title = "BOLETÍN ESPECIAL", highlightLast = false }) => (
  <AbsoluteFill style={{ background: "#1a3ab8", fontFamily: "'Courier New', monospace", color: "#fff", alignItems: "center" }}>
    <div style={{ marginTop: 380, fontSize: 64, fontWeight: 700, background: "#fff", color: "#1a3ab8", padding: "6px 30px" }}>{title}</div>
    <div style={{ fontSize: 40, marginTop: 14 }}>PROTECCIÓN CIVIL · CANAL 9</div>
    <div style={{ position: "absolute", top: 640, left: 70, right: 70, bottom: 260, overflow: "hidden" }}>
      <div style={{ translate: `0 ${Math.max(-99999, 900 - (t - start) * speed)}px` }}>
        {lines.map((l, i) => (
          <div key={i} style={{ fontSize: 52, fontWeight: 700, lineHeight: 1.35, marginBottom: 34, textAlign: "center", color: highlightLast && i === lines.length - 1 ? "#ff4040" : "#fff" }}>{l}</div>
        ))}
      </div>
    </div>
  </AbsoluteFill>
);

/** Programación normal del canal: noticiero, misa, caricatura. */
export const Programa: React.FC<{ t: number; kind: "noticias" | "misa" | "caricatura" }> = ({ t, kind }) => (
  <AbsoluteFill style={{ background: kind === "noticias" ? "#2a3a6a" : kind === "misa" ? "#6a5a3a" : "#3aa86a", alignItems: "center", justifyContent: "center", fontFamily: FONT }}>
    {kind === "noticias" ? (
      <>
        <div style={{ fontSize: 300 }}>🧑‍💼</div>
        <div style={{ position: "absolute", bottom: 420, left: 0, right: 0, background: "#c8102e", color: "#fff", fontSize: 60, fontWeight: 700, padding: "10px 40px" }}>NOTICIAS · CANAL 9</div>
      </>
    ) : kind === "misa" ? (
      <>
        <div style={{ fontSize: 340 }}>⛪</div>
        <div style={{ fontSize: 60, color: "#fff", fontWeight: 700 }}>MISA DOMINICAL</div>
      </>
    ) : (
      <div style={{ fontSize: 300, translate: `0 ${-Math.abs(Math.sin(t * 6)) * 120}px` }}>🐰</div>
    )}
    <div style={{ position: "absolute", right: 60, top: 240, fontSize: 90, fontWeight: 700, color: "#fff", opacity: 0.85 }}>9</div>
  </AbsoluteFill>
);

/** Puerta de entrada vista desde adentro (de día o noche). */
export const Puerta: React.FC<{ t: number; open?: number; night?: boolean }> = ({ open = 0, night = false }) => (
  <Svg>
    <rect x={-460} y={0} width={2000} height={H} fill={night ? "#1a1820" : "#d8c8a0"} />
    <g stroke={INK} strokeWidth={10}>
      <rect x={200} y={500} width={680} height={950} fill={night ? "#0a0a14" : "#f0e8d0"} />
      <g transform={`translate(200 500) scale(${1 - open * 0.85} 1)`}>
        <rect x={0} y={0} width={680} height={950} fill="#6a4a2a" />
        <rect x={80} y={80} width={520} height={340} fill="#7a5a3a" />
        <rect x={80} y={500} width={520} height={360} fill="#7a5a3a" />
        <circle cx={600} cy={480} r={22} fill="#e8c84a" />
      </g>
    </g>
    <rect x={-460} y={1450} width={2000} height={H - 1450} fill={night ? "#2a2018" : "#9a7a5a"} />
  </Svg>
);

/** Pueblo de día. */
export const Pueblo: React.FC<{ t: number }> = () => (
  <Svg>
    <rect x={-460} y={0} width={2000} height={H} fill="#8ac0e0" />
    <path d="M -460 900 Q 0 700 540 820 Q 1000 700 1540 860 L 1540 1100 L -460 1100 Z" fill="#a8b86a" />
    {[-300, 80, 460, 840, 1220].map((x, i) => (
      <g key={i} stroke={INK} strokeWidth={6}>
        <rect x={x} y={900} width={330} height={400} fill={["#e8b08a", "#d8d0a0", "#b8d0e0", "#e8a0a0", "#c8e0b0"][i]} />
        <rect x={x + 120} y={1120} width={90} height={180} fill="#6a4a2a" />
        <path d={`M ${x - 20} 900 L ${x + 165} 780 L ${x + 350} 900 Z`} fill="#b8503a" />
      </g>
    ))}
    <rect x={-460} y={1300} width={2000} height={H - 1300} fill="#c8b890" />
  </Svg>
);
