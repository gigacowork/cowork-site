import type { CaseLogo } from "./cases";

function logo(file: string, width: number, height: number, maxHeight?: number): CaseLogo {
  return {
    src: `/img/cases/logos/${file}`,
    width,
    height,
    className: "max-w-[150px]",
    maxHeight,
  };
}

/** Актуальный набор из «Исходники кейсы/Логотипы кейсов». */
export const UPDATED_CASE_LOGOS = {
  asp: logo("asp.svg", 1388, 630, 42),
  pobeda: logo("pobeda.svg", 560, 119),
  telefonika: logo("telefonika.svg", 2034, 384),
  universal: { ...logo("universal-logo.svg", 792, 694, 44), cardHeight: 80, mobileCardHeight: 96 },
  element: logo("element.svg", 203, 22),
  aks: logo("aks.svg", 1112, 540, 46),
  alliance: logo("alliance.svg", 2092, 503),
  vmeste: logo("vmeste.svg", 1755, 446, 36),
  nvm: logo("nvm.svg", 2130, 226),
  terminalIlinka: logo("terminal-ilinka.svg", 1655, 550, 44),
  trendGroup: logo("trend-group.svg", 1343, 1105, 60),
  evolenta: logo("evolenta.svg", 1780, 576, 40),
  elsi: logo("elsi.svg", 856, 1276, 60),
  elsup: { ...logo("elsup.svg", 945, 348, 42), preserveColors: true },
  ametist: logo("ametist.svg", 243, 59),
  permegi: logo("permegi.svg", 360, 87, 34),
  versta: logo("versta.svg", 480, 85),
  fishstat: logo("fishstat.webp", 800, 156),
  aleka: logo("aleka.svg", 893, 61),
  loglab: logo("loglab.svg", 1766, 682, 50),
  nyuk: logo("nyuk.svg", 167, 85, 46),
  plato: logo("plato.svg", 1647, 205),
  razum: logo("razum.svg", 1025, 221),
  smit: logo("smit.svg", 586, 126),
  uralmetkhim: logo("uralmetkhim.svg", 333, 305, 60),
  uvelka: logo("uvelka.svg", 934, 127),
};
