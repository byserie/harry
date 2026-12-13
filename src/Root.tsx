import { Composition, Series, Still } from "remotion";
import { Miniatura, Miniatura1, MiniaturaPeli, Portada, ThumbDef } from "./Thumb";
import { Avatar, Banner } from "./Brand";
import { p2full, p2fullAudio } from "./peli2d/full";
import { p1full, p1fullAudio } from "./peli1d/full";
import { LandCtx, WideCtx } from "./engine/layout";
import { TWD2X } from "./twd/s2extra";
import { ElencoT3, SetsT3 } from "./twd3/elenco";
import { TWD3 } from "./twd3";
import { TWD4 } from "./twd4";
import { CLIPS1 } from "./clips1/clips";
import { CLIPS2 } from "./clips1/clips2";
import { TWD5 } from "./twd5";
import { TWD6 } from "./twd6";
import { TWD7 } from "./twd7";
import { TWD8 } from "./twd8";
import { TWD9 } from "./twd9";
import { TWD10 } from "./twd10";
import { TWD11 } from "./twd11";
import { p3full, p3fullAudio } from "./peli3/full";
import { p4full, p4fullAudio } from "./peli4/full";
import { p5full, p5fullAudio } from "./peli5/full";
import { p6full, p6fullAudio } from "./peli6/full";
import { p7full, p7fullAudio } from "./peli7/full";
import { p8full, p8fullAudio } from "./peli8/full";
import { ShortCompositions } from "./shorts/register";
import { EditCompositions } from "./edits/Edit";
import { MuestraElenco, MuestraJake, MuestraNoche, MuestraNocheYT } from "./avatar/Muestra";
import { avdemo, avdemoAudio } from "./avatar/demo";
import { av1full, av1fullAudio } from "./avatar/av1";
import { av2full, av2fullAudio } from "./avatar/av2";
import { rd2, rd2Audio } from "./rd/rd2";
import { rd3, rd3Audio } from "./rd/rd3";
import { gu2, gu2Audio } from "./rd/gu2";
import { gu3, gu3Audio } from "./rd/gu3";
import { gu4, gu4Audio } from "./rd/gu4";
import { BannerYT } from "./rd/banner";
import { HorrorShort } from "./terror/horror";
import { h4 } from "./terror/h4";
import { h8 } from "./terror/h8";
import { h1, h2, h3, h5, h6, h7, h9, h10 } from "./terror/stories";
import { s7def, s8def } from "./terror/stories2";
import { bz1 } from "./brote/c1";
import { twd1 } from "./twd/c1";
import { w2c1 } from "./twd/s2c1";
import { w2c2 } from "./twd/s2c2";
import { w2c3 } from "./twd/s2c3";
import { w2c4 } from "./twd/s2c4";
import { w2c5 } from "./twd/s2c5";
import { w2c6 } from "./twd/s2c6";
import { w2c7 } from "./twd/s2c7";
import { w2c8 } from "./twd/s2c8";
import { w2c9 } from "./twd/s2c9";
import { w2c10 } from "./twd/s2c10";
import { w2c11 } from "./twd/s2c11";
import { w2c12 } from "./twd/s2c12";
import { w2c13 } from "./twd/s2c13";
import { twd2, twd3, twd4, twd5, twd6 } from "./twd/chapters";
import { PARTE1 } from "./parte1/stories";
import { MiniaturaTWDT1, MiniaturaTWDT2, MiniaturaTWDT3, MiniaturaTWDT4, MiniaturaTWDT5, MiniaturaTWDT6, MiniaturaTWDT7, MiniaturaTWDT8, MiniaturaTWDT9, MiniaturaTWDT10, MiniaturaTWDT11, PortadaTWD, TarjetaCapTWD, TWD_COVERS, TWD2_COVERS, TWD3_COVERS, TWD4_COVERS, TWD5_COVERS, TWD6_COVERS, TWD7_COVERS, TWD8_COVERS, TWD9_COVERS, TWD10_COVERS, TWD11_COVERS } from "./twd/thumbs";
import { s1def, s2def, s3def, s4def, s5def, s6def, s9def, s10def } from "./terror/stories3";
import { Flyer500 } from "./rd/flyer";
import { PromoReto, retoFrames } from "./rd/reto";
import { Promo500, promo500Frames } from "./rd/promo500";
import { CARDS, CardTemporada } from "./rd/cards";
import { PromoGU2, promoGU2Frames } from "./rd/promo-gu2";
import { PortadaGueroTodasTK, MiniaturaGueroTodas2, GUERO4_COVERS, MiniaturaGuero4, PortadaGuero4, GUERO3C_COVERS, GUERO2C_COVERS, GUERO2B_COVERS, MiniaturaGuero2b, GUERO_COVERS, GUERO3_COVERS, MiniaturaGuero2, MiniaturaGuero3, MiniaturaGueroTodas, PortadaGuero, PortadaGuero3 } from "./rd/thumbs4";
import { COVERS, MiniaturaMarines, PortadaShort } from "./rd/world";
import { MITAD_COVERS, MiniaturaMitad, PortadaMitad } from "./rd/thumbs3";
import { TestScene } from "./scenes/TestScene";
import { Part } from "./engine/Part";
import { part1, part1Audio } from "./scenes/part1";
import { part2, part2Audio } from "./scenes/part2";
import { part3, part3Audio } from "./scenes/part3";
import { part4, part4Audio } from "./scenes/part4";
import { part5, part5Audio } from "./scenes/part5";
import { p2part1, p2part1Audio } from "./peli2/part1";
import { p2part2, p2part2Audio } from "./peli2/part2";
import { p2part3, p2part3Audio } from "./peli2/part3";
import { p2part4, p2part4Audio } from "./peli2/part4";
import { p2part5, p2part5Audio } from "./peli2/part5";
import { p2dpart1, p2dpart1Audio } from "./peli2d/part1";
import { p2dpart2, p2dpart2Audio } from "./peli2d/part2";
import { p2dpart3, p2dpart3Audio } from "./peli2d/part3";
import { p2dpart4, p2dpart4Audio } from "./peli2d/part4";
import { p2dpart5, p2dpart5Audio } from "./peli2d/part5";

