"use client";

import Image from "@/components/ui/Image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import HomePromoBar from "@/components/sections/HomePromoBar";
import { Icon } from "@/components/ui/Icon";
import { SMB_COURSE_PATH } from "@/content/ai-for-smb";
import { requestHeroReset } from "@/lib/hero-reset";
import { USE_CASES } from "@/lib/use-cases";
import {
  SMB_USE_CASES,
  smbUseCasePath,
} from "@/lib/smb-use-cases";

/**
 * Header
 * Figma desktop: 1927:15642 (1440×81, px 120 / py 16)
 * Figma mobile:  1927:17444 (px 16 / py 16, logo 117×25, CTA + burger)
 *
 * Пункт «О платформе» — раскрывашка. Шеврон взят из компонента Navigation Item
 * (319:930, состояние Disclosure=Closed) — это тот же вектор, что в макете, а не
 * нарисованный заново: Disclosure управляет направлением шеврона, поэтому в
 * открытом состоянии он просто поворачивается на 180°.
 */

/**
 * `soon` — раздел уже стоит в меню, но страницы ещё нет: пункт показывается
 * приглушённым и не кликается. Адрес всё равно записан — он из
 * ПРОЕКТ_COWORK_RU.md и понадобится, как только страница соберётся: снять
 * флаг, и пункт станет обычной ссылкой.
 */
/**
 * `support` — вспомогательная страница, а не раздел продукта. Такие пункты
 * собираются в отдельный блок внизу раскрывашки со своей подложкой,
 * чтобы их не читали как продолжение списка сущностей платформы.
 */
/**
 * `blank` — пункт открывается в новой вкладке. Нужен документации: она лежит
 * отдельной статикой в `public/docs`, а не страницей сайта, и уводить из неё
 * пользователя с уже открытой страницы незачем.
 */
type NavLeaf = {
  label: string;
  href: string;
  soon?: boolean;
  support?: boolean;
  blank?: boolean;
};

/** Атрибуты внешней цели — одинаковые в обоих меню, шапке и мобильном. */
const BLANK_PROPS = { target: "_blank", rel: "noopener noreferrer" } as const;
type NavItem = { label: string; href?: string; children?: NavLeaf[] };

/*
  Ссылки абсолютные, а не «#anchor»: шапка общая для всех страниц.
*/
const NAV_ITEMS: NavItem[] = [
  {
    label: "О\u00A0платформе",
    children: [
      { label: "Обзор платформы", href: "/ai-platform" },
      { label: "Рабочие пространства", href: "/ai-platform/workspace" },
      { label: "ИИ-агенты", href: "/ai-platform/agents" },
      { label: "Навыки", href: "/ai-platform/skill" },
      { label: "Интеграции", href: "/ai-platform/connectors" },
      { label: "Быстрые команды", href: "/ai-platform/quick-commands" },
      { label: "Задачи по\u00A0расписанию", href: "/ai-platform/schedule" },
      {
        label: "Что\u00A0нового",
        href: "/ai-platform/new-features",
        support: true,
      },
      { label: "Документация", href: "/docs/", support: true, blank: true },
    ],
  },
  {
    label: "Сценарии",
    /*
      Пункты собираются из того же списка, что и сами страницы (src/lib/
      use-cases.ts) и что кнопки «Подробнее» в блоке «Не тратьте часы…».
      Руками их не дублируем: иначе меню и маршруты разъедутся при первой же
      правке адреса.
    */
    children: USE_CASES.map((item) => ({
      label: item.slug === "ceo" ? "Для\u00A0руководителей" : item.navLabel,
      href: `/use_cases/${item.slug}`,
    })),
  },
  {
    label: "Малому бизнесу",
    children: [
      ...[...SMB_USE_CASES].sort((a, b) => a.navOrder - b.navOrder).map((item) => ({
        label: item.navLabel,
        href: smbUseCasePath(item.slug),
      })),
      ...(process.env.NEXT_PUBLIC_SMB_PROMO_READY === "true"
        ? [{ label: "ИИ-команда в подарок", href: "/ai-for-smb/promo", support: true }]
        : []),
      { label: "Курс для малого бизнеса", href: SMB_COURSE_PATH, support: true },
    ],
  },
  { label: "Безопасность", href: "/trust-and-safety" },
  { label: "Поставки", href: "/pricing" },
  {
    label: "Центр знаний",
    children: [
      { label: "Академия", href: "/ai-academy" },
      { label: "Кейсы", href: "/special-project/" },
      { label: "Медиа", href: "/media" },
    ],
  },
];

