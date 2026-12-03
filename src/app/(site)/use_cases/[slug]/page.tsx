import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { PAGE_SEO } from "@/content/seo";
import { pageMetadata, seoMetadata } from "@/lib/site";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { Kicker } from "@/components/ui/Kicker";
import { Cases } from "@/components/sections/Cases";
import { FinalCta } from "@/components/sections/FinalCta";
import { Lines } from "@/components/use-cases/Lines";
import { ScenarioStack } from "@/components/use-cases/ScenarioStack";
import { UseCaseBenefits } from "@/components/use-cases/UseCaseBenefits";
import { UseCaseHero } from "@/components/use-cases/UseCaseHero";
import { UseCaseMetrics } from "@/components/use-cases/UseCaseMetrics";
import { UseCaseProcess } from "@/components/use-cases/UseCaseProcess";
import { UseCaseSteps } from "@/components/use-cases/UseCaseSteps";
import { findCase } from "@/content/cases";
import {
  DEFAULT_ORDER,
  getUseCase,
  USE_CASES,
  type UseCaseSection,
} from "@/lib/use-cases";

/**
 * Страницы «Для кого» — /use_cases/[slug].
 *
 * Один шаблон на все восемь ролей: здесь вёрстка, а весь контент — в
 * src/lib/use-cases.ts.
 *
 * Порядок секций у ролей разный: у финансов «Применение» идёт перед метриками,
 * у закупок блок преимуществ поднят сразу под метрики. Поэтому порядок — тоже
 * часть данных роли (`order`), а не зашит в разметку. Секция без данных
 * молча пропускается, так что лишние ключи в списке безопасны.
 *
 * Адреса берутся из ПРОЕКТ_COWORK_RU.md, раздел «Релиз 1»: /use_cases/ceo,
 * /finance, /salesforce, /procurement, /legal-team, /hr-team, /accounting,
 * /it-support. Список маршрутов строится из тех же данных, что и выпадающее
 * меню «Для кого», — разъехаться они не могут.
 *
 * Сборка статическая (output: "export"), поэтому маршруты перечисляются
 * заранее в generateStaticParams, а `dynamicParams = false` закрывает всё
 * остальное 404-й вместо попытки отрендерить на лету.
 */

/**
 * SEO-описания ролей: по одному документу на страницу, разложены в
 * src/content/seo.ts. Ключ там — имя роли, а не slug, поэтому нужна карта.
 */
const SEO_BY_SLUG: Record<string, (typeof PAGE_SEO)[string] | undefined> = {
  ceo: PAGE_SEO.ceo,
  finance: PAGE_SEO.finance,
  salesforce: PAGE_SEO.salesforce,
  procurement: PAGE_SEO.procurement,
  "legal-team": PAGE_SEO.legalTeam,
  "hr-team": PAGE_SEO.hrTeam,
  accounting: PAGE_SEO.accounting,
  "it-support": PAGE_SEO.itSupport,
};

export const dynamicParams = false;

/** Порядок секций ниже md и от md — литералами, чтобы их увидел Tailwind. */
const ORDER = ["order-1", "order-2", "order-3", "order-4", "order-5", "order-6"];
const MD_ORDER = [
  "md:order-1",
  "md:order-2",
  "md:order-3",
  "md:order-4",
  "md:order-5",
  "md:order-6",
];

export function generateStaticParams() {
  return USE_CASES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const useCase = getUseCase(slug);
  if (!useCase) return {};

  const title = useCase.title.replace(/\n/g, " ");

  const seo = SEO_BY_SLUG[slug];
  return seo
    ? seoMetadata(seo)
    : pageMetadata({
        title: `${title} — GigaCowork`,
        description: useCase.intro.join(" "),
        path: `/use_cases/${slug}/`,
      });
}

