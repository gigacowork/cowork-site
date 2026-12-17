"use client";

import { useEffect, useRef, useState } from "react";
import { HeroImage } from "@/components/ui/HeroImage";
import Icon from "@/components/ui/Icon";
import Image from "@/components/ui/Image";
import { HERO_RESET_EVENT } from "@/lib/hero-reset";
import ResultChat from "./ResultChat";
import type { ResultKind } from "./results";
import styles from "./ResultsHero.module.css";

const slides = ([
  ["offers", "Сравни предложения двух поставщиков с учётом доставки и гарантии", "Сравнение КП", "files-compare"],
  ["report", "Собери отчёт из amoCRM и 1С. На сколько расходы выше плана?", "Отчёт за сентябрь", "file-chart"],
  ["candidate-selection", "Сравни три резюме и подскажи, кого пригласить на интервью", "Подбор аналитика", "users-round"],
  ["customer-request", "Создай сделку по письму Анны и уточни у неё детали заказа", "Заявка клиента", "accounting-mail"],
  ["contract", "Проверь договор поставки и выдели спорные условия", "Проверка договора", "file-check"],
] satisfies [ResultKind, string, string, string][]).map(([kind, prompt, title, icon]) => ({
  kind,
  prompt, title,
  icon: `/img/${["files-compare", "file-chart", "file-check"].includes(icon) ? "kommersant-promo-v2" : "icons"}/${icon}.svg`,
}));

const cycle = (n: number) => ((n % slides.length) + slides.length) % slides.length;
const interval = 6200;

function Output({ kind }: { kind: string }) {
  switch (kind) {
    case "offers": return <>
      <b>75 000 ₽</b><p>экономия с поставщиком Б</p>
      <div className={styles.prices}>
        <span>А <em>1 225 000 ₽</em></span>
        <span>Б <em>1 150 000 ₽</em></span>
      </div>
      <div className={styles.note}>Доставка включена<br />Гарантия 24 месяца</div>
      <footer><Icon src="/img/icons/check.svg" className="size-[1.3em]" /> Выгоднее на 6,1%</footer>
    </>;
    case "report": return <>
      <b>+7,2%</b><p>расходы сверх плана</p>
      <div className={styles.chart}>
        <div><span>3 млн</span></div><div><span>3,216 млн</span></div>
      </div>
      <div className={styles.legend}><span>План</span><span>Факт</span></div>
      <footer>
        <Image src="/img/connectors/logos/amocrm.webp" alt="" width={32} height={32} />
        <Image src="/img/connectors/logos/1c.webp" alt="" width={32} height={32} />
        amoCRM и 1С
      </footer>
    </>;
    case "contract": return <>
      <b>2 риска</b><p>в договоре поставки</p>
      <div className={styles.paper}>
        <strong>3.1. Порядок оплаты</strong><div /><div />
        <mark>Срок оплаты не указан</mark>
        <strong>4.2. Стоимость</strong><div />
        <mark>Цена может измениться</mark>
      </div>
      <footer>Договор поставки.pdf</footer>
    </>;
    case "candidate-selection": return <>
      <b>1 из 3</b><p>владеет всеми навыками</p>
      <div className={styles.people}>{["А", "Б", "В"].map((letter, i) =>
        <div key={letter}><i>{letter}</i> Кандидат {letter}<strong>{3-i}/3</strong></div>)}</div>
      <footer>SQL · Python · Power BI</footer>
    </>;
    case "customer-request": return <>
      <b>300 шт.</b><p>карточки для меню</p>
      <div className={styles.mail}>
        <span><Image src="/img/connectors/logos/mail-pochta.webp" alt="" width={32} height={32} />Анна Лапина</span>
        <strong>Кафе «Корица и мёд»</strong>
        <p>Двусторонняя печать<br/>Формат А6 · Самовывоз</p>
      </div>
      <footer><Icon src="/img/icons/check.svg" className="size-[1.3em]"/> Сделка создана</footer>
    </>;
  }
}

function TypedPrompt({ text, animate }: { text: string; animate: boolean }) {
  const [length, setLength] = useState(0);
  useEffect(() => {
    if (!animate) return;
    let n = 0;
    const timer = setInterval(() => {
      setLength(++n);
      if (n >= text.length) clearInterval(timer);
    }, 29);
    return () => clearInterval(timer);
  }, [animate, text]);
  return <p className={styles.prompt} aria-label={text}>
    <span aria-hidden>{animate ? text.slice(0, length) : text}{animate && length < text.length && <i />}</span>
  </p>;
}

