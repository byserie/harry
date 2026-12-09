import React from "react";
import { AbsoluteFill, Composition, Still } from "remotion";
import { DAudio, DurasVideo } from "./View";
import { Duran } from "./Duran";
import { Space } from "./art";
import { Hero } from "./Hero";
import { Cuarto } from "../fabrica/sets";
import { OpcionesHeroe, OpcionesPersonaje } from "./options";
import full from "../data/duras1.audio.json";
import sMarte from "../data/duras1_s_marte.audio.json";
import sMercurio from "../data/duras1_s_mercurio.audio.json";
import sNeptuno from "../data/duras1_s_neptuno.audio.json";
import sSaturno from "../data/duras1_s_saturno.audio.json";
import sJupiter from "../data/duras1_s_jupiter.audio.json";
import sVenus from "../data/duras1_s_venus.audio.json";
import sRanking from "../data/duras1_s_ranking.audio.json";
import shortsSpec from "../../specs/duras1/shorts.json";

const SHORTS: { id: string; comp: string; audio: DAudio }[] = [
  { id: "duras1_s_marte", comp: "Duras1ShortMarte", audio: sMarte },
  { id: "duras1_s_mercurio", comp: "Duras1ShortMercurio", audio: sMercurio },
  { id: "duras1_s_neptuno", comp: "Duras1ShortNeptuno", audio: sNeptuno },
  { id: "duras1_s_saturno", comp: "Duras1ShortSaturno", audio: sSaturno },
  { id: "duras1_s_jupiter", comp: "Duras1ShortJupiter", audio: sJupiter },
  { id: "duras1_s_venus", comp: "Duras1ShortVenus", audio: sVenus },
  { id: "duras1_s_ranking", comp: "Duras1ShortRanking", audio: sRanking },
];

const Full: React.FC = () => <DurasVideo audio={full as DAudio} audioFile="audio/duras1.wav" />;

const shortComp = (id: string, audio: DAudio) => {
  const spec = shortsSpec.shorts.find((s) => s.id === id)!;
  const C: React.FC = () => <DurasVideo audio={audio} audioFile={`audio/${id}.wav`} short={spec.planet} texts={{ s_hook: spec.hook, s_close: spec.close }} />;
  return C;
};

/** Brunito versión argentina: matero y con gorra. */
const BrunitoArgento: React.FC = () => (
  <AbsoluteFill>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <Cuarto W={1920} H={1080} t={1} />
      <Hero t={0.4} x={420} y={1010} s={1.0} expr="happy" pose="idle" mate />
      <Hero t={1.3} x={960} y={1010} s={1.0} expr="neutral" pose="idle" talk={0.7} act={0.9} mate />
      <Hero t={2.1} x={1500} y={1010} s={1.0} expr="scared" pose="arms" talk={0.5} />
    </svg>
  </AbsoluteFill>
);

/** Hoja del personaje: las caras y estados de Durán. */
const Personaje: React.FC = () => {
  const W = 1920;
  const H = 1080;
  const row: { x: number; label: string; p: Partial<React.ComponentProps<typeof Duran>> }[] = [
    { x: 200, label: "normal", p: { expr: "happy", pose: "wave" } },
    { x: 500, label: "susto", p: { expr: "scared", pose: "arms" } },
    { x: 800, label: "hinchado", p: { expr: "scared", puff: 1, bubbles: 1 } },
    { x: 1100, label: "congelado", p: { expr: "cold", frost: 0.9, pose: "hug" } },
    { x: 1400, label: "quemado", p: { expr: "pain", burn: 0.9 } },
    { x: 1720, label: "fantasma", p: { ghost: true } },
  ];
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <Space W={W} H={H} t={1} />
        {row.map((r) => (
          <g key={r.label}>
            <Duran t={1.3} x={r.x} y={900} s={0.95} {...r.p} />
            <text x={r.x} y={1010} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={44} fill="#fff">
              {r.label}
            </text>
          </g>
        ))}
        <text x={W / 2} y={110} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={84} fill="#9be22f" stroke="#1b1b2f" strokeWidth={10} paintOrder="stroke">
          DURÁN
        </text>
      </svg>
    </AbsoluteFill>
  );
};

export const DurasCompositions: React.FC = () => (
  <>
    <Composition id="Duras1" component={Full} durationInFrames={(full as DAudio).durationInFrames} fps={30} width={1920} height={1080} />
    {SHORTS.map((s) => (
      <Composition key={s.id} id={s.comp} component={shortComp(s.id, s.audio)} durationInFrames={s.audio.durationInFrames} fps={30} width={1080} height={1920} />
    ))}
    <Still id="DurasHeroe" component={OpcionesHeroe} width={1920} height={1080} />
    <Still id="BrunitoArgento" component={BrunitoArgento} width={1920} height={1080} />
    <Still id="DurasOpciones" component={OpcionesPersonaje} width={1920} height={1080} />
    <Still id="DurasPersonaje" component={Personaje} width={1920} height={1080} />
  </>
);
