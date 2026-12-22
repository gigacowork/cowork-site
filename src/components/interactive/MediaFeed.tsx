"use client";

import { useEffect, useMemo, useState } from "react";

import { Icon } from "@/components/ui/Icon";
import { MediaCard, type Article } from "@/components/ui/MediaCard";

/**
 * Лента материалов на странице «Медиа» (4549:3002 / 4530:93740).
 *
 * Фильтры переключаются на клиенте: материалов немного и все они уже на
 * странице, поэтому ходить на сервер не за чем — карточки просто скрываются.
 * Без JS видны все материалы, а сами кнопки не появляются.
 *
 * При выдаче больше десяти материалов карточки делятся на страницы по восемь:
 * каждая полная страница заканчивается парой обычных карточек.
 */

const FILTERS = ["Все", "Новости", "СМИ о нас", "Блог"] as const;
const PAGE_SIZE = 8;
const PAGINATION_THRESHOLD = 10;

type PageItem = number | "ellipsis";

function pageItems(page: number, total: number, mobile: boolean): PageItem[] {
  const firstGroup = mobile ? 3 : 5;
  if (total <= firstGroup + 1) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }
  if (page <= firstGroup - 1) {
    return [...Array.from({ length: firstGroup }, (_, index) => index + 1), "ellipsis", total];
  }
  if (page >= total - firstGroup + 2) {
    return [1, "ellipsis", ...Array.from({ length: firstGroup }, (_, index) => total - firstGroup + index + 1)];
  }
  return mobile
    ? [1, "ellipsis", page, "ellipsis", total]
    : [1, "ellipsis", page - 1, page, page + 1, "ellipsis", total];
}

function Pagination({ page, total, onChange }: { page: number; total: number; onChange: (next: number) => void }) {
  const renderPages = (mobile: boolean) => (
    <div className={`items-center gap-8 ${mobile ? "flex md:hidden" : "hidden md:flex"}`}>
      {pageItems(page, total, mobile).map((item, index) => item === "ellipsis" ? (
        <span key={`ellipsis-${index}`} aria-hidden className="flex w-[24px] items-center justify-center text-body-m text-text-primary">…</span>
      ) : (
        <button
          key={item}
          type="button"
          onClick={() => onChange(item)}
          aria-label={`Страница ${item}`}
          aria-current={item === page ? "page" : undefined}
          className={`flex size-[40px] cursor-pointer items-center justify-center rounded-full border text-body-m transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0dace0] ${item === page
            ? "border-action-primary-default bg-action-primary-default text-text-inverse"
            : "border-border-subtle bg-action-secondary-default text-text-primary hover:border-text-primary"}`}
        >
          {item}
        </button>
      ))}
    </div>
  );

  return (
    <nav aria-label="Страницы медиа" className="flex items-center justify-center gap-8">
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        aria-label="Предыдущая страница"
        className="flex size-[48px] cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-action-secondary-default text-icon-primary transition-colors hover:border-text-primary disabled:cursor-default disabled:opacity-32 disabled:hover:border-border-subtle"
      >
        <Icon src="/img/icons/pagination-arrow-left.svg" className="size-[20px]" />
      </button>
      {renderPages(true)}
      {renderPages(false)}
      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page === total}
        aria-label="Следующая страница"
        className="flex size-[48px] cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-action-secondary-default text-icon-primary transition-colors hover:border-text-primary disabled:cursor-default disabled:opacity-32 disabled:hover:border-border-subtle"
      >
        <Icon src="/img/icons/pagination-arrow-right.svg" className="size-[20px]" />
      </button>
    </nav>
  );
}

export function MediaFeed({ articles }: { articles: Article[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Все");
  const [page, setPage] = useState(1);
  useEffect(() => {
    const category = new URLSearchParams(window.location.search).get("category");
    if (category === "news") setFilter("Новости");
    if (category === "press") setFilter("СМИ о нас");
  }, []);
  const shown = useMemo(
    () =>
      filter === "Все" ? articles : articles.filter((a) => a.tag === filter),
    [articles, filter],
  );
  const pages = shown.length > PAGINATION_THRESHOLD ? Math.ceil(shown.length / PAGE_SIZE) : 1;
  const visible = pages === 1 ? shown : shown.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const changePage = (next: number) => {
    if (next < 1 || next > pages || next === page) return;
    setPage(next);
    document.getElementById("media-feed")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Фильтры (4541:3003) — на узком экране лента прокручивается вбок. */}
      <div id="media-feed" className="-mx-16 scroll-mt-112 overflow-x-auto px-16 [-ms-overflow-style:none] [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max gap-8">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => { setFilter(item); setPage(1); }}
              aria-pressed={filter === item}
              className={`cursor-pointer rounded-full px-12 py-12 text-body-m transition-colors duration-200 md:px-24 ${
                filter === item
                  ? "bg-action-primary-default text-text-inverse"
                  : "bg-action-secondary-default text-text-primary hover:bg-action-secondary-hover"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-40">
        <div className="grid gap-16 md:grid-cols-2 md:gap-24">
          {visible.map((article, index) => (
            <MediaCard key={article.href ?? article.title} article={article} wide={index % 3 === 2} />
          ))}
        </div>
        {shown.length ? null : (
          <p className="text-body-l text-text-secondary">
            В этом разделе пока нет материалов.
          </p>
        )}
        {pages > 1 ? <Pagination page={page} total={pages} onChange={changePage} /> : null}
      </div>
    </>
  );
}

export default MediaFeed;
