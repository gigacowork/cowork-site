import Clients from "@/components/sections/Clients";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { PAGE_SEO } from "@/content/seo";
import { seoMetadata } from "@/lib/site";
import { LegacyHomeFragmentRedirect } from "@/components/analytics/LegacyHomeFragmentRedirect";
import HowAgentsWork from "@/components/sections/HowAgentsWork";
import Metrics from "@/components/sections/Metrics";
import UnlimitedTokens from "@/components/sections/UnlimitedTokens";
import PartOfTeam from "@/components/sections/PartOfTeam";
import Cases from "@/components/sections/Cases";
import Press from "@/components/sections/Press";
import Infrastructure from "@/components/sections/Infrastructure";
import FinalCta from "@/components/sections/FinalCta";

import ResultsHero from "./test/ResultsHero";
import StackingCards from "@/components/interactive/StackingCards";
import CountUp from "@/components/interactive/CountUp";
import RevealCards from "@/components/interactive/RevealCards";
import TokenIllustrations from "@/components/interactive/TokenIllustrations";

/* Шапка и подвал — в src/app/layout.tsx, они общие для всех страниц. */

/*
  Метатеги главной перекрывают корневые: там они запасные для всего сайта,
  здесь — из SEO-документа страницы.
*/
export const metadata: Metadata = seoMetadata(PAGE_SEO.home);

export default function Home() {
  return (
    <>
      <LegacyHomeFragmentRedirect />
      <JsonLd data={PAGE_SEO.home.jsonLd!} />

      <ResultsHero />

      {/* 4 — Логотипы клиентов */}
      <Clients paddingClassName="pt-[66px] pb-48 md:pt-[95px] md:pb-64" />

      {/* 5 — «Как работают ИИ-агенты» со stacking-скроллом */}
      <StackingCards>
        <HowAgentsWork />
      </StackingCards>

      {/* 6 — Метрики с counter-анимацией */}
      <CountUp className="md:max-[1080px]:[&_ul]:flex-col md:max-[1080px]:[&_ul]:items-center">
        <Metrics />
      </CountUp>

      {/*
        6.2 — Безлимитное количество токенов.
        Сами карточки не анимируются — движутся только слои внутри иллюстраций.
      */}
      <TokenIllustrations>
        <UnlimitedTokens />
      </TokenIllustrations>

      {/* 7 — Сделайте ИИ-агентов частью команды с появлением карточек */}
      <RevealCards>
        <PartOfTeam />
      </RevealCards>

      {/* 8 — Опыт клиентов и СМИ о нас */}
      <Cases />
      <Press />

      {/* 9 — Безопасная российская ИИ-инфраструктура */}
      <Infrastructure />

      {/* 10 — Финальный CTA (влево, как и остальные заголовки главной) */}
      <FinalCta />
    </>
  );
}
