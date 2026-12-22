import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Icon } from "@/components/ui/Icon";
import { asset } from "@/lib/asset";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Специальная оценка условий труда (СОУТ) — GigaCowork",
    description:
      "Сводная ведомость результатов СОУТ и перечень рекомендуемых мероприятий по улучшению условий труда в ООО «Салют для Бизнеса» за 2026 год.",
    path: "/company/about/sout/",
  }),
  robots: { index: false, follow: true },
};

const DOCUMENTS = [
  {
    title: "Сводная ведомость результатов проведения специальной оценки условий труда",
    href: asset("/legal/sout/summary-2026.pdf"),
    filename: "Сводная_ведомость_результатов_проведения_СОУТ_2026.pdf",
  },
  {
    title: "Перечень рекомендуемых мероприятий по улучшению условий труда",
    href: asset("/legal/sout/measures-2026.pdf"),
    filename: "Перечень_рекомендуемых_мероприятий_по_улучшению_условий_труда_2026.pdf",
  },
];

export default function SoutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[linear-gradient(59deg,#e8f5ff_0%,#e4f4ff_48%,#dbf7ec_100%)] pb-64 pt-[calc(var(--header-h)+32px)] md:pb-80 md:pt-[calc(var(--header-h)+48px)]">
        <div className="container-page">
          <Breadcrumbs
            items={[{ label: "О компании", href: "/company/about/" }, { label: "СОУТ" }]}
            variant="inline"
          />
          <div className="flex flex-col gap-16 pt-32 md:gap-24 md:pt-64">
            <h1 className="text-[clamp(32px,10vw,40px)] leading-[1.2] font-medium tracking-[-0.02em] text-balance text-text-primary md:text-h1">
              Специальная оценка условий труда
            </h1>
            <p className="text-body-l text-text-secondary">
              Результаты СОУТ в&nbsp;ООО «Салют для&nbsp;Бизнеса» за&nbsp;2026&nbsp;год
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Документы СОУТ" className="bg-bg-page py-64 md:py-96">
        <ul className="container-page grid gap-16 md:grid-cols-2 md:gap-24">
          {DOCUMENTS.map((doc) => (
            <li key={doc.href} className="flex min-w-0 flex-col gap-24 rounded-24 bg-[#f7f8fa] p-24 md:p-32">
              <h2 className="text-h4 font-medium text-text-primary lg:text-h3">{doc.title}</h2>
              <div className="mt-auto flex flex-wrap items-center gap-16 pt-8 md:gap-24">
                <a
                  href={doc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Открыть PDF в новой вкладке — ${doc.title}`}
                  className="inline-flex items-center gap-8 rounded-full bg-action-primary-default px-16 py-12 text-body-m text-text-inverse transition-colors hover:bg-action-primary-hover"
                >
                  Открыть PDF
                  <Icon src="/img/icons/arrow-up-right.svg" className="size-[16px]" />
                </a>
                <a
                  href={doc.href}
                  download={doc.filename}
                  aria-label={`Скачать — ${doc.title}`}
                  className="text-link inline-flex items-center gap-8 py-12 text-body-m text-text-primary"
                >
                  Скачать
                  <Icon src="/img/icons/download.svg" className="size-[18px]" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
