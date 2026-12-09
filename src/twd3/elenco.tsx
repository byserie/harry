import React from "react";
import { AbsoluteFill } from "remotion";
import { Scene } from "../engine/Scene";
import { CharTrack, SceneSpec } from "../engine/types";
import { LandCtx, WideCtx } from "../engine/layout";

const IDS = (process.env.REMOTION_ELENCO ? ["carter","spencer","ronA","carl6","denise","eastman","lobo","jesus","gregory","ethan","dwight","sherry","tina","paula","negan","tobin","heath","salv1","salv2","reino","maggie6"] : ["rick3", "carl3", "lori3", "lorib", "daryl3", "glenn3", "hershel3", "carol3", "gob", "gob2", "merle3", "milton", "martinez", "tyreese", "sasha", "axel", "oscar", "tomas", "andrew", "bigtiny", "penny", "pennyb", "morgan3", "zguardia", "zpreso", "zmerle", "soldado3", "michonne", "maggie", "beth", "andrea", "tdog"]) as CharTrack["who"][];
const spec: SceneSpec = {
  bg: () => <AbsoluteFill style={{ background: "#2a2a3a" }} />,
  chars: process.env.REMOTION_ELENCO ? IDS.slice(Number(process.env.REMOTION_ELENCO) * 7, Number(process.env.REMOTION_ELENCO) * 7 + 7).map((who, i) => ({ who, label: who, x: -230 + i * 240, y: 1300, s: 1.6, acts: [] })) : IDS.map((who, i) => ({ who, label: who, x: -200 + (i % 8) * 500, y: 1300 + Math.floor(i / 8) * 900, s: 1.6, acts: [] })),
};
export const ElencoT3: React.FC = () => (
  <LandCtx.Provider value>
    <WideCtx.Provider value>
      <Scene spec={{ ...spec, autoCam: false, cam: [{ t: 0, z: 1, x: 540, y: 1000 }] }} first />
    </WideCtx.Provider>
  </LandCtx.Provider>
);

import { useCurrentFrame } from "remotion";
import { Arena, Calderas, CalleTrampas, Cafeteria, Celdas, CuartoMorgan, CuartoTortura, DeptoGob, Deposito, Foso, Guarderia, Helicoptero, MuroWoodbury, Pasillo, Prision, PrisionLejos, Puente, Woodbury } from "./sets4";
const SETS = [
  (t: number) => <Prision t={t} walkers={1} />, (t: number) => <Prision t={t} night fire={0.6} smoke={0.5} truck={500} gateOpen />, (t: number) => <PrisionLejos t={t} />, (t: number) => <Pasillo t={t} lights={[100]} />,
  (t: number) => <Pasillo t={t} alarm />, (t: number) => <Celdas t={t} />, (t: number) => <Cafeteria t={t} />, (t: number) => <Calderas t={t} ring />,
  (t: number) => <Woodbury t={t} crowd={1} />, (t: number) => <Woodbury t={t} night />, (t: number) => <MuroWoodbury t={t} />, (t: number) => <DeptoGob t={t} />,
  (t: number) => <Arena t={t} />, (t: number) => <Helicoptero t={t} />, (t: number) => <Guarderia t={t} />, (t: number) => <CuartoMorgan t={t} />,
  (t: number) => <CalleTrampas t={t} />, (t: number) => <Deposito t={t} door={1} />, (t: number) => <Foso t={t} fire={1} />, (t: number) => <CuartoTortura t={t} />, (t: number) => <Puente t={t} />,
];
export const SetsT3: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <LandCtx.Provider value>
      <WideCtx.Provider value>
        <Scene spec={{ bg: ({ t }) => SETS[f % SETS.length](t), chars: [], autoCam: false, cam: [{ t: 0, z: 1, x: 540, y: 1000 }] }} first />
      </WideCtx.Provider>
    </LandCtx.Provider>
  );
};