const Parte1 = () => <Part spec={part1} audio={part1Audio} audioFile="audio/part1.wav" />;
const Parte2 = () => <Part spec={part2} audio={part2Audio} audioFile="audio/part2.wav" />;
const Parte3 = () => <Part spec={part3} audio={part3Audio} audioFile="audio/part3.wav" />;
const Parte4 = () => <Part spec={part4} audio={part4Audio} audioFile="audio/part4.wav" />;
const Parte5 = () => <Part spec={part5} audio={part5Audio} audioFile="audio/part5.wav" />;

const P2Parte1 = () => <Part spec={p2part1} audio={p2part1Audio} audioFile="audio/p2part1.wav" />;

const P2Parte2 = () => <Part spec={p2part2} audio={p2part2Audio} audioFile="audio/p2part2.wav" />;
const P2Parte3 = () => <Part spec={p2part3} audio={p2part3Audio} audioFile="audio/p2part3.wav" />;

const P2Parte4 = () => <Part spec={p2part4} audio={p2part4Audio} audioFile="audio/p2part4.wav" />;
const P2Parte5 = () => <Part spec={p2part5} audio={p2part5Audio} audioFile="audio/p2part5.wav" />;

const P2DParte1 = () => <Part spec={p2dpart1} audio={p2dpart1Audio} audioFile="audio/p2dpart1.wav" />;
const P2DParte2 = () => <Part spec={p2dpart2} audio={p2dpart2Audio} audioFile="audio/p2dpart2.wav" />;
const P2DParte3 = () => <Part spec={p2dpart3} audio={p2dpart3Audio} audioFile="audio/p2dpart3.wav" />;
const P2DParte4 = () => <Part spec={p2dpart4} audio={p2dpart4Audio} audioFile="audio/p2dpart4.wav" />;
const P2DParte5 = () => <Part spec={p2dpart5} audio={p2dpart5Audio} audioFile="audio/p2dpart5.wav" />;

const P2DCompleta = () => (
  <Series>
    <Series.Sequence durationInFrames={p2dpart1Audio.durationInFrames}><P2DParte1 /></Series.Sequence>
    <Series.Sequence durationInFrames={p2dpart2Audio.durationInFrames}><P2DParte2 /></Series.Sequence>
    <Series.Sequence durationInFrames={p2dpart3Audio.durationInFrames}><P2DParte3 /></Series.Sequence>
    <Series.Sequence durationInFrames={p2dpart4Audio.durationInFrames}><P2DParte4 /></Series.Sequence>
    <Series.Sequence durationInFrames={p2dpart5Audio.durationInFrames}><P2DParte5 /></Series.Sequence>
  </Series>
);
const TOTAL_P2D = [p2dpart1Audio, p2dpart2Audio, p2dpart3Audio, p2dpart4Audio, p2dpart5Audio].reduce((a, b) => a + b.durationInFrames, 0);

const P2Full = () => <Part spec={p2full} audio={p2fullAudio} audioFile="audio/p2full.wav" />;

const P1Full = () => <Part spec={p1full} audio={p1fullAudio} audioFile="audio/p1full.wav" />;

