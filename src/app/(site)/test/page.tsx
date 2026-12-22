import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import SpecialProjectCapsule from "@/components/interactive/SpecialProjectCapsule";
import TestHomeSections from "./TestHomeSections";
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
      <TestHomeSections />
    </>
  );
}
