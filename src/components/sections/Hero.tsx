import { HeroImage } from "@/components/ui/HeroImage";
/* Icon вернётся вместе с кнопкой «Войти» — см. закомментированный блок ниже. */
import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import styles from "./Hero.module.css";

/**
 * Hero
 * Figma desktop: 1927:15554 (1440×685, pt-160 / pb-80, gap-40)
 *   – Hero / Content 1927:15558, PROTO / Hero Chat · Embedded 1933:85345
 * Figma mobile:  1927:17359 (390×533, pt-120 / pb-64, gap-32)
 *   – Hero / Content 1927:17363, Hero / CTA 1927:17366 (no composer, no scenario chips)
 *
 * The embedded chat (composer + scenario chips + message list) lives entirely in
 * `@/components/interactive/HeroChat` and is injected through the `chat` slot —
 * the hero must contain exactly one composer and one set of chips.
 */

/**
 * Подложка hero.
 *
 * Картинка масштабируется под ВЫСОТУ РАСКРЫТОГО ЧАТА сразу и дальше не
 * пересчитывается. Слой имеет фиксированную высоту `BKG_BAND` и прижат к верху,
 * `object-cover` считается от него, а не от самой секции — поэтому рост hero
 * ничего не меняет в масштабе, а просто открывает
 * нижнюю часть уже отрисованной подложки.
 *
 * Мобильный: у картинки другая пропорция, чем у узкого высокого экрана, и hero
 * там не растёт (чата нет) — поэтому слой равен секции и работает обычный cover.
 */

/**
 * Полоса подложки.
 *
 * Мобильный: слой равен секции, работает обычный cover. Отдельный кадр
 * pic_home_mob-no-arc.webp (1170×1677) уже обрезан под вертикальный экран, поэтому
 * сдвигать и растягивать слой, как раньше, не нужно.
 * Десктоп: слой во всю ширину и высотой под hero с раскрытым чатом (≈1183px).
 */
const BKG_BAND = "inset-0 md:top-0 md:bottom-auto md:h-[1200px] md:w-full";

/**
 * Страховка на случай, если секция окажется выше полосы: цвет нижнего ряда
 * пикселей подложки, стык в стык.
 *
 * У прежней bkg.png низ был голубым и переливался по горизонтали, поэтому здесь
 * стоял градиент из двенадцати замеров. У pic_home.webp весь нижний ряд —
 * чистый #ffffff, так что достаточно ровной заливки.
 */
const BKG_EDGE = "linear-gradient(to right, #ffffff 0%, #ffffff 100%)";

const benefits = [
  {
    title: "Автономные процессы",
    description: "Агенты действуют сами по расписанию или событию, проходят цепочки действий и передают результат на проверку команде.",
  },
  {
    title: "Единая среда",
    description: "Общее рабочее пространство для сотрудников, ИИ-агентов и корпоративных данных.",
  },
  {
    title: "Непрерывное улучшение",
    description: "Лучшие сценарии пополняют библиотеку навыков команды. Агенты следуют вашим регламентам и учитывают опыт прошлых задач, чтобы работать точнее.",
  },
];

/*
  Раньше здесь стояла стопка слоёв с `backdrop-filter`, дававшая прогрессивное
  размытие подложки к центральной вертикали (радиусы 1.5 / 3 / 5 / 8 с
  сужающимися масками). По просьбе убрано: картинка hero показывается как есть.
*/

export type HeroProps = {
  /** Слот для встроенного чата (PROTO / Hero Chat · Embedded), только desktop. */
  chat?: ReactNode;
};

export function Hero({ chat }: HeroProps) {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className={`${styles.hero} relative isolate overflow-hidden`}
    >
      {/* bkg — Figma 1927:15555 / 1927:17360 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        style={{ backgroundImage: BKG_EDGE }}
      >
        <div className={`absolute ${BKG_BAND}`}>
          <HeroImage
            desktop="/img/pic_home.webp"
            mobile="/img/pic_home_mob-no-arc.webp"
            className="absolute inset-0 size-full object-cover [object-position:center_top]"
          />
        </div>
      </div>

      <div className="container-page flex flex-col items-center gap-32 pb-[calc(64px+var(--hero-promo-backfill-h))] pt-[calc(16px+var(--header-h)+var(--home-promo-h,0px))] md:gap-40 md:pb-[calc(80px+var(--hero-promo-backfill-h))] md:pt-[calc(160px+var(--home-promo-h,0px))]">

        {/* Hero / Content */}
        <div className={`${styles.copy} flex flex-col items-center gap-16 text-center text-text-primary md:gap-24`}>
          <h1
            id="hero-title"
            className="max-w-[358px] text-balance text-[clamp(28px,8.2vw,36px)] leading-[1.2] font-medium tracking-[-0.02em] md:max-w-[780px] md:text-h1"
          >
            Система управления бизнесом на&nbsp;основе ИИ-агентов
          </h1>

          <p className="max-w-[358px] text-balance text-body-l md:max-w-[780px]">
            Подключайте агентов к&nbsp;бизнес-процессам в&nbsp;единой среде. Они реагируют
            на&nbsp;события в&nbsp;ваших системах, сами выполняют задачи и&nbsp;помогают принимать решения.
          </p>
        </div>

        <div className={`flex w-full max-w-[358px] flex-col items-center gap-16 ${chat ? "md:hidden" : ""}`}>
          <Button
            href="/lead"
            variant="primary"
            size="lg"
            className="text-body-m!"
          >
            Попробовать платформу
          </Button>
          {/*
            «Войти» временно убрана — как и в шапке, и на странице лид-формы:
            входить пока некуда. Вернуть — раскомментировать.

            <Button href="#login" variant="ghost" size="lg">
              Войти
              <Icon src="/img/icons/arrow-up-right.svg" className="size-[9px] text-icon-primary" />
            </Button>
          */}
        </div>

        {chat ?? (
          <ul className="grid w-full gap-12 md:grid-cols-3 md:gap-16">
            {benefits.map(({ title, description }) => (
              <li key={title} className="rounded-24 bg-white/90 p-24 text-text-primary">
                <h2 className="text-h4">{title}</h2>
                <p className="mt-12 text-body-m">{description}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default Hero;
