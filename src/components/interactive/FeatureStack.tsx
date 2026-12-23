"use client";

import Image from "@/components/ui/Image";
import { Fragment, useEffect, useRef } from "react";

import { createStackCollapse } from "@/lib/stack-collapse";
import {
  applyStickyTail,
  clearStickyTail,
  stackRelease,
  stickyTailFor,
} from "@/lib/sticky-tail";

/**
 * Стопка возможностей платформы (2888:17785).
 *
 * Механика как в референсе stack-cards.webflow.io: превью наслаиваются друг на
 * друга на липких позициях, а текст слева стоит на месте и целиком сменяется на
 * подпись той карточки, что сейчас наверху.
 *
 * Наслоение сделано на чистом CSS (`position: sticky` с нарастающим `top`),
 * поэтому оно не зависит от JS и не дёргается за колесом. JS нужен только
 * чтобы понять, какая карточка взяла верх, и переключить текст.
 *
 * ── Почему одна сетка, а не две колонки ─────────────────────────────────────
 * На мобильном макете (2888:17927) текст идёт НАД своим превью, на десктопе —
 * сбоку и с подменой. Чтобы не дублировать заголовки в разметке ради двух
 * раскладок, всё лежит в одной grid: в DOM порядок мобильный (текст, превью,
 * текст, превью…), а на lg тексты переезжают в первую колонку и занимают одну
 * и ту же ячейку на всю высоту секции, превью — во вторую, по строкам.
 *
 * ── Почему подмена написана на стилях, а не на состоянии React ───────────────
 * Переключение через `useState` работало, но применялось с заметной и плавающей
 * задержкой: обновление приходит из обработчика скролла, вне событий React, и
 * планировщик волен отложить перерисовку — на скролле это читается как «подпись
 * отстала от картинки». Здесь достаточно снять и вернуть прозрачность, поэтому
 * пишем напрямую в стиль, как это уже сделано в StackingCards. Разметка от
 * этого не зависит: без JS видна первая подпись, и это корректное состояние.
 */

export type FeatureStackItem = {
  title: string;
  text: string;
  /**
   * Список примеров под текстом. Есть не у всех блоков: в макете он показан
   * только у «Навыков» (1833:7520) — маркеры-точки 8 px в боксе 24 и подписи
   * Body/L. У остальных под заголовком только абзац.
   */
  bullets?: string[];
  preview: string;
  previewInsets?: { top: number; right: number; bottom: number; left: number };
};

/**
 * Отступ липкой стопки от верха окна: шапка сайта (81) плюс липкий заголовок
 * секции (≈150) плюс воздух. Заголовок остаётся на виду, пока едут карточки,
 * поэтому стопка начинается под ним, а не под одной шапкой.
 */
const STICKY_TOP = 248;
/**
 * Насколько выглядывает край предыдущей карточки. 36, а не 44: со сдвинутым
 * вниз началом стопки более крупный шаг уводил нижний край последней карточки
 * за пределы экрана высотой 900.
 */
const CARD_STEP = 36;
/**
 * Момент, когда карточка считается «взявшей верх» и текст слева сменяется:
 * её край опустился ниже липкой линии на эту долю собственной высоты, то есть
 * она закрыла больше половины предыдущей. Считаем от карточки, а не от высоты
 * окна, иначе на низком экране подмена уезжает относительно картинки.
 */
const TAKEOVER = 0.45;

/**
 * Тень карточки — Elevation/Drop/Lg (2888:17921) в записи для filter.
 *
 * Её носит только передняя карточка и те, что ещё въезжают снизу. У карточек,
 * которые уже ушли под стопку, тень снимается: их тени падали друг на друга и
 * на выступающие сверху полоски, пять слоёв складывались, и вокруг стопки
 * набиралась грязная серая кайма.
 */
const SHADOW = "drop-shadow(0 12px 24px #60738f33)";

/** Отсекаем поля экспорта до наложения общей тени стопки. */
function FeaturePreview({ item, priority }: { item: FeatureStackItem; priority: boolean }) {
  const { top, right, bottom, left } = item.previewInsets ?? { top: 0, right: 0, bottom: 0, left: 0 };
  const frameWidth = 1176;
  const frameHeight = 800;
  const radius = 48;
  const width = frameWidth + left + right;
  const height = frameHeight + top + bottom;

  return (
    <div
      data-preview
      className="relative overflow-hidden drop-shadow-[0_12px_24px_#60738f33]"
      style={{
        aspectRatio: `${frameWidth} / ${frameHeight}`,
        borderRadius: item.previewInsets ? `${100 * radius / frameWidth}% / ${100 * radius / frameHeight}%` : undefined,
      }}
    >
      <Image
        src={item.preview}
        alt={`Интерфейс GigaCowork: ${item.title.toLowerCase()}`}
        width={width}
        height={height}
        priority={priority}
        className="absolute h-auto max-w-none"
        style={{
          width: `${100 * width / frameWidth}%`,
          left: `${-100 * left / frameWidth}%`,
          top: `${-100 * top / frameHeight}%`,
        }}
      />
    </div>
  );
}