/**
 * Навигация-«таблетка» из макета 3607:37216: белая подложка, размытие 11,
 * скругление 98, отступ внутрь от краёв страницы. Раньше так выглядела шапка
 * только над hero, а дальше по странице превращалась в сплошную полосу — теперь
 * форма одна на всю страницу, включая мобильную навигацию. При открытии
 * мобильного меню подложка снова занимает всю ширину, соединяясь с панелью.
 *
 * Одна строка на откат: `false` возвращает сплошную полосу на всех ширинах.
 */
const PILL_NAV = true;

/**
 * Сдвиг прокрутки (px), после которого у шапки появляется подложка.
 *
 * Ровно ноль брать нельзя: тачпад и iOS отдают микроскопические сдвиги и
 * отрицательные значения на «резинке», от которых подложка мигала бы, пока
 * страница стоит на месте.
 */
const SCROLL_START = 4;

/**
 * Возврат страницы наверх после клика по логотипу на главной.
 *
 * Одного `scrollTo` мало: hero при сбросе схлопывается анимацией высоты
 * (360 мс в `HeroChat`), страница за это время становится короче, и браузер
 * оставляет её на пару десятков пикселей ниже нуля — шапка так и остаётся
 * с прокрученной подложкой. Поэтому доводим ещё раз, когда высота улеглась.
 *
 * Второй заход только если пользователь сам не уехал вниз за эти полсекунды:
 * иначе клик по логотипу дёргал бы страницу из-под руки.
 */
const SETTLE_DELAY = 420;

function backToTop() {
  window.scrollTo({ top: 0 });
  window.setTimeout(() => {
    if (window.scrollY < 200) window.scrollTo({ top: 0 });
  }, SETTLE_DELAY);
}

/** Адрес без завершающего слэша: у проекта trailingSlash, в меню — как записано. */
const trimSlash = (href: string) =>
  href.length > 1 ? href.replace(/\/+$/, "") : href;

/** Все адреса меню — нужны, чтобы из двух совпавших пунктов выбрать точный. */
const NAV_HREFS = NAV_ITEMS.flatMap((item) =>
  item.children
    ? item.children.filter((leaf) => !leaf.soon).map((leaf) => leaf.href)
    : item.href
      ? [item.href]
      : [],
).map(trimSlash);

function matchesRoute(pathname: string, href: string) {
  if (!href.startsWith("/") || href.startsWith("/#")) return false;
  const page = trimSlash(pathname);
  const link = trimSlash(href);
  return page === link || page.startsWith(`${link}/`);
}

/**
 * Подсветка активного пункта: точное совпадение или вложенный маршрут.
 *
 * «Вложенный» — с оговоркой. /ai-platform/workspace лежит внутри /ai-platform,
 * и по одному только префиксу в раскрывашке подсвечивались бы сразу два пункта:
 * «Обзор платформы» и сама страница. Из совпавших выигрывает самый длинный
 * адрес меню — так детальная страница релиза по-прежнему подсвечивает «Что
 * нового», а у раздела горит только он сам.
 */
function isActive(pathname: string, href: string) {
  if (!matchesRoute(pathname, href)) return false;
  const own = trimSlash(href);
  return !NAV_HREFS.some(
    (other) => other.length > own.length && matchesRoute(pathname, other),
  );
}

