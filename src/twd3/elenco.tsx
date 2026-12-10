import React from "react";
import { AbsoluteFill } from "remotion";
import { Scene } from "../engine/Scene";
import { CharTrack, SceneSpec } from "../engine/types";
import { LandCtx, WideCtx } from "../engine/layout";
import { CampSusu, Carreta, Cementerio, Frontera, LagoHelado, Museo, Nieve, Perro, Puente as Puente9, Tronco } from "../twd9/sets10";

const IDS = (process.env.REMOTION_ELENCO ? ["magna","yumiko","connie","kelly","luke","alpha","beta","lydia","henry9","judith","earl","ken","daryl9","negan9","carol9","alden","tammy","jocelyn","susu","michonne","ezequiel"] : ["rick3", "carl3", "lori3", "lorib", "daryl3", "glenn3", "hershel3", "carol3", "gob", "gob2", "merle3", "milton", "martinez", "tyreese", "sasha", "axel", "oscar", "tomas", "andrew", "bigtiny", "penny", "pennyb", "morgan3", "zguardia", "zpreso", "zmerle", "soldado3", "michonne", "maggie", "beth", "andrea", "tdog"]) as CharTrack["who"][];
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
import { Alcantarilla, Ametralladora, CampoBatalla, Contenedor, Enfermeria, Llamas, Pantano, RodanteAdentro } from "../twd8/sets9";
import { Basural, CasitaCarol, CeldaOscura, Feria, Oceanside, Reino, Santuario, SantuarioHall, Tigre, Trono } from "../twd7/sets8";
import { Barrera, BaseAntenas, CabanaEastman, Callejon, Cantera, CasaRodante, ClaroNegan, Farmacia, Hilltop, Lago, Matadero, PasilloBase, RutaFila } from "../twd6/sets7";
import { Arena, Calderas, CalleTrampas, Cafeteria, Celdas, CuartoMorgan, CuartoTortura, DeptoGob, Deposito, Foso, Guarderia, Helicoptero, MuroWoodbury, Pasillo, Prision, PrisionLejos, Puente, Woodbury } from "./sets4";
const SETS = [
  (t: number) => <Prision t={t} walkers={1} />, (t: number) => <Prision t={t} night fire={0.6} smoke={0.5} truck={500} gateOpen />, (t: number) => <PrisionLejos t={t} />, (t: number) => <Pasillo t={t} lights={[100]} />,
  (t: number) => <Pasillo t={t} alarm />, (t: number) => <Celdas t={t} />, (t: number) => <Cafeteria t={t} />, (t: number) => <Calderas t={t} ring />,
  (t: number) => <Woodbury t={t} crowd={1} />, (t: number) => <Woodbury t={t} night />, (t: number) => <MuroWoodbury t={t} />, (t: number) => <DeptoGob t={t} />,
  (t: number) => <Arena t={t} />, (t: number) => <Helicoptero t={t} />, (t: number) => <Guarderia t={t} />, (t: number) => <CuartoMorgan t={t} />,
  (t: number) => <CalleTrampas t={t} />, (t: number) => <Deposito t={t} door={1} />, (t: number) => <Foso t={t} fire={1} />, (t: number) => <CuartoTortura t={t} />, (t: number) => <Puente t={t} />,
];
const SV = (c: React.ReactNode) => <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>{c}</svg>;
const SETS8 = [
  (t: number) => <Alcantarilla t={t} />, (t: number) => <Pantano t={t} />, (t: number) => <RodanteAdentro t={t} />, (t: number) => <Enfermeria t={t} dark />,
  (t: number) => <><CampoBatalla t={t} smoke={1} />{SV(<Ametralladora x={600} t={t} fire />)}</>, (t: number) => <><Basural t={t} />{SV(<Contenedor x={540} />)}</>, (t: number) => <><Enfermeria t={t} />{SV(<Llamas t={t} />)}</>,
];
const SETS9 = [
  (t: number) => <><Museo t={t} crack={1} />{SV(<Carreta x={540} />)}</>, (t: number) => <><Puente9 t={t} />{SV(<Tronco x={540} />)}</>, (t: number) => <Puente9 t={t} boom={1} />, (t: number) => <CampSusu t={t} />,
  (t: number) => <Nieve t={t} storm={0.8} />, (t: number) => <><LagoHelado t={t} crack={1} />{SV(<Perro x={540} />)}</>, (t: number) => <Cementerio t={t} />, (t: number) => <Frontera t={t} />,
];
const SETS7 = [
  (t: number) => <Reino t={t} />, (t: number) => <><Trono t={t} /><svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><Tigre x={300} t={t} /></svg></>, (t: number) => <Santuario t={t} />, (t: number) => <SantuarioHall t={t} kneel />,
  (t: number) => <CeldaOscura t={t} />, (t: number) => <Oceanside t={t} night fireworks={1} />, (t: number) => <Basural t={t} pit />, (t: number) => <Feria t={t} />, (t: number) => <CasitaCarol t={t} />,
];
const SETS6 = [
  (t: number) => <Cantera t={t} />, (t: number) => <RutaFila t={t} />, (t: number) => <Callejon t={t} />, (t: number) => <CasaRodante t={t} crowd={1} />,
  (t: number) => <CabanaEastman t={t} />, (t: number) => <Hilltop t={t} />, (t: number) => <BaseAntenas t={t} />, (t: number) => <PasilloBase t={t} fotos alarm />,
  (t: number) => <Matadero t={t} fire={1} />, (t: number) => <Farmacia t={t} />, (t: number) => <Lago t={t} fire={1} />, (t: number) => <ClaroNegan t={t} />,
  (t: number) => <Barrera t={t} kind="cadena" />, (t: number) => <Barrera t={t} kind="troncos" night />,
];
export const SetsT3: React.FC = () => {
  const f0 = useCurrentFrame();
  const L6 = process.env.REMOTION_SETS9 ? SETS9 : process.env.REMOTION_SETS8 ? SETS8 : process.env.REMOTION_SETS7 ? SETS7 : process.env.REMOTION_SETS6 ? SETS6 : null;
  if (L6) return (<LandCtx.Provider value><WideCtx.Provider value><Scene spec={{ bg: ({ t }) => L6[f0 % L6.length](t), chars: [], autoCam: false, cam: [{ t: 0, z: 1, x: 540, y: 1000 }] }} first /></WideCtx.Provider></LandCtx.Provider>);
  const f = f0;
  return (
    <LandCtx.Provider value>
      <WideCtx.Provider value>
        <Scene spec={{ bg: ({ t }) => SETS[f % SETS.length](t), chars: [], autoCam: false, cam: [{ t: 0, z: 1, x: 540, y: 1000 }] }} first />
      </WideCtx.Provider>
    </LandCtx.Provider>
  );
};