export function FeatureStack({ items }: { items: FeatureStackItem[] }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-card]"));
    const texts = Array.from(root.querySelectorAll<HTMLElement>("[data-text]"));
    const shots = cards.map((card) => card.querySelector<HTMLElement>("[data-preview]"));
    if (cards.length < 2 || texts.length !== cards.length) return;

    const desktop = window.matchMedia("(min-width: 1024px)");
    /* Сборка стопки в конце — общая для всех стопок сайта. */
    const collapse = createStackCollapse({
      root,
      cards,
      stickyTop: STICKY_TOP,
      cardStep: CARD_STEP,
    });

    /*
      Липкий заголовок секции живёт снаружи стопки, но открепиться должен вместе
      с ней: иначе стопка уезжает вверх, а заголовок ещё стоит.

      Момент открепления у липкого элемента — когда до низа общего контейнера
      остаётся ровно его высота плюс смещение сверху. У карточки это
      STICKY_TOP + её высота, у заголовка — top + его высота, и второе меньше,
      поэтому он и держится дольше. Разницу дописываем ему прозрачным хвостом
      снизу: липкий диапазон удлиняется на неё, и оба отрываются одновременно.

      Хвост гасится отрицательным отступом не у самого заголовка, а у обёртки
      стопки: собственный отрицательный margin вошёл бы в ту же границу, по
      которой считается открепление, и погасил бы прибавку.
    */
    const header =
      root
        .closest("section")
        ?.querySelector<HTMLElement>("[data-stack-header]") ?? null;
    /* Переменную держим на общем родителе — её читают и заголовок, и обёртка. */
    const scope = header?.parentElement ?? null;

    /*
      Тем же приёмом укорачивается липкий диапазон подписи слева — общий для
      всех стопок сайта код в `src/lib/sticky-tail.ts`.

      Подпись живёт в ячейке на всю высоту сетки, а низ у сетки дальше низа
      стопки: после карточек идёт строка-распорка. Из-за этого подпись
      отрывалась почти на 350 позже карточек и последняя из них — «Запуск по
      расписанию или событию» — оставалась висеть в пустоте, когда заголовок
      и стопка уже уехали.
    */
    const syncTail = () => {
      if (!desktop.matches) {
        scope?.style.removeProperty("--stack-tail");
        texts.forEach(clearStickyTail);
        return;
      }

      const release = stackRelease(cards, STICKY_TOP);
      texts.forEach((text) => applyStickyTail(text, release));

      if (!header || !scope) return;
      /* Сначала обнуляем: прошлый хвост иначе войдёт в замер высоты. */
      scope.style.setProperty("--stack-tail", "0px");
      scope.style.setProperty(
        "--stack-tail",
        `${stickyTailFor(header, release)}px`,
      );
    };

    let shown = -1;

    const paint = (next: number) => {
      if (next === shown) return;
      shown = next;
      texts.forEach((text, i) => {
        const on = i === next;
        text.style.opacity = on ? "1" : "0";
        text.style.pointerEvents = on ? "" : "none";
        text.setAttribute("aria-hidden", on ? "false" : "true");
      });
      /*
        Тень остаётся у передней карточки и у тех, что ещё идут снизу: они
        видны на фоне и отделяются от стопки. У закрытых карточек её нет —
        показывается только верхняя полоска, и тень там не нужна.
      */
      shots.forEach((shot, i) => {
        if (shot) shot.style.filter = i >= next ? SHADOW : "none";
      });
    };

    const reset = () => {
      shown = -1;
      texts.forEach((text) => {
        text.style.opacity = "";
        text.style.pointerEvents = "";
        text.removeAttribute("aria-hidden");
      });
      /* Хвост держится на инлайновом стиле — снимаем вместе с остальным. */
      if (!desktop.matches) {
        texts.forEach(clearStickyTail);
      }
      /* Ниже lg стопки нет, карточки не перекрываются — тень у всех. */
      shots.forEach((shot) => {
        if (shot) shot.style.filter = "";
      });
      /* И раскладка возвращается к исходным позициям из разметки. */
      collapse.layout(0);
    };

    const update = () => {
      // Ниже lg подмены нет: текст и превью идут парами обычным потоком.
      if (!desktop.matches) {
        reset();
        return;
      }

      const t = collapse.progress();
      collapse.layout(t);

      /*
        Пока стопка собирается, карточки едут вверх, и край каждой снова
        оказывается выше линии подмены — без этой оговорки подпись слева
        перескочила бы назад на предпоследний пункт. Стопка собирается —
        значит, верх за последней карточкой.
      */
      if (t > 0) {
        paint(cards.length - 1);
        return;
      }

      const line = STICKY_TOP + cards[0].offsetHeight * TAKEOVER;
      let next = 0;
      cards.forEach((card, i) => {
        if (card.getBoundingClientRect().top <= line) next = i;
      });
      paint(next);
    };

    /*
      Считаем синхронно в обработчике: браузер и так отдаёт не больше одного
      события скролла на кадр, а пять замеров стоят дёшево. Плюс одна проверка
      следующим кадром — на случай одиночного прыжка (переход по якорю,
      восстановление позиции при возврате «назад»), когда события скролла
      больше не будет, а липкие координаты к моменту обработчика ещё не
      пересчитаны.
    */
    let frame = 0;
    const onScroll = () => {
      update();
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          update();
        });
      }
    };

    /* Хвост зависит от размеров, а не от прокрутки — пересчитываем по resize. */
    const onResize = () => {
      syncTail();
      onScroll();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    desktop.addEventListener("change", onResize);
    collapse.reduceMotion.addEventListener("change", onResize);
    syncTail();
    update();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      desktop.removeEventListener("change", onResize);
      collapse.reduceMotion.removeEventListener("change", onResize);
      scope?.style.removeProperty("--stack-tail");
      texts.forEach(clearStickyTail);
      reset();
      /* Последним: `reset` возвращает исходные `--top`, здесь они уже не нужны. */
      collapse.clear();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      /*
        Строки задаём явно: без них `grid-row: 1 / -1` у текстовой колонки
        схлопнулось бы в одну неявную строку, и текст перестал бы быть липким.
        Плюс одна строка сверху нормы — под распорку в конце.
      */
      style={{ "--rows": String(items.length + 1) } as React.CSSProperties}
      className="grid grid-cols-1 gap-24 lg:grid-cols-[minmax(0,1fr)_680px] lg:grid-rows-[repeat(var(--rows),auto)] lg:gap-x-40 lg:gap-y-[88px]"
    >
      {items.map((item, i) => (
        <Fragment key={item.title}>
          {/*
            Тексты занимают одну и ту же ячейку первой колонки на всю высоту
            секции, поэтому липкий блок внутри может ехать вдоль всей стопки.
          */}
          <div className="lg:col-start-1 lg:row-[1/-1]">
            <div
              data-text
              className={`lg:sticky lg:top-[288px] lg:transition-opacity lg:duration-500 motion-reduce:lg:transition-none ${
                i === 0 ? "" : "lg:opacity-0"
              }`}
            >
              <div className="flex flex-col gap-12 lg:max-w-[380px]">
                <h3 className="text-h4 font-medium text-text-primary md:text-h3">
                  {item.title}
                </h3>
                <p className="text-body-m text-text-secondary">{item.text}</p>
                {item.bullets ? (
                  <ul className="flex flex-col gap-12 pt-8">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-8">
                        {/* Маркер: точка 8 в боксе 24 — как Bullet Icon / Ellipse в макете. */}
                        <span
                          aria-hidden
                          className="flex size-[24px] shrink-0 items-center justify-center"
                        >
                          <span className="size-[8px] rounded-full bg-text-primary" />
                        </span>
                        <span className="text-body-m text-text-secondary">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          </div>

          <div
            data-card
            style={
              {
                "--row": String(i + 1),
                "--top": `${STICKY_TOP + i * CARD_STEP}px`,
                zIndex: i + 1,
              } as React.CSSProperties
            }
            className="lg:sticky lg:top-[var(--top)] lg:col-start-2 lg:row-start-[var(--row)]"
          >
            <FeaturePreview item={item} priority={i === 0} />
          </div>
        </Fragment>
      ))}

      {/*
        Пустая строка-распорка в конце. Липкий диапазон карточки ограничен
        контентной областью сетки, поэтому нижний padding его не удлинил бы:
        нужна именно строка. Без неё последняя карточка уезжает вверх, едва
        успев сесть на своё место.
      */}
      <div
        aria-hidden
        data-spacer
        style={{ "--row": String(items.length + 1) } as React.CSSProperties}
        className="hidden lg:col-start-2 lg:row-start-[var(--row)] lg:block lg:h-[55vh]"
      />
    </div>
  );
}

export default FeatureStack;