const P1FullLand = () => (
  <LandCtx.Provider value>
    <P1Full />
  </LandCtx.Provider>
);
const P2FullLand = () => (
  <LandCtx.Provider value>
    <P2Full />
  </LandCtx.Provider>
);

const P3Full = () => <Part spec={p3full} audio={p3fullAudio} audioFile="audio/p3full.wav" />;
const P3FullLand = () => (
  <LandCtx.Provider value>
    <P3Full />
  </LandCtx.Provider>
);

const P4Full = () => <Part spec={p4full} audio={p4fullAudio} audioFile="audio/p4full.wav" />;
const P4FullLand = () => (
  <LandCtx.Provider value>
    <P4Full />
  </LandCtx.Provider>
);

const P5Full = () => <Part spec={p5full} audio={p5fullAudio} audioFile="audio/p5full.wav" />;
const P5FullLand = () => (
  <LandCtx.Provider value>
    <P5Full />
  </LandCtx.Provider>
);

const P6Full = () => <Part spec={p6full} audio={p6fullAudio} audioFile="audio/p6full.wav" />;
const P6FullLand = () => (
  <LandCtx.Provider value>
    <P6Full />
  </LandCtx.Provider>
);

const P7Full = () => <Part spec={p7full} audio={p7fullAudio} audioFile="audio/p7full.wav" />;
const P7FullLand = () => (
  <LandCtx.Provider value>
    <P7Full />
  </LandCtx.Provider>
);

const P8Full = () => <Part spec={p8full} audio={p8fullAudio} audioFile="audio/p8full.wav" />;
const P8FullLand = () => (
  <LandCtx.Provider value>
    <P8Full />
  </LandCtx.Provider>
);

const V = { fps: 30, width: 1080, height: 1920 };
const AV1Full = () => <Part spec={av1full} audio={av1fullAudio} audioFile="audio/av1full.wav" />;
const AV1FullYT = () => (
  <LandCtx.Provider value>
    <WideCtx.Provider value>
      <AV1Full />
    </WideCtx.Provider>
  </LandCtx.Provider>
);
const AV2Full = () => <Part spec={av2full} audio={av2fullAudio} audioFile="audio/av2full.wav" />;
const AV2FullYT = () => (
  <LandCtx.Provider value>
    <WideCtx.Provider value>
      <AV2Full />
    </WideCtx.Provider>
  </LandCtx.Provider>
);
const RD2 = () => <Part spec={rd2} audio={rd2Audio} audioFile="audio/rd2.wav" />;
const RD2YT = () => (
  <LandCtx.Provider value>
    <WideCtx.Provider value>
      <RD2 />
    </WideCtx.Provider>
  </LandCtx.Provider>
);
const GU2 = () => <Part spec={gu2} audio={gu2Audio} audioFile="audio/gu2.wav" />;
const GU2YT = () => (
  <LandCtx.Provider value>
    <WideCtx.Provider value>
      <GU2 />
    </WideCtx.Provider>
  </LandCtx.Provider>
);
const GU3YT = () => (
  <LandCtx.Provider value>
    <WideCtx.Provider value>
      <Part spec={gu3} audio={gu3Audio} audioFile="audio/gu3.wav" />
    </WideCtx.Provider>
  </LandCtx.Provider>
);
const GU4YT = () => (
  <LandCtx.Provider value>
    <WideCtx.Provider value>
      <Part spec={gu4} audio={gu4Audio} audioFile="audio/gu4.wav" />
    </WideCtx.Provider>
  </LandCtx.Provider>
);
const RD3 = () => <Part spec={rd3} audio={rd3Audio} audioFile="audio/rd3.wav" />;
const RD3YT = () => (
  <LandCtx.Provider value>
    <WideCtx.Provider value>
      <RD3 />
    </WideCtx.Provider>
  </LandCtx.Provider>
);
const AvDemo = () => <Part spec={avdemo} audio={avdemoAudio} audioFile="audio/avdemo.wav" />;
const AvDemoYT = () => (
  <LandCtx.Provider value>
    <WideCtx.Provider value>
      <AvDemo />
    </WideCtx.Provider>
  </LandCtx.Provider>
);