export default async function UseCasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const useCase = getUseCase(slug);
  if (!useCase) notFound();
  const studies = useCase.caseSlugs?.map(findCase).filter((study) => study !== undefined);

  const sections: Record<UseCaseSection, React.ReactNode> = {
    metrics: useCase.metrics?.length ? (
      <UseCaseMetrics items={useCase.metrics} />
    ) : null,

    /* Применение (2616:11235 / 2787:16163) */
    scenarios: useCase.scenarios.length ? (
      <section id={slug === "legal-team" ? "application" : undefined} className="w-full scroll-mt-[calc(var(--header-h)+24px)] bg-bg-page py-64 md:py-120">
        <div className="container-page flex flex-col gap-48 md:gap-96">
          {/* Ниже md текст по левому краю, пилюля — по центру. */}
          <div className="flex flex-col items-start gap-24 text-left">
            <Kicker className="self-center md:self-start">Применение</Kicker>
            <h2 className="text-h3 font-medium text-text-primary md:max-w-[800px] md:text-h2">
              <Lines text={useCase.scenariosTitle} />
            </h2>
          </div>

          <ScenarioStack
            items={useCase.scenarios}
            slug={useCase.slug}
            anchorId={slug === "ceo" ? "market-overview" : slug === "salesforce" ? "commercial-proposals" : undefined}
          />
        </div>
      </section>
    ) : null,

    steps: useCase.steps.length ? (
      <UseCaseSteps
        title={useCase.stepsTitle}
        lead={useCase.stepsLead}
        items={useCase.steps}
        anchorId={slug === "ceo" ? "solutions" : undefined}
        rowAnchorIds={slug === "salesforce" ? { 1: "meeting-action-plan" } : slug === "legal-team" ? { 1: "knowledge-base-search" } : undefined}
      />
    ) : null,

    cases: studies?.length ? <Cases studies={studies} /> : null,

    process: useCase.process ? <UseCaseProcess {...useCase.process} /> : null,

    benefits: useCase.benefits.length ? (
      <UseCaseBenefits
        title={useCase.benefitsTitle}
        lead={useCase.benefitsLead}
        kicker={
          useCase.benefitsKicker === undefined
            ? "Преимущества"
            : useCase.benefitsKicker
        }
        items={useCase.benefits}
      />
    ) : null,
  };

  const seo = SEO_BY_SLUG[slug];

  return (
    <>
      {seo?.jsonLd ? <JsonLd data={seo.jsonLd} /> : null}

      <UseCaseHero
        title={useCase.title}
        breadcrumb={useCase.navLabel}
        intro={useCase.intro}
        introWidth={useCase.introWidth}
        image={useCase.heroImage}
        imageMobile={useCase.heroImageMobile}
        imageClassName={useCase.heroImageClassName}
      />

      {/*
        Порядок секций. Обычно он один на оба размера экрана, но у «Финансов»
        мобильный макет ставит метрики над «Применением», а десктопный — под
        ним. Чтобы не выводить секции дважды, порядок задаётся css-свойством
        `order`: в разметке секции идут как на десктопе, а ниже md флекс
        переставляет их. Классы перечислены литералами — Tailwind собирает
        правила, читая исходный текст, и вычисленную строку не увидел бы.
      */}
      <div className="flex flex-col">
        {(useCase.order ?? DEFAULT_ORDER).map((key, index) => {
          const mobile = useCase.orderMobile?.indexOf(key) ?? -1;
          return (
            <Fragment key={key}>
              {useCase.orderMobile ? (
                <div
                  className={`${ORDER[mobile] ?? ""} ${MD_ORDER[index] ?? ""}`}
                >
                  {sections[key]}
                </div>
              ) : (
                sections[key]
              )}
            </Fragment>
          );
        })}
      </div>

      {/*
        Подложка та же, что на главной: в макете CTA страниц «Для кого»
        (2745:15473) стоит тот же градиент 227.36°, а не белый фон.
      */}
      <FinalCta title={useCase.ctaTitle} background={useCase.ctaBackground} />
    </>
  );
}
