import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import SpecialProjectCapsule from "@/components/interactive/SpecialProjectCapsule";
import StackingCards from "@/components/interactive/StackingCards";
import CountUp from "@/components/interactive/CountUp";
import RevealCards from "@/components/interactive/RevealCards";
import TokenIllustrations from "@/components/interactive/TokenIllustrations";
import Clients from "@/components/sections/Clients";
import HowAgentsWork from "@/components/sections/HowAgentsWork";
import Metrics from "@/components/sections/Metrics";
import UnlimitedTokens from "@/components/sections/UnlimitedTokens";
import PartOfTeam from "@/components/sections/PartOfTeam";
import Cases from "@/components/sections/Cases";
import Infrastructure from "@/components/sections/Infrastructure";
import FinalCta from "@/components/sections/FinalCta";
import ResultsHero from "./ResultsHero";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "GigaCowork — примеры работы ИИ-агентов",
    description: "Посмотрите, как ИИ-агенты сравнивают предложения, проверяют договоры и готовят отчёты.",
    path: "/test/",
  }),
  robots: { index: false, follow: false },
};

export default function TestHome() {
  return (
    <>
      <SpecialProjectCapsule />
      <ResultsHero />
      <Clients paddingClassName="pt-[66px] pb-48 md:pt-[95px] md:pb-64" />
      <StackingCards><HowAgentsWork /></StackingCards>
      <CountUp><Metrics /></CountUp>
      <TokenIllustrations><UnlimitedTokens /></TokenIllustrations>
      <RevealCards><PartOfTeam /></RevealCards>
      <Cases />
      <Infrastructure />
      <FinalCta />
    </>
  );
}