const THUMBS: Record<string, ThumbDef> = {
  Miniatura3: { scene: p3full.scenes.ciervo, t: 9.5, y: 640, l1: "EL PRISIONERO", l2: "DE AZKABAN", c2: "#8fd3ff", badge: "¡EN 5 MINUTOS!", bg: "#101830" },
  Miniatura4: { scene: p4full.scenes.dragon, t: 2.9, y: 640, l1: "EL CÁLIZ", l2: "DE FUEGO", c2: "#ff7a3b", badge: "¡EN 4 MINUTOS!", bg: "#301010" },
  Miniatura5: { scene: p5full.scenes.duelo, t: 4.6, y: 640, l1: "LA ORDEN", l2: "DEL FÉNIX", c2: "#ff6b6b", badge: "¡EN 4 MINUTOS!", bg: "#201028" },
  Miniatura6: { scene: p6full.scenes.cueva, t: 14.8, y: 640, l1: "EL MISTERIO", l2: "DEL PRÍNCIPE", c2: "#7dff9a", badge: "¡EN 3 MINUTOS!", bg: "#0d2a22" },
  Miniatura7: { scene: p7full.scenes.cierva, t: 8.0, y: 640, l1: "LAS RELIQUIAS", l2: "PARTE 1", c2: "#c9a0ff", badge: "¡EN 3 MINUTOS!", bg: "#1a1030" },
  Miniatura8: { scene: p8full.scenes.duelo, t: 10.5, y: 640, l1: "LAS RELIQUIAS", l2: "PARTE 2", c2: "#ff6b6b", badge: "¡EL FINAL!", bg: "#200a0a" },
};
const thumbComps = Object.fromEntries(Object.entries(THUMBS).map(([id, d]) => [id, () => <MiniaturaPeli d={d} />]));

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="Prueba" component={TestScene} durationInFrames={150} {...V} />
      <Composition id="Parte1" component={Parte1} durationInFrames={part1Audio.durationInFrames} {...V} />
      <Composition id="Parte2" component={Parte2} durationInFrames={part2Audio.durationInFrames} {...V} />
      <Composition id="Parte3" component={Parte3} durationInFrames={part3Audio.durationInFrames} {...V} />
      <Composition id="Parte4" component={Parte4} durationInFrames={part4Audio.durationInFrames} {...V} />
      <Composition id="Parte5" component={Parte5} durationInFrames={part5Audio.durationInFrames} {...V} />
      <Composition id="P2Parte1" component={P2Parte1} durationInFrames={p2part1Audio.durationInFrames} {...V} />
      <Composition id="P2Parte2" component={P2Parte2} durationInFrames={p2part2Audio.durationInFrames} {...V} />
      <Composition id="P2Parte3" component={P2Parte3} durationInFrames={p2part3Audio.durationInFrames} {...V} />
      <Composition id="P2Parte4" component={P2Parte4} durationInFrames={p2part4Audio.durationInFrames} {...V} />
      <Composition id="P2Parte5" component={P2Parte5} durationInFrames={p2part5Audio.durationInFrames} {...V} />
      <Composition id="P2DParte1" component={P2DParte1} durationInFrames={p2dpart1Audio.durationInFrames} {...V} />
      <Composition id="P2DParte2" component={P2DParte2} durationInFrames={p2dpart2Audio.durationInFrames} {...V} />
      <Composition id="P2DParte3" component={P2DParte3} durationInFrames={p2dpart3Audio.durationInFrames} {...V} />
      <Composition id="P2DParte4" component={P2DParte4} durationInFrames={p2dpart4Audio.durationInFrames} {...V} />
      <Composition id="P2DParte5" component={P2DParte5} durationInFrames={p2dpart5Audio.durationInFrames} {...V} />
      <Composition id="P2DCompleta" component={P2DCompleta} durationInFrames={TOTAL_P2D} {...V} />
      <Composition id="P2Full" component={P2Full} durationInFrames={p2fullAudio.durationInFrames} {...V} />
      <Still id="Miniatura" component={Miniatura} width={1280} height={720} />
      <Still id="Portada" component={Portada} width={1080} height={1920} />
      <Composition id="P1Full" component={P1Full} durationInFrames={p1fullAudio.durationInFrames} {...V} />
      <Composition id="P1FullYT" component={P1FullLand} durationInFrames={p1fullAudio.durationInFrames} fps={30} width={1920} height={1080} />
      <Composition id="P2FullYT" component={P2FullLand} durationInFrames={p2fullAudio.durationInFrames} fps={30} width={1920} height={1080} />
      <Still id="Avatar" component={Avatar} width={800} height={800} />
      <Still id="BannerCanal" component={Banner} width={2560} height={1440} />
      <Still id="Miniatura1" component={Miniatura1} width={1280} height={720} />
      <Composition id="P3Full" component={P3Full} durationInFrames={p3fullAudio.durationInFrames} {...V} />
      <Composition id="P3FullYT" component={P3FullLand} durationInFrames={p3fullAudio.durationInFrames} fps={30} width={1920} height={1080} />
      <Composition id="P4FullYT" component={P4FullLand} durationInFrames={p4fullAudio.durationInFrames} fps={30} width={1920} height={1080} />
      <Composition id="P5FullYT" component={P5FullLand} durationInFrames={p5fullAudio.durationInFrames} fps={30} width={1920} height={1080} />
      <Composition id="P6FullYT" component={P6FullLand} durationInFrames={p6fullAudio.durationInFrames} fps={30} width={1920} height={1080} />
      <Composition id="P7FullYT" component={P7FullLand} durationInFrames={p7fullAudio.durationInFrames} fps={30} width={1920} height={1080} />
      <Composition id="P8FullYT" component={P8FullLand} durationInFrames={p8fullAudio.durationInFrames} fps={30} width={1920} height={1080} />
      {Object.entries(thumbComps).map(([id, C]) => (
        <Still key={id} id={id} component={C} width={1280} height={720} />
      ))}
      <Composition id="AvMuestraNoche" component={MuestraNoche} durationInFrames={150} {...V} />
      <Composition id="AvMuestraNocheYT" component={MuestraNocheYT} durationInFrames={150} fps={30} width={1920} height={1080} />
      <Composition id="AV1FullYT" component={AV1FullYT} durationInFrames={av1fullAudio.durationInFrames} fps={30} width={1920} height={1080} />
      <Composition id="AV1Full" component={AV1Full} durationInFrames={av1fullAudio.durationInFrames} {...V} />
      <Composition id="AV2FullYT" component={AV2FullYT} durationInFrames={av2fullAudio.durationInFrames} fps={30} width={1920} height={1080} />
      {COVERS.map((d, i) => (
        <Still key={i} id={`PortadaRD${i + 1}`} component={() => <PortadaShort d={d} />} width={1080} height={1920} />
      ))}
      <Still id="MiniaturaMarines" component={MiniaturaMarines} width={1280} height={720} />
      {GUERO2C_COVERS.map((d, i) => (
        <Still key={`g2c${i}`} id={`PortadaGU2c${i + 1}`} component={() => <PortadaGuero d={d} />} width={1080} height={1920} />
      ))}
      {GUERO3C_COVERS.map((d, i) => (
        <Still key={`g3c${i}`} id={`PortadaG3c${i + 1}`} component={() => <PortadaGuero3 d={d} />} width={1080} height={1920} />
      ))}
      <Still id="MiniaturaGueroTodas2" component={MiniaturaGueroTodas2} width={1280} height={720} />
      <Still id="PortadaGueroTodasTK" component={PortadaGueroTodasTK} width={1080} height={1920} />
      <Still id="MiniaturaGuero4" component={MiniaturaGuero4} width={1280} height={720} />
      {GUERO4_COVERS.map((d, i) => (
        <Still key={`g4${i}`} id={`PortadaG4${i + 1}`} component={() => <PortadaGuero4 d={d} />} width={1080} height={1920} />
      ))}
      <Still id="MiniaturaGuero2b" component={MiniaturaGuero2b} width={1280} height={720} />
      {GUERO2B_COVERS.map((d, i) => (
        <Still key={`g2b${i}`} id={`PortadaGU2b${i + 2}`} component={() => <PortadaGuero d={d} />} width={1080} height={1920} />
      ))}
      <Still id="MiniaturaGuero3" component={MiniaturaGuero3} width={1280} height={720} />
      <Still id="MiniaturaGueroTodas" component={MiniaturaGueroTodas} width={1280} height={720} />
      {GUERO3_COVERS.map((d, i) => (
        <Still key={`g3${i}`} id={`PortadaG3${i + 1}`} component={() => <PortadaGuero3 d={d} />} width={1080} height={1920} />
      ))}
      <Still id="MiniaturaGuero2" component={MiniaturaGuero2} width={1280} height={720} />
      {GUERO_COVERS.map((d, i) => (
        <Still key={`gu${i}`} id={`PortadaGU${i + 1}`} component={() => <PortadaGuero d={d} />} width={1080} height={1920} />
      ))}
      <Still id="MiniaturaMitad" component={MiniaturaMitad} width={1280} height={720} />
      {MITAD_COVERS.map((d, i) => (
        <Still key={`mi${i}`} id={`PortadaMI${i + 1}`} component={() => <PortadaMitad d={d} />} width={1080} height={1920} />
      ))}
      {CARDS.map((c) => (
        <Still key={c.n} id={`CardT${c.n}`} component={() => <CardTemporada n={c.n} title={c.title} />} width={1920} height={1080} />
      ))}
      <Still id="Flyer500" component={() => <Flyer500 />} width={1080} height={1920} />
      <Still id="Flyer500TK" component={() => <Flyer500 tk />} width={1080} height={1920} />
      <Still id="Flyer500Cuadrado" component={() => <Flyer500 square />} width={1080} height={1080} />
      <Still id="MiniaturaTWDT1" component={MiniaturaTWDT1} width={1280} height={720} />
      <Still id="MiniaturaTWDT2" component={MiniaturaTWDT2} width={1280} height={720} />
      <Still id="MiniaturaTWDT3" component={MiniaturaTWDT3} width={1280} height={720} />
      <Still id="MiniaturaTWDT4" component={MiniaturaTWDT4} width={1280} height={720} />
      {TWD4_COVERS.map((d, i) => (
        <Still key={`twd4${i}`} id={`PortadaTWD4c${i + 1}`} component={() => <PortadaTWD d={d} />} width={1080} height={1920} />
      ))}
      <Still id="MiniaturaTWDT5" component={MiniaturaTWDT5} width={1280} height={720} />
      {TWD5_COVERS.map((d, i) => (
        <Still key={`twd5${i}`} id={`PortadaTWD5c${i + 1}`} component={() => <PortadaTWD d={d} />} width={1080} height={1920} />
      ))}
      <Still id="MiniaturaTWDT6" component={MiniaturaTWDT6} width={1280} height={720} />
      <Still id="MiniaturaTWDT7" component={MiniaturaTWDT7} width={1280} height={720} />
      {TWD6_COVERS.map((d, i) => (
        <Still key={`twd6${i}`} id={`PortadaTWD6c${i + 1}`} component={() => <PortadaTWD d={d} />} width={1080} height={1920} />
      ))}
      {TWD7_COVERS.map((d, i) => (
        <Still key={`twd7${i}`} id={`PortadaTWD7c${i + 1}`} component={() => <PortadaTWD d={d} />} width={1080} height={1920} />
      ))}
      <Still id="MiniaturaTWDT8" component={MiniaturaTWDT8} width={1280} height={720} />
      <Still id="MiniaturaTWDT9" component={MiniaturaTWDT9} width={1280} height={720} />
      {TWD9_COVERS.map((d, i) => (
        <Still key={`twd9${i}`} id={`PortadaTWD9c${i + 1}`} component={() => <PortadaTWD d={d} />} width={1080} height={1920} />
      ))}
      <Still id="MiniaturaTWDT10" component={MiniaturaTWDT10} width={1280} height={720} />
      {TWD10_COVERS.map((d, i) => (
        <Still key={`twd10${i}`} id={`PortadaTWD10c${i + 1}`} component={() => <PortadaTWD d={d} />} width={1080} height={1920} />
      ))}
      <Still id="MiniaturaTWDT11" component={MiniaturaTWDT11} width={1280} height={720} />
      {TWD11_COVERS.map((d, i) => (
        <Still key={`twd11${i}`} id={`PortadaTWD11c${i + 1}`} component={() => <PortadaTWD d={d} />} width={1080} height={1920} />
      ))}
      {TWD8_COVERS.map((d, i) => (
        <Still key={`twd8${i}`} id={`PortadaTWD8c${i + 1}`} component={() => <PortadaTWD d={d} />} width={1080} height={1920} />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => <Still key={`tc${i}`} id={`TarjetaTWD${i + 1}`} component={() => <TarjetaCapTWD i={i} />} width={2560} height={1440} />)}
      {TWD_COVERS.map((d, i) => (
        <Still key={`twd${i}`} id={`PortadaTWD${i + 1}`} component={() => <PortadaTWD d={d} />} width={1080} height={1920} />
      ))}
      {TWD2_COVERS.map((d, i) => (
        <Still key={`twd2${i}`} id={`PortadaTWD2c${i + 1}`} component={() => <PortadaTWD d={d} />} width={1080} height={1920} />
      ))}
      {TWD3_COVERS.map((d, i) => (
        <Still key={`twd3${i}`} id={`PortadaTWD3c${i + 1}`} component={() => <PortadaTWD d={d} />} width={1080} height={1920} />
      ))}
      <Still id="BannerYT" component={BannerYT} width={2560} height={1440} />
      {[h1, h2, h3, h4, h5, h6, h7, h8, h9, h10, s1def, s2def, s3def, s4def, s5def, s6def, s7def, s8def, s9def, s10def, bz1, twd1, twd2, twd3, twd4, twd5, twd6, w2c1, w2c2, w2c3, w2c4, w2c5, w2c6, w2c7, w2c8, w2c9, w2c10, w2c11, w2c12, w2c13, ...PARTE1].map((d) => (
        <Composition key={d.id} id={`Terror-${d.id}`} component={() => <HorrorShort def={d} />} durationInFrames={d.audio.durationInFrames} fps={30} width={1080} height={1920} />
      ))}
      {[twd1, twd2, twd3, twd4, twd5, twd6, w2c1, w2c2, w2c3, w2c4, w2c5, w2c6, w2c7, w2c8, w2c9, w2c10, w2c11, w2c12, w2c13].map((d) => (
        <Composition key={`L${d.id}`} id={`TerrorL-${d.id}`} component={() => <HorrorShort def={d} noBadge />} durationInFrames={d.audio.durationInFrames} fps={30} width={1080} height={1920} />
      ))}
      {TWD3.map((d) => (
        <Composition key={`T3${d.id}`} id={`Terror-${d.id}`} component={() => <HorrorShort def={d} />} durationInFrames={d.audio.durationInFrames} fps={30} width={1080} height={1920} />
      ))}
      {TWD3.map((d) => (
        <Composition key={`T3W${d.id}`} id={`TerrorW-${d.id}`} component={() => <LandCtx.Provider value><WideCtx.Provider value><HorrorShort def={d} noBadge /></WideCtx.Provider></LandCtx.Provider>} durationInFrames={d.audio.durationInFrames} fps={30} width={1920} height={1080} />
      ))}
      {[...CLIPS1, ...CLIPS2].map((d) => (
        <Composition key={`C1${d.id}`} id={`Terror-${d.id}`} component={() => <HorrorShort def={d} />} durationInFrames={d.audio.durationInFrames} fps={30} width={1080} height={1920} />
      ))}
      {TWD4.map((d) => (
        <Composition key={`T4${d.id}`} id={`Terror-${d.id}`} component={() => <HorrorShort def={d} />} durationInFrames={d.audio.durationInFrames} fps={30} width={1080} height={1920} />
      ))}
      {TWD4.map((d) => (
        <Composition key={`T4W${d.id}`} id={`TerrorW-${d.id}`} component={() => <LandCtx.Provider value><WideCtx.Provider value><HorrorShort def={d} noBadge /></WideCtx.Provider></LandCtx.Provider>} durationInFrames={d.audio.durationInFrames} fps={30} width={1920} height={1080} />
      ))}
      {TWD5.map((d) => (
        <Composition key={`T5${d.id}`} id={`Terror-${d.id}`} component={() => <HorrorShort def={d} />} durationInFrames={d.audio.durationInFrames} fps={30} width={1080} height={1920} />
      ))}
      {TWD5.map((d) => (
        <Composition key={`T5W${d.id}`} id={`TerrorW-${d.id}`} component={() => <LandCtx.Provider value><WideCtx.Provider value><HorrorShort def={d} noBadge /></WideCtx.Provider></LandCtx.Provider>} durationInFrames={d.audio.durationInFrames} fps={30} width={1920} height={1080} />
      ))}
      {TWD6.map((d) => (
        <Composition key={`T6${d.id}`} id={`Terror-${d.id}`} component={() => <HorrorShort def={d} />} durationInFrames={d.audio.durationInFrames} fps={30} width={1080} height={1920} />
      ))}
      {TWD6.map((d) => (
        <Composition key={`T6W${d.id}`} id={`TerrorW-${d.id}`} component={() => <LandCtx.Provider value><WideCtx.Provider value><HorrorShort def={d} noBadge /></WideCtx.Provider></LandCtx.Provider>} durationInFrames={d.audio.durationInFrames} fps={30} width={1920} height={1080} />
      ))}
      {TWD7.map((d) => (
        <Composition key={`T7${d.id}`} id={`Terror-${d.id}`} component={() => <HorrorShort def={d} />} durationInFrames={d.audio.durationInFrames} fps={30} width={1080} height={1920} />
      ))}
      {TWD7.map((d) => (
        <Composition key={`T7W${d.id}`} id={`TerrorW-${d.id}`} component={() => <LandCtx.Provider value><WideCtx.Provider value><HorrorShort def={d} noBadge /></WideCtx.Provider></LandCtx.Provider>} durationInFrames={d.audio.durationInFrames} fps={30} width={1920} height={1080} />
      ))}
      {TWD8.map((d) => (
        <Composition key={`T8${d.id}`} id={`Terror-${d.id}`} component={() => <HorrorShort def={d} />} durationInFrames={d.audio.durationInFrames} fps={30} width={1080} height={1920} />
      ))}
      {TWD8.map((d) => (
        <Composition key={`T8W${d.id}`} id={`TerrorW-${d.id}`} component={() => <LandCtx.Provider value><WideCtx.Provider value><HorrorShort def={d} noBadge /></WideCtx.Provider></LandCtx.Provider>} durationInFrames={d.audio.durationInFrames} fps={30} width={1920} height={1080} />
      ))}
      {TWD9.map((d) => (
        <Composition key={`T9${d.id}`} id={`Terror-${d.id}`} component={() => <HorrorShort def={d} />} durationInFrames={d.audio.durationInFrames} fps={30} width={1080} height={1920} />
      ))}
      {TWD9.map((d) => (
        <Composition key={`T9W${d.id}`} id={`TerrorW-${d.id}`} component={() => <LandCtx.Provider value><WideCtx.Provider value><HorrorShort def={d} noBadge /></WideCtx.Provider></LandCtx.Provider>} durationInFrames={d.audio.durationInFrames} fps={30} width={1920} height={1080} />
      ))}
      {TWD10.map((d) => (
        <Composition key={`T10${d.id}`} id={`Terror-${d.id}`} component={() => <HorrorShort def={d} />} durationInFrames={d.audio.durationInFrames} fps={30} width={1080} height={1920} />
      ))}
      {TWD10.map((d) => (
        <Composition key={`T10W${d.id}`} id={`TerrorW-${d.id}`} component={() => <LandCtx.Provider value><WideCtx.Provider value><HorrorShort def={d} noBadge /></WideCtx.Provider></LandCtx.Provider>} durationInFrames={d.audio.durationInFrames} fps={30} width={1920} height={1080} />
      ))}
      {TWD11.map((d) => (
        <Composition key={`T11${d.id}`} id={`Terror-${d.id}`} component={() => <HorrorShort def={d} />} durationInFrames={d.audio.durationInFrames} fps={30} width={1080} height={1920} />
      ))}
      {TWD11.map((d) => (
        <Composition key={`T11W${d.id}`} id={`TerrorW-${d.id}`} component={() => <LandCtx.Provider value><WideCtx.Provider value><HorrorShort def={d} noBadge /></WideCtx.Provider></LandCtx.Provider>} durationInFrames={d.audio.durationInFrames} fps={30} width={1920} height={1080} />
      ))}
      {TWD2X.map((d) => (
        <Composition key={`V${d.id}`} id={`Terror-${d.id}`} component={() => <HorrorShort def={d} />} durationInFrames={d.audio.durationInFrames} fps={30} width={1080} height={1920} />
      ))}
      {[w2c1, w2c2, w2c3, w2c4, w2c5, w2c6, w2c7, w2c8, w2c9, w2c10, w2c11, w2c12, w2c13, ...TWD2X].map((d) => (
        <Composition key={`W${d.id}`} id={`TerrorW-${d.id}`} component={() => <LandCtx.Provider value><WideCtx.Provider value><HorrorShort def={d} noBadge /></WideCtx.Provider></LandCtx.Provider>} durationInFrames={d.audio.durationInFrames} fps={30} width={1920} height={1080} />
      ))}
      <Composition id="SetsT3" component={SetsT3} durationInFrames={30} fps={30} width={1920} height={1080} />
      <Composition id="ElencoT3" component={ElencoT3} durationInFrames={30} fps={30} width={1920} height={1080} />
      <Composition id="PromoReto" component={PromoReto} durationInFrames={retoFrames} fps={30} width={1080} height={1920} />
      <Composition id="Promo500" component={Promo500} durationInFrames={promo500Frames} fps={30} width={1080} height={1920} />
      <Composition id="PromoGU2" component={PromoGU2} durationInFrames={promoGU2Frames} fps={30} width={1080} height={1920} />
      <Composition id="Guero4YT" component={GU4YT} durationInFrames={gu4Audio.durationInFrames} fps={30} width={1920} height={1080} />
      <Composition id="Guero3YT" component={GU3YT} durationInFrames={gu3Audio.durationInFrames} fps={30} width={1920} height={1080} />
      <Composition id="Guero2YT" component={GU2YT} durationInFrames={gu2Audio.durationInFrames} fps={30} width={1920} height={1080} />
      <Composition id="HistoriaMitadYT" component={RD3YT} durationInFrames={rd3Audio.durationInFrames} fps={30} width={1920} height={1080} />
      <Composition id="HistoriaMarinesYT" component={RD2YT} durationInFrames={rd2Audio.durationInFrames} fps={30} width={1920} height={1080} />
      <Composition id="AvDemoYT" component={AvDemoYT} durationInFrames={avdemoAudio.durationInFrames} fps={30} width={1920} height={1080} />
      <Composition id="AvDemo" component={AvDemo} durationInFrames={avdemoAudio.durationInFrames} {...V} />
      <Composition id="AvMuestraJake" component={MuestraJake} durationInFrames={60} {...V} />
      <Composition id="AvMuestraElenco" component={MuestraElenco} durationInFrames={60} {...V} />
      <ShortCompositions />
      <EditCompositions />
    </>
  );
};
