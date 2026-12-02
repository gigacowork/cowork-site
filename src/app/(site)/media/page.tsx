import type { Metadata } from "next";
import Link from "next/link";

import MediaFeed, { type Article } from "@/components/interactive/MediaFeed";
import SubscribeForm from "@/components/interactive/SubscribeForm";
import { HeroImage } from "@/components/ui/HeroImage";
import { Kicker } from "@/components/ui/Kicker";
import { pageMetadata } from "@/lib/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BLOG_ARTICLES } from "@/content/blog-articles";
import { NEWS_ARTICLES, newsDateLabel } from "@/content/news-articles";
import { PRESS_MENTIONS } from "@/content/press-mentions";
import { keepLegalFormWithName } from "@/lib/typography";

/**
 * «Медиа» — /media
 *
 * Макеты: desktop 4539:94849, mobile 4530:93740.
 * Секции сверху вниз:
 *   Hero      4539:94850 / 4530:93741 — короткий, 500 против обычных 760
 *   Фильтры   4539:94859 / 4530:93748
 *   Лента     4549:3002  / 4530:93757 — карточки, пагинация, «Читают чаще всего»
 *   Подписка  4579:97921 / 4530:93790
 *
 */

/**
 * Секция «Подписка на новые материалы» временно скрыта: рассылки пока нет,
 * и форма собирала бы адреса, на которые некому писать. Разметка и сам
 * `SubscribeForm` остаются на месте — появится рассылка, ставим `true`,
 * больше менять нечего.
 */
const SHOW_SUBSCRIBE = false;

export const metadata: Metadata = pageMetadata({
  title: "Медиа — GigaCowork",
  description:
    "Новости GigaCowork, публикации в СМИ и блог о внедрении корпоративного ИИ: кейсы, руководства и разборы для тех, кто запускает ИИ-агентов в компании.",
  path: "/media/",
});

/* ──────────────────────────────── данные ───────────────────────────────── */

// Размеры учитывают пропорции и плотность каждого логотипа.
const PRESS_LOGOS: Record<string, Article["sourceLogo"]> = {
  "РБК": { src: "/img/media/logos/rbc.svg", width: 90, height: 24 },
  "Ведомости": { src: "/img/media/logos/vedomosti.svg", width: 121, height: 23 },
  "Коммерсантъ": { src: "/img/media/logos/kommersant.svg", width: 143, height: 20 },
  "Российская газета": { src: "/img/media/logos/rg.svg", width: 80, height: 24 },
  "Комсомольская правда": { src: "/img/media/logos/kp.svg", width: 119, height: 22 },
  CNews: { src: "/img/media/logos/cnews.svg", width: 133, height: 26 },
  "ICT Online": { src: "/img/media/logos/ict-online.svg", width: 153, height: 26 },
};

/** Материалы ленты; сетка «две обычные + одна широкая» задаётся в MediaFeed. */
const ARTICLES: Article[] = ([
  {
    tag: "СМИ о нас",
    date: "18 октября 2026",
    publishedAt: "2026-10-18",
    title: "Бойтесь открытых ИИ, дары приносящих",
    text: "Открытые ИИ-сервисы могут раскрыть коммерческую тайну: из запросов сотрудников складывается подробная картина бизнеса.",
    source: "Ведомости",
    sourceLogo: PRESS_LOGOS["Ведомости"],
    href: "https://www.vedomosti.ru/opinion/columns/2026/10/19/1238004-boites-otkritih-ii",
    external: true,
  },
  {
    tag: "СМИ о нас",
    date: "02 сентября 2026",
    publishedAt: "2026-09-02",
    title: "Что умеет российская платформа ИИ‑агентов GigaCowork",
    text: "В мае 2026 года «Сбер» представил GigaCowork — платформу для создания и управления ИИ‑агентами в компаниях.",
    source: "РБК",
    sourceLogo: PRESS_LOGOS["РБК"],
    href: "https://trends.rbc.ru/trends/industry/cmrm/6a959944d2218d13ecc35dae",
    external: true,
  },
  {
    tag: "СМИ о нас",
    date: "01 сентября 2026",
    publishedAt: "2026-09-01",
    title: "Агенты нашли работу",
    text: "Российский ИИ-рынок за 2025 год вырос на 29,7%, до 316,1 млрд руб., а за два года его объем удвоился.",
    source: "Коммерсант",
    sourceLogo: PRESS_LOGOS["Коммерсантъ"],
    href: "https://www.kommersant.ru/doc/8922932",
    external: true,
  },
  ...NEWS_ARTICLES.map((article): Article => ({
    tag: "Новости",
    date: newsDateLabel(article.date),
    publishedAt: article.date,
    title: article.title,
    text: article.blocks.find((block) => block.kind === "paragraph")?.text ?? "",
    href: `/media/news/${article.slug}/`,
  })),
  ...PRESS_MENTIONS.map(({ date, source, title, href }): Article => ({
    tag: "СМИ о нас",
    date: newsDateLabel(date),
    publishedAt: date,
    title,
    text: "",
    source,
    sourceLogo: PRESS_LOGOS[source],
    href,
    external: true,
  })),
  ...BLOG_ARTICLES.map((article): Article => ({
    tag: "Блог",
    date: article.date ?? "",
    title: article.title,
    previewTitle: article.slug === "ai-agents-productivity" ? "Как ИИ-агенты помогают ..." : undefined,
    text: article.description,
    href: `/media/blog/${article.slug}/`,
  })),
] satisfies Article[]).sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));

