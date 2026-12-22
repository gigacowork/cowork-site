import Link from "next/link";

import { Icon } from "@/components/ui/Icon";
import { PressLogo, type PressLogoData } from "@/components/ui/PressLogo";
import { MediaText } from "@/components/ui/MediaText";

export type Article = {
  tag: "Новости" | "СМИ о нас" | "Блог";
  date: string;
  publishedAt?: string;
  title: string;
  previewTitle?: string;
  text: string;
  source?: string;
  sourceLogo?: PressLogoData;
  href?: string;
  external?: boolean;
};

/** Пилюля тега на карточке (Tag / Content Category). */
const TAG_CLASS =
  "w-fit rounded-full bg-[linear-gradient(32.8533deg,#a6fddc_0.95206%,#b1f1ff_50.802%,#cfe7ff_101.64%)] px-12 py-8 text-body-m text-text-primary";

/** Стрелка вправо для страниц сайта, по диагонали — для внешних публикаций. */
function ArrowButton({ external }: { external: boolean }) {
  return (
    <span
      aria-hidden
      className={`flex size-[48px] shrink-0 items-center justify-center rounded-full bg-bg-page ${external ? "" : "border border-border-subtle"}`}
    >
      <Icon
        src={external ? "/img/icons/arrow-up-right.svg" : "/img/icons/pagination-arrow-right.svg"}
        className={`${external ? "size-[12px]" : "size-[20px]"} text-icon-primary`}
      />
    </span>
  );
}

export function MediaCard({ article, wide = false, variant = "feed" }: {
  article: Article;
  wide?: boolean;
  variant?: "feed" | "home";
}) {
  const home = variant === "home";
  const source = article.sourceLogo ? (
    <PressLogo logo={article.sourceLogo} source={article.source ?? ""} className={home ? "" : "mt-8"} />
  ) : article.source ? <span className="text-caption text-text-tertiary">{article.source}</span> : null;
  const date = article.date && <span className="text-caption text-text-tertiary">{article.date}</span>;
  return (
    <article
      className={`relative flex flex-col overflow-hidden rounded-24 bg-[#f5f5f5] ${article.href ? "transition-colors hover:bg-[#ebf3f7]" : ""} ${
        home ? "min-h-[280px] md:min-h-[320px]" : "h-[340px] md:h-[320px]"
      } ${wide ? "md:col-span-2" : ""}`}
    >
      <div
        className="relative z-10 flex min-h-0 flex-1 flex-col gap-24 overflow-hidden p-24 md:p-32"
      >
        {home ? (
          <div className="flex h-[44px] shrink-0 items-center">{source}</div>
        ) : (
          <div className="flex shrink-0 flex-wrap items-center gap-16 md:gap-32">
            <span className={TAG_CLASS}>{article.tag}</span>
            {date}
          </div>
        )}
        <div className={`flex min-h-0 flex-col gap-8 overflow-hidden ${home ? "shrink-0" : ""}`}>
          <h3 className={`shrink-0 text-h4 font-medium text-text-primary ${home ? "" : "line-clamp-3"}`}>
            {article.href ? (
              <Link href={article.href} target={article.external ? "_blank" : undefined} rel={article.external ? "noopener noreferrer" : undefined} aria-label={article.title} title={article.title} className="after:absolute after:inset-0 focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0dace0]">
                <MediaText text={article.previewTitle ?? article.title} />
              </Link>
            ) : <MediaText text={article.previewTitle ?? article.title} />}
          </h3>
          {article.text ? (
            <p className="line-clamp-3 shrink-0 text-body-l text-text-secondary">
              <MediaText text={article.text} />
            </p>
          ) : null}
          {!home && source}
        </div>
        {home ? (
          <div className="pointer-events-none mt-auto flex shrink-0 items-center justify-between gap-8">
            {date}
            {article.href && <ArrowButton external={Boolean(article.external)} />}
          </div>
        ) : article.href ? (
          <div className="absolute right-24 bottom-24 md:right-32 md:bottom-32">
            <ArrowButton external={Boolean(article.external)} />
          </div>
        ) : null}
      </div>
    </article>
  );
}