export default function ResultsHero() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(true);
  const [opened, setOpened] = useState(false);
  const [animate, setAnimate] = useState(false);
  const hero = useRef<HTMLElement>(null);
  const result = useRef<HTMLDialogElement>(null);
  const touch = useRef<{x:number; y:number} | null>(null);
  const { prompt, title, icon } = slides[cycle(index)];

  function move(step: number) {
    setIndex(current => current + step);
  }

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const setup = () => {
      setAnimate(!reduced.matches);
      setPlaying(!reduced.matches);
    };
    const reset = () => {
      result.current?.close();
      setIndex(0);
      setup();
    };
    let onScreen = true;
    const sync = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    }, { threshold: .15 });
    observer.observe(hero.current!);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", setup);
    window.addEventListener(HERO_RESET_EVENT, reset);
    setup();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", setup);
      window.removeEventListener(HERO_RESET_EVENT, reset);
    };
  }, []);

  useEffect(() => {
    if (!playing || !visible || opened) return;
    const timer = setTimeout(() => move(1), interval);
    return () => clearTimeout(timer);
  }, [playing, visible, opened, index]);

  useEffect(() => {
    const kind = new URLSearchParams(location.search).get("scenario");
    const selected = slides.findIndex(slide => slide.kind === kind);
    if (selected >= 0) {
      setIndex(selected);
      setOpened(true);
    }
  }, []);

  useEffect(() => {
    if (opened) result.current?.showModal();
  }, [opened]);

  function show() {
    setOpened(true);
  }

  function closeResult() {
    setOpened(false);
    const url = new URL(location.href);
    if (url.searchParams.has("scenario")) {
      url.searchParams.delete("scenario");
      history.replaceState(history.state, "", url);
    }
  }

  return (
    <section id="hero" className={styles.hero} ref={hero} aria-labelledby="hero-title">
      <HeroImage desktop="/img/pic_home.webp" mobile="/img/pic_home_mob-no-arc.webp"
        className={`${styles.backdrop} absolute inset-0 -z-10 size-full object-cover object-top opacity-50`} />
      <h1 id="hero-title">Делегируйте работу ИИ-агентам</h1>
      <p className={styles.subtitle}>Повышайте продуктивность сотрудников и ускоряйте процессы компании без изменения ИТ-систем</p>
      <div className={styles.carousel} role="region" aria-label="Примеры работы ИИ-агентов"
        onKeyDown={e => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            move(e.key === "ArrowLeft" ? -1 : 1);
          }
        }}
        onTouchStart={e => {
          const t = e.touches[0];
          touch.current = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
        }}
        onTouchEnd={e => {
          const start = touch.current;
          touch.current = null;
          if (!start || e.touches.length) return;
          const dx = start.x - e.changedTouches[0].clientX;
          if (Math.abs(dx) > Math.max(36, Math.abs(start.y - e.changedTouches[0].clientY) * 1.4)) move(Math.sign(dx));
        }}>
        <div className={styles.gallery}>
          {[-4,-3,-2,-1,0,1,2,3,4].map(offset => {
            const slide = slides[cycle(index + offset)];
            const hidden = Math.abs(offset) > 2;
            return (
              <button type="button" key={index + offset} className={styles.card} inert={hidden} aria-hidden={hidden}
                data-kind={slide.kind} data-position={offset}
                aria-label={slide.title} aria-current={!offset ? "true" : undefined}
                onClick={() => offset ? move(offset) : show()}>
                <span className={styles.sheet}>
                  <span className={styles.label}><Icon src={slide.icon} className="size-[1.4em]" />{slide.title}</span>
                  <Output kind={slide.kind} />
                </span>
              </button>
            );
          })}
        </div>
        <div className={styles.chat} aria-live={playing ? "off" : "polite"}>
          <TypedPrompt key={index} text={prompt} animate={animate && playing} />
          <div className={styles.tools}>
            <span><Icon src={icon} className="size-[1.3em]" />{title}</span>
            <button type="button" onClick={show} aria-haspopup="dialog">
              Показать результат <Icon src="/img/icons/arrow-next.svg" className="size-[17px]" />
            </button>
          </div>
        </div>
        <div className={styles.controls}>
          <button aria-label="Предыдущий сценарий" onClick={() => move(-1)}><Icon src="/img/icons/pagination-arrow-left.svg" className="size-[20px]" /></button>
          <button aria-label={playing ? "Приостановить карусель" : "Запустить карусель"} onClick={() => setPlaying(v => !v)}>
            {playing ? <i /> : <Icon src="/img/icons/play.svg" className="size-[15px]" />}
          </button>
          <button aria-label="Следующий сценарий" onClick={() => move(1)}><Icon src="/img/icons/pagination-arrow-right.svg" className="size-[20px]" /></button>
        </div>
      </div>
      <dialog ref={result} className={styles.dialog} aria-labelledby="result-title"
        onClose={closeResult} onClick={e => {if (e.target === e.currentTarget) result.current?.close()}}>
        {opened && <ResultChat slides={slides} index={cycle(index)} select={setIndex}
          close={() => result.current?.close()} />}
      </dialog>
    </section>
  );
}