/** Сайдбар ведёт на статью блога и последние опубликованные новости. */
const MOST_READ = [
  ...BLOG_ARTICLES.slice(0, 1).map((article) => ({
    title: article.title,
    href: `/media/blog/${article.slug}/`,
    tag: "Блог",
  })),
  ...[...NEWS_ARTICLES].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3).map((article) => ({
    title: article.title,
    href: `/media/news/${article.slug}/`,
    tag: "Новости",
  })),
];

/* ─────────────────────────────── страница ──────────────────────────────── */

export default function MediaPage() {
  return (
    <>
      {/* ── Hero (4539:94850 / 4530:93741) ── */}
      <section className="relative isolate flex min-h-[329px] w-full flex-col justify-end overflow-hidden bg-bg-page pt-[120px] pb-48 md:min-h-[500px] md:pt-[272px] md:pb-96">
        <Breadcrumbs items={[{ label: "Медиа" }]} />
        <HeroImage
          desktop="/img/media/hero.webp"
          mobile="/img/media/hero-mob.webp"
          className="pointer-events-none absolute inset-0 -z-10 size-full object-cover"
        />
        <div className="container-page flex flex-col gap-16 md:gap-24">
          <h1 className="text-h2 font-medium text-text-primary md:text-h1">
            Медиа
          </h1>
          <p className="text-body-l text-text-secondary">
            Знания для&nbsp;тех, кто внедряет ИИ
          </p>
        </div>
      </section>

      {/* ── Фильтры и лента (4539:94859 + 4549:3002) ── */}
      <section className="w-full bg-bg-page pt-24 pb-64 md:pt-40 md:pb-64">
        <div className="container-page flex flex-col gap-32 md:gap-40">
          {/*
            На десктопе лента и сайдбар идут в две колонки 894 + 282 с зазором
            24; ниже lg сайдбар уходит под ленту отдельной карточкой.
          */}
          <div className="flex flex-col gap-32 lg:grid lg:grid-cols-[894fr_282fr] lg:items-start lg:gap-24">
            <div className="flex flex-col gap-32 md:gap-40">
              <MediaFeed articles={ARTICLES} />
            </div>

            {/* Sidebar / Most Read (4550:3063) */}
            <aside className="flex flex-col gap-24 rounded-24 bg-[#f5f5f5] p-24 lg:bg-transparent lg:p-0">
              <Kicker>Читают чаще всего</Kicker>
              <ul className="flex flex-col gap-16">
                {MOST_READ.map((item, i) => (
                  <li
                    key={item.title}
                    className={`flex flex-col gap-8 ${
                      i < MOST_READ.length - 1
                        ? "border-b border-border-subtle pb-16"
                        : ""
                    }`}
                  >
                    <Link href={item.href} className="text-body-l text-text-primary hover:underline">
                      {keepLegalFormWithName(item.title)}
                    </Link>
                    <p className="text-caption text-text-secondary">{item.tag}</p>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* ── Подписка (4579:97921 / 4530:93790) — см. SHOW_SUBSCRIBE ── */}
      {/* Фон секции из макета: светло-голубой к почти белому. */}
      {SHOW_SUBSCRIBE ? (
        <section className="w-full bg-[linear-gradient(180deg,#f0f8ff_0%,#f7f7f8_100%)] py-64 md:py-80">
          <div className="container-page">
            <SubscribeForm />
          </div>
        </section>
      ) : null}
    </>
  );
}
