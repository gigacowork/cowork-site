import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { USE_CASES } from "@/lib/use-cases";
import { RELEASES } from "@/content/releases";
import { CASES_WITH_STORY } from "@/content/cases";
import { BLOG_ARTICLES } from "@/content/blog-articles";
import { NEWS_ARTICLES } from "@/content/news-articles";
import { SMB_COURSE_PATH, SMB_LESSONS, smbLessonPath } from "@/content/ai-for-smb";
import { SMB_USE_CASES, smbUseCasePath } from "@/lib/smb-use-cases";

/**
 * Карта сайта.
 *
 * Собирается из тех же данных, что и сами маршруты, — списка ролей и списка
 * релизов. Так карта не разъезжается с сайтом: добавили роль, она появилась и
 * здесь, без отдельного списка, который кто-нибудь забудет обновить.
 *
 * Что в карту НЕ попадает:
 *   • `/landing-events/**`, `/landing-gigaconf/` и `/landing-demo-events/` —
 *     стендовые страницы, закрыты `noindex` и в robots.txt;
 *   • `/docs/**` — выгрузка Antora со своей навигацией и сотнями
 *     страниц: в карте сайта ей делать нечего, поисковик дойдёт по ссылкам;
 *   • 404 — по определению.
 *
 * `trailingSlash: true` у проекта, поэтому все адреса со слэшем на конце: иначе
 * поисковик увидит редирект и посчитает адрес другим.
 *
 * При статическом экспорте Next кладёт результат в out/sitemap.xml.
 */

const url = (path: string) => `${SITE_URL}${path}`;

/*
  При `output: "export"` Next требует явно объявить, что маршрут статический:
  robots.txt и sitemap.xml он по умолчанию считает динамическими и пытается
  считать их на сервере, которого в экспорте нет.
*/
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  /*
    Дата берётся из данных релизов: самый свежий релиз задаёт дату изменения
    раздела «Что нового». Для остальных страниц конкретной даты правки у нас
    нет, и придумывать её — хуже, чем не указывать вовсе: поисковик доверяет
    lastModified и на выдуманной дате начинает ходить впустую.
  */
  const latestRelease = RELEASES[0]?.date;

  return [
    { url: url("/"), changeFrequency: "monthly", priority: 1 },
    { url: url("/agents-new-year/"), changeFrequency: "yearly", priority: 0.5 },
    { url: url("/ai-platform/"), changeFrequency: "monthly", priority: 0.9 },
    {
      url: url("/ai-platform/workspace/"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: url("/ai-platform/agents/"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: url("/ai-platform/skill/"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: url("/ai-platform/connectors/"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: url("/ai-platform/quick-commands/"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: url("/ai-platform/schedule/"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: url("/ai-platform/new-features/"),
      changeFrequency: "monthly",
      priority: 0.7,
      ...(latestRelease ? { lastModified: new Date(latestRelease) } : {}),
    },
    ...RELEASES.map((release) => ({
      url: url(`/ai-platform/new-features/${release.slug}/`),
      changeFrequency: "yearly" as const,
      priority: 0.5,
      ...(release.date ? { lastModified: new Date(release.date) } : {}),
    })),
    { url: url("/pricing/"), changeFrequency: "monthly", priority: 0.8 },
    {
      url: url("/trust-and-safety/"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    { url: url("/media/"), changeFrequency: "weekly", priority: 0.7 },
    ...NEWS_ARTICLES.map((article) => ({
      url: url(`/media/news/${article.slug}/`),
      lastModified: new Date(article.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...BLOG_ARTICLES.map((article) => ({
      url: url(`/media/blog/${article.slug}/`),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    { url: url("/special-project/"), changeFrequency: "monthly", priority: 0.8 },
    ...CASES_WITH_STORY.map((item) => ({
      url: url(`/success-stories/${item.slug}/`),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    { url: url("/company/about/"), changeFrequency: "yearly", priority: 0.6 },
    { url: url("/company/careers/"), changeFrequency: "monthly", priority: 0.6 },
    { url: url("/it_accreditation/"), changeFrequency: "yearly", priority: 0.5 },
    {
      url: url("/company/partners/"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    { url: url("/ai-academy/"), changeFrequency: "monthly", priority: 0.7 },
    {
      url: url(`${SMB_COURSE_PATH}/`),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...SMB_LESSONS.map((lesson) => ({
      url: url(`${smbLessonPath(lesson.slug)}/`),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    { url: url("/marketplace-plugin/"), changeFrequency: "weekly", priority: 0.7 },
    { url: url("/support/"), changeFrequency: "monthly", priority: 0.6 },
    ...USE_CASES.map((useCase) => ({
      url: url(`/use_cases/${useCase.slug}/`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...SMB_USE_CASES.map((useCase) => ({
      url: url(`${smbUseCasePath(useCase.slug)}/`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: url("/lead/"), changeFrequency: "yearly", priority: 0.4 },
  ];
}