export function Header() {
  const [promoVisible, setPromoVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  /** label раскрытого пункта на десктопе (одновременно открыт только один) */
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  /** label раскрытого пункта в мобильной шторке */
  const [openMobile, setOpenMobile] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const testHome = trimSlash(pathname) === "/test";
  const showHomePromo =
    promoVisible &&
    (trimSlash(pathname) === "/" ||
      testHome ||
      pathname === "/ai-for-smb" ||
      pathname.startsWith("/ai-for-smb/") ||
      trimSlash(pathname) === "/ai-academy/course-smb");

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  /* Смена маршрута закрывает и шторку, и раскрывашки. */
  useEffect(() => {
    setMenuOpen(false);
    setOpenMenu(null);
    setOpenMobile(null);
  }, [pathname]);

  /* Escape и клик мимо закрывают выпадающее меню. */
  useEffect(() => {
    if (!openMenu) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpenMenu(null);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [openMenu]);

  /*
    Шапка лежит поверх страницы, и в самом верху под ней нет ничего: первый
    экран виден целиком, пункты меню стоят прямо на нём. Подложка появляется,
    как только страница тронулась с места, и дальше едет вместе с ней.

    Раньше здесь отслеживался нижний край hero: над ним шапка была прозрачной,
    после — сплошной. Теперь состояний по-прежнему два, но переключает их сам
    факт прокрутки, а вид подложки один на всю страницу.
  */
  useEffect(() => {
    let frame = 0;

    const check = () => {
      frame = 0;
      setScrolled(window.scrollY > SCROLL_START);
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(check);
    };

    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const surface = scrolled || menuOpen || pathname.startsWith("/special-project");

  return (
    /*
      Заливки на самой шапке нет: её несёт подложка ниже, иначе в верху
      страницы поверх первого экрана лежала бы полоса во всю ширину.
    */
    <header className="fixed inset-x-0 top-0 z-50 w-full">
      {showHomePromo && <HomePromoBar onClose={() => setPromoVisible(false)} />}
      {/*
        Подложка навигации — «таблетка» из макета 3607:37216: белая, размытие
        11, скругление 98. Был вариант с градиентом (3607:37388, #e4faff →
        #f4fbff под 5.6°) — по просьбе вернулись к белой заливке.
        Непрозрачность поднята с макетных 60% до 78%: на пёстром фоне пункты
        меню читались тяжеловато.

        Ширину считаем от контейнера страницы: шапка тянется во всю ширину
        окна, поэтому боковой отступ — это поле до контейнера (100% − 1280) / 2
        плюс 10, то есть 40 отступа контейнера минус 30 напуска. Таблетка
        выступает за содержимое ровно на 30 с каждой стороны, как в макете. На
        узких экранах контейнер шире окна — там `max` оставляет те же 10. По
        вертикали — 8 от краёв шапки.

        На телефоне плашка отступает от краёв окна на 8px. В тестовой версии
        отступ от окна 4px, а между плашкой и содержимым — 16px.

        Подложка ограничена высотой строки навигации: раскрывающаяся панель
        не должна растягивать таблетку. При открытии мобильного/планшетного
        меню строка становится белой и сливается с белой панелью ниже.
        В самом верху страницы закрытую подложку не видно совсем.
      */}
      <div
        aria-hidden
        className={`pointer-events-none absolute -z-10 transition-opacity duration-300 ${
          menuOpen
            ? "inset-x-0 top-[var(--home-promo-h,0px)] h-[var(--header-h)] bg-bg-page"
            : PILL_NAV
              ? `${testHome ? "inset-x-[4px]" : "inset-x-[8px]"} top-[calc(var(--home-promo-h,0px)+8px)] h-[calc(var(--header-h)-16px)] rounded-[98px] bg-[rgba(255,255,255,0.78)] backdrop-blur-[11px] md:inset-x-[max(10px,calc((100%_-_1280px)/2_+_10px))]`
              : "inset-x-0 top-[var(--home-promo-h,0px)] h-[var(--header-h)] bg-bg-page/85 backdrop-blur-[6px]"
        } ${surface ? "opacity-100" : "opacity-0"}`}
      />

      {/*
        Высота полосы прибита к --header-h (62 на телефоне, 81 на десктопе): в
        открытом меню кнопка «Попробовать» из полосы уходит вниз, в блок
        действий, и без фиксированной высоты полоса схлопывалась бы под
        крестик, а логотип прыгал вверх.
      */}
      <div className={`container-page flex min-h-[var(--header-h)] items-center justify-between py-16 ${testHome ? "max-md:px-[20px]!" : ""}`}>
        {/* Logo — desktop 155×33, mobile 117×25 */}
        {/*
          На главной клик по логотипу никуда не ведёт — маршрут тот же, и Next
          просто ничего не делает. При этом в hero к тому моменту может быть
          отыгран сценарий чата, и страница остаётся «в середине разговора».
          Поэтому здесь логотип работает как кнопка «в начало»: шлём сигнал,
          по которому чат сворачивается в исходное состояние (ловит его
          `HeroChat`). На остальных страницах это обычная ссылка на главную.
        */}
        <Link
          href="/"
          aria-label="GigaCowork"
          className="shrink-0"
          onClick={() => {
            if (pathname !== "/") return;
            requestHeroReset();
            backToTop();
          }}
        >
          <Image
            src="/img/logo-gigacowork.svg"
            alt="GigaCowork"
            width={155}
            height={33}
            priority
            className="h-[25px] w-[117px] md:h-[33px] md:w-[155px]"
          />
        </Link>

        {/* Desktop nav */}
        {/*
          Настольное меню включается с xl: после добавления «Малому бизнесу»
          пункты и кнопка не помещаются на узком десктопе. До xl работает
          бургер.
        */}
        <nav ref={navRef} className="hidden items-center xl:flex">
          <ul className="flex items-center gap-8 p-8">
            {NAV_ITEMS.map((item) => {
              if (!item.children) {
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href!}
                      aria-current={
                        isActive(pathname, item.href!) ? "page" : undefined
                      }
                      className="flex items-center justify-center gap-8 rounded-full px-12 py-8 text-body-m text-text-primary transition-colors hover:bg-neutral-100 aria-[current=page]:bg-neutral-100"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }

              const open = openMenu === item.label;
              const lastGroup =
                item.label === NAV_ITEMS[NAV_ITEMS.length - 1].label;
              const groupActive = item.children.some((leaf) =>
                isActive(pathname, leaf.href),
              );
              const main = item.children.filter((leaf) => !leaf.support);
              const support = item.children.filter((leaf) => leaf.support);

              /*
                Dropdown Item (3432:15088): высота 41, отступы по 12, скругление
                полное, Body/M. В ховере — подложка Action/Secondary/Hover
                и текст Text/Strong.

                У раздела, которого ещё нет, — тот же пункт, но текстом
                Text/Tertiary и без ссылки: ведёт он пока в никуда, а клавиатуре
                и скринридеру лучше вообще не предлагать такую цель.

                `muted` — пункт вспомогательного блока внизу: текст на ступень
                тише, ховер общий. Свой, на ступень темнее, у него был, пока
                блок стоял на заливке и обычный ховер с ней совпадал; теперь
                блок выделен рамкой и фон у него общий с панелью.
              */
              const renderLeaf = (leaf: NavLeaf, muted = false) =>
                leaf.soon ? (
                  <span
                    aria-disabled="true"
                    className="flex h-[41px] cursor-default items-center rounded-full px-12 text-body-m whitespace-nowrap text-text-tertiary select-none"
                  >
                    {leaf.label}
                  </span>
                ) : (
                  <Link
                    href={leaf.href}
                    {...(leaf.blank ? BLANK_PROPS : null)}
                    tabIndex={open ? undefined : -1}
                    aria-current={
                      isActive(pathname, leaf.href) ? "page" : undefined
                    }
                    onClick={() => setOpenMenu(null)}
                    className={`flex h-[41px] items-center rounded-full px-12 text-body-m whitespace-nowrap transition-colors hover:bg-action-secondary-hover hover:text-text-strong aria-[current=page]:bg-action-secondary-hover aria-[current=page]:text-text-strong ${
                      muted ? "text-text-secondary" : "text-text-primary"
                    }`}
                  >
                    {leaf.label}
                  </Link>
                );

              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(item.label)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-haspopup="true"
                    onClick={() => setOpenMenu(open ? null : item.label)}
                    /*
                      Navigation Item, State=Hover (3435:15130): подложка
                      Action/Secondary/Hover, текст Text/Strong. Раньше здесь
                      была neutral-100 — на ступень темнее.
                    */
                    className={`flex cursor-pointer items-center justify-center gap-8 rounded-full px-12 py-8 text-body-m transition-colors hover:bg-action-secondary-hover hover:text-text-strong ${
                      open || groupActive
                        ? "bg-action-secondary-hover text-text-strong"
                        : "text-text-primary"
                    }`}
                  >
                    {item.label}
                    <Icon
                      src="/img/icons/chevron-down.svg"
                      className={`h-[5px] w-[9px] text-icon-primary transition-transform duration-200 ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/*
                    Панель начинается вплотную к кнопке (top-full), без зазора —
                    иначе указатель по дороге к ссылке выходит за пределы <li>
                    и меню схлопывается.
                  */}
                  {/*
                    Последняя группа раскрывается влево от своего края: панель
                    шириной 304 у правого пункта вылезала за окно и добавляла
                    странице горизонтальную прокрутку на узком десктопе.
                  */}
                  <div
                    className={`absolute top-full pt-8 transition-[opacity,transform] duration-200 ${
                      lastGroup ? "right-0" : "left-0"
                    } ${
                      open
                        ? "pointer-events-auto translate-y-0 opacity-100"
                        : "pointer-events-none -translate-y-4 opacity-0"
                    }`}
                  >
                    {/*
                      Dropdown Panel (3435:15092): ширина 304, скругление 24,
                      внутренний отступ 12, шаг между пунктами 4, обводка
                      Border/Subtle и тень Elevation/Drop/Sm.

                      Вспомогательный блок — карточка внутри панели, со своим
                      скруглением по всем четырём углам: полоса во всю ширину
                      давала сверху острые углы.

                      Скругления в навигации живут по одному правилу: у
                      вложенного угла радиус внешнего минус отступ между ними.
                      Пункты — таблетки (радиус 20.5 при высоте 41), отступ у
                      плашки 4, значит её угол — 24. Он же у панели, и все три
                      кривые ложатся друг на друга вместо трёх разных.
                    */}
                    <div
                      className={`w-[304px] rounded-24 border border-border-subtle bg-bg-page p-12 shadow-drop-sm ${
                        item.children.length === 0 ? "min-h-[96px]" : ""
                      }`}
                    >
                      <ul className="flex flex-col gap-4">
                        {main.map((leaf) => (
                          <li key={leaf.href}>{renderLeaf(leaf)}</li>
                        ))}
                      </ul>
                      {/*
                        «Что нового» и «Документация» — не сущности платформы,
                        поэтому они отбиты в отдельный блок. Отбивка рамкой, а
                        не заливкой: заливка добавляла в панель второй уровень
                        фона, а рамка только очерчивает группу.
                      */}
                      {support.length > 0 ? (
                        <ul className="mt-8 flex flex-col gap-4 rounded-24 border border-border-subtle p-4">
                          {support.map((leaf) => (
                            <li key={leaf.href}>{renderLeaf(leaf, true)}</li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center gap-16">
            <Button href="/lead" variant="primary" size="md" data-metrica-goal="header-try">
              Попробовать
            </Button>
          </div>
        </nav>

        {/* Mobile actions */}
        <div className="flex items-center gap-8 xl:hidden">
          {/*
            Header/Mobile/Open (2567:9427): в открытом меню в полосе остаются
            только логотип и крестик — кнопка действия уезжает в блок под
            навигацией, чтобы не дублироваться.
          */}
          {!menuOpen && (
            <Button href="/lead" variant="primary" size="sm" data-metrica-goal="header-try">
              Попробовать
            </Button>
          )}
          <button
            type="button"
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="relative size-[24px] cursor-pointer"
          >
            {/*
              Открытое состояние — Icon/Close (2563:9429): крестик вписан в
              квадрат 14×14 внутри иконки 24×24. Поэтому в этом состоянии
              полоски удлиняются с 18 до 20: повёрнутая на 45° полоска даёт
              габарит 20 / √2 ≈ 14.
            */}
            <span
              className={`absolute h-[2px] rounded-[1px] bg-icon-primary transition-all duration-300 ${
                menuOpen
                  ? "top-[11px] left-[2px] w-[20px] rotate-45"
                  : "top-[5px] left-[3px] w-[18px]"
              }`}
            />
            <span
              className={`absolute top-[11px] left-[3px] h-[2px] w-[18px] rounded-[1px] bg-icon-primary transition-opacity duration-200 ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute h-[2px] rounded-[1px] bg-icon-primary transition-all duration-300 ${
                menuOpen
                  ? "top-[11px] left-[2px] w-[20px] -rotate-45"
                  : "top-[17px] left-[3px] w-[18px]"
              }`}
            />
          </button>
        </div>
      </div>

      {/*
        Mobile drawer — Menu/Content (2567:9445): белая подложка, отступы 40
        сверху и 64 снизу, шаг 24 между навигацией и блоком действий.
      */}
      <div
        className={`overflow-hidden bg-bg-page transition-[max-height,opacity] duration-300 xl:hidden ${
          menuOpen
            ? "max-h-[calc(100dvh-var(--header-h)-var(--home-promo-h,0px))] overflow-y-auto opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="container-page flex flex-col gap-24 pt-40 pb-64">
          <nav className="flex flex-col gap-8">
            {NAV_ITEMS.map((item) => {
              if (!item.children) {
                return (
                  <Link
                    key={item.label}
                    href={item.href!}
                    onClick={() => setMenuOpen(false)}
                    /*
                    Navigation Item (320:31) как есть: отступы 12/8, Body/L,
                    содержимое по центру строки — так пункты стоят в макете.
                  */
                    className="flex items-center justify-center rounded-full px-12 py-8 text-body-l text-text-primary"
                  >
                    {item.label}
                  </Link>
                );
              }

              const open = openMobile === item.label;

              return (
                <div key={item.label} className="flex flex-col gap-8">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenMobile(open ? null : item.label)}
                    /*
                    Шеврон в макете этого экрана не нарисован, но оставлен
                    намеренно: за «О платформе» и «Сценарии» стоят вложенные
                    страницы, и с телефона они открываются только отсюда — без
                    шеврона пункт выглядит обычной ссылкой. Это штатное
                    состояние Navigation Item (Show Chevron), а не отсебятина.
                    Раскрытый пункт подсвечивается как в ховере.
                  */
                    className={`flex cursor-pointer items-center justify-center gap-8 rounded-full px-12 py-8 text-body-l transition-colors ${
                      open
                        ? "bg-action-secondary-hover text-text-strong"
                        : "text-text-primary"
                    }`}
                  >
                    {item.label}
                    <Icon
                      src="/img/icons/chevron-down.svg"
                      className={`h-[6px] w-[11px] text-icon-primary transition-transform duration-200 ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    /*
                    Потолок раскрывашки считается от самого длинного списка —
                    «Сценарии» с восемью ролями (8 × 41 + 7 × 4 + 8 снизу).
                    С прежними 240 половина пунктов оказывалась срезанной.
                  */
                    className={`overflow-hidden transition-[max-height,opacity] duration-300 ${
                      open ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    {item.children.length === 0 ? (
                      <div
                        aria-hidden
                        className="mx-auto min-h-[72px] max-w-[304px] rounded-24 border border-border-subtle bg-bg-page"
                      />
                    ) : null}
                    {/*
                      Тот же Dropdown Item (3432:15088), что и на десктопе.
                      Вспомогательные страницы отбиты отдельным блоком, как и
                      в раскрывашке на десктопе, — рамкой, а не заливкой.
                    */}
                    {(
                      [
                        [item.children.filter((leaf) => !leaf.support), false],
                        [item.children.filter((leaf) => leaf.support), true],
                      ] as [NavLeaf[], boolean][]
                    ).map(([leaves, muted]) =>
                      leaves.length === 0 ? null : (
                        <ul
                          key={muted ? "support" : "main"}
                          className={`flex flex-col gap-4 ${
                            muted
                              ? "mt-8 mb-8 rounded-24 border border-border-subtle p-4"
                              : "pb-8"
                          }`}
                        >
                          {leaves.map((leaf) => (
                            <li key={leaf.href}>
                              {leaf.soon ? (
                                <span
                                  aria-disabled="true"
                                  className="flex h-[41px] cursor-default items-center justify-center rounded-full px-12 text-body-m text-text-tertiary select-none"
                                >
                                  {leaf.label}
                                </span>
                              ) : (
                                <Link
                                  href={leaf.href}
                                  {...(leaf.blank ? BLANK_PROPS : null)}
                                  tabIndex={open ? undefined : -1}
                                  aria-current={
                                    isActive(pathname, leaf.href)
                                      ? "page"
                                      : undefined
                                  }
                                  onClick={() => setMenuOpen(false)}
                                  className={`flex h-[41px] items-center justify-center rounded-full px-12 text-body-m transition-colors active:bg-action-secondary-hover active:text-text-strong aria-[current=page]:bg-action-secondary-hover aria-[current=page]:text-text-strong ${
                                    muted
                                      ? "text-text-secondary"
                                      : "text-text-primary"
                                  }`}
                                >
                                  {leaf.label}
                                </Link>
                              )}
                            </li>
                          ))}
                        </ul>
                      ),
                    )}
                  </div>
                </div>
              );
            })}
          </nav>

          {/*
          Menu/Actions (2567:41846): кнопки шириной 212 по центру, шаг 12.
          «Войти» из макета не переносим — на сайте её нет.
        */}
          <div className="flex flex-col items-center gap-12">
            <Button
              href="/lead"
              variant="primary"
              size="lg"
              className="w-[212px]"
              data-metrica-goal="header-try"
              onClick={() => setMenuOpen(false)}
            >
              Попробовать
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
