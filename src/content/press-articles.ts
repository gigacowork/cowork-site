import type { Article } from "@/components/ui/MediaCard";
import { newsDateLabel } from "./news-articles";
import { PRESS_MENTIONS } from "./press-mentions";

// Размеры учитывают пропорции и плотность каждого логотипа.
const PRESS_LOGOS: Record<string, Article["sourceLogo"]> = {
  "ТАСС": { src: "/img/media/logos/tass.svg", width: 44, height: 44, preserveColors: true },
  "РИА Новости": { src: "/img/media/logos/ria.png", width: 114, height: 28 },
  "Эксперт": { src: "/img/media/logos/expert.svg", width: 136, height: 19 },
  "RB.RU": { src: "/img/media/logos/rb.svg", width: 103, height: 24 },
  TAdviser: { src: "/img/media/logos/tadviser.png", width: 138, height: 30 },
  "РБК": { src: "/img/media/logos/rbc.svg", width: 90, height: 24 },
  "Ведомости": { src: "/img/media/logos/vedomosti.svg", width: 121, height: 23 },
  "Коммерсантъ": { src: "/img/media/logos/kommersant.svg", width: 143, height: 20 },
  "Российская газета": { src: "/img/media/logos/rg.svg", width: 80, height: 24 },
  "Комсомольская правда": { src: "/img/media/logos/kp.svg", width: 119, height: 22 },
  CNews: { src: "/img/media/logos/cnews.svg", width: 133, height: 26 },
  "ICT Online": { src: "/img/media/logos/ict-online.svg", width: 153, height: 26 },
};

export const PRESS_ARTICLES = ([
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
  ...PRESS_MENTIONS.map(({ date, source, title, text = "", href }) => ({
    tag: "СМИ о нас" as const,
    date: newsDateLabel(date),
    publishedAt: date,
    title,
    text,
    source,
    sourceLogo: PRESS_LOGOS[source],
    href,
    external: true,
  })),
] satisfies Article[]).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
