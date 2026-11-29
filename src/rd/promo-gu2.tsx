import React from "react";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Scene } from "../engine/Scene";
import { CaptionsDyn } from "../lib/CaptionsDyn";
import { AudioData } from "../engine/Part";
import { FONT } from "../lib/font";
import { kf } from "../lib/pose";
import { wordClock } from "../scenes/util";
import { gu2, gu2Audio } from "./gu2";
import promoData from "../data/gu2promo.audio.json";

const promo = promoData as AudioData;
const wc = wordClock(gu2Audio);
const at = (sc: string, word: string, back = 0) => {
  try {
    return Math.max(0, wc(sc, word) - back);
  } catch {
    return 0;
  }
};
/** Para cada línea de la promo: qué escena de la temporada 2 se ve y desde qué segundo. */
const CLIPS: { scene: string; from: number }[] = [
  { scene: "versa1", from: at("versa1", "abierta", 0.3) },
  { scene: "fiscalia3", from: at("fiscalia3", "guarda", 0.2) },
  { scene: "noche1", from: at("noche1", "porton", 0.2) },
  { scene: "bodega3", from: at("bodega3", "puerta", 0.8) },
  { scene: "mic2", from: at("mic2", "botas", 0.5) },
  { scene: "mapa1", from: at("mapa1", "mapa", 0.3) },
];

const Pop: React.FC<{ text: string; color?: string; size?: number; top?: number }> = ({ text, color = "#ffe14d", size = 120, top = 360 }) => {
  const f = useCurrentFrame();
  const k = kf(f / 30, [0, 0.2], [0.4, 1]);
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: top, pointerEvents: "none" }}>
      <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: size, color, WebkitTextStroke: "14px #121220", paintOrder: "stroke fill", scale: String(k), rotate: "-4deg", textAlign: "center", lineHeight: 1, whiteSpace: "pre-line", padding: "0 40px" }}>{text}</div>
    </AbsoluteFill>
  );
};

const POPS = ["🚗 ¿TE ACUERDAS?", "SE TERMINÓ… ¿O NO?", "ALGUIEN TIENE LLAVE 🔑", "LE TIENE MIEDO 😰", "EL GÜERO 😶", ""];

const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const k = kf(t, [0, 0.3], [0, 1]);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", background: `rgba(8,8,18,${0.55 * k})` }}>
      <div style={{ scale: String(0.6 + 0.4 * k), opacity: k, textAlign: "center", fontFamily: FONT, fontWeight: 700 }}>
        <div style={{ fontSize: 70, color: "#fff", WebkitTextStroke: "12px #121220", paintOrder: "stroke fill" }}>🚗 EL CARRO EN LA COCHERA</div>
        <div style={{ fontSize: 136, color: "#ff4a4a", WebkitTextStroke: "16px #121220", paintOrder: "stroke fill", lineHeight: 1, rotate: "-3deg" }}>TEMPORADA 2</div>
        <div style={{ marginTop: 40, display: "inline-flex", alignItems: "center", gap: 20, background: "#ff0033", color: "#fff", fontSize: 64, padding: "18px 44px", borderRadius: 30, border: "8px solid #121220", boxShadow: "0 12px 0 rgba(0,0,0,0.45)", scale: String(1 + 0.04 * Math.sin(t * 8)) }}>
          ▶ YA EN YOUTUBE
        </div>
        <div style={{ marginTop: 34, fontSize: 52, color: "#fff", WebkitTextStroke: "10px #121220", paintOrder: "stroke fill" }}>👉 Búscala en mi perfil</div>
      </div>
    </AbsoluteFill>
  );
};

export const PromoGU2: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {promo.scenes.map((ps, i) => {
      const clip = CLIPS[i];
      const spec = gu2.scenes[clip.scene];
      const off = Math.round(clip.from * 30);
      return (
        <Sequence key={ps.id} from={ps.from} durationInFrames={ps.dur + (i < promo.scenes.length - 1 ? 0 : 0)}>
          <Sequence from={-off}>
            <Scene spec={spec} dyn noSfx />
          </Sequence>
          {POPS[i] ? <Pop text={POPS[i]} /> : null}
        </Sequence>
      );
    })}
    <Sequence from={promo.scenes[5].from + Math.round(2.2 * 30)}>
      <EndCard />
    </Sequence>
    <CaptionsDyn words={promo.words} />
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 40, top: 70, background: "#ff0033", color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 46, padding: "8px 26px", borderRadius: 22, border: "6px solid #121220", rotate: "-4deg" }}>▶ TEMPORADA 2 EN YOUTUBE</div>
    </AbsoluteFill>
    <Audio src={staticFile("audio/gu2promo.wav")} />
  </AbsoluteFill>
);
export const promoGU2Frames = promo.durationInFrames;
