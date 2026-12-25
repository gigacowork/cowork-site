"use client";

import { useEffect, useRef, useState } from "react";
import { HeroImage } from "@/components/ui/HeroImage";
import ResultPreview from "./ResultPreview";
import { HERO_RESET_EVENT } from "@/lib/hero-reset";
import { Composer } from "@/components/interactive/scenario-demo/ScenarioDemo";
import ResultChat from "./ResultChat";
import type { ResultKind } from "./results";
import styles from "./ResultsHero.module.css";

const slides = [
  { kind: "offers", title: "Сравнить поставщиков", prompt: "Сравни предложения поставщиков с учётом доставки и гарантии" },
  { kind: "report", title: "Собрать отчёт о расходах", prompt: "Собери отчёт за прошлый месяц по данным 1С" },
  { kind: "candidate-selection", title: "Подобрать кандидатов", prompt: "Проведи анализ кандидатов на должность аналитика" },
  { kind: "customer-request", title: "Обработать заказы из почты", prompt: "Регулярно проверяй заказы в почте, обновляй CRM и готовь ответы по прайсу" },
  { kind: "contract", title: "Проверить договор", prompt: "Проверь договор поставки и выдели спорные условия" },
] satisfies { kind: ResultKind; title: string; prompt: string }[];

const cycle = (n: number) => ((n % slides.length) + slides.length) % slides.length;
const interval = 6200;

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
  return <p className={styles.prompt}>
    <span className="sr-only">{text}</span>
    <span aria-hidden>{animate ? text.slice(0, length) : text}{animate && length < text.length && <i />}</span>
  </p>;
}

export default function ResultsHero() {
  const [index, setIndex] = useState(0);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [visible, setVisible] = useState(true);
  const [opened, setOpened] = useState(false);
  const [animate, setAnimate] = useState(false);
  const playing = animate && !keyboardFocus && visible && !opened;
  const hero = useRef<HTMLElement>(null);
  const result = useRef<HTMLDialogElement>(null);
  const touch = useRef<{x:number; y:number} | null>(null);
  const { prompt } = slides[cycle(index)];

  function move(step: number) {
    setIndex(current => current + step);
  }

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const setup = () => {
      setAnimate(!reduced.matches);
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
    if (!playing) return;
    const timer = setTimeout(() => move(1), interval);
    return () => clearTimeout(timer);
  }, [playing, index]);

  useEffect(() => {
    const element = hero.current;
    if (!element || opened) return;

    let distance = 0;
    let lastWheel = 0;
    let lastDelta = 0;
    let movedAt: number | null = null;
    function onWheel(event: WheelEvent) {
      const { deltaMode, deltaX, deltaY, timeStamp } = event;
      if (event.ctrlKey || event.metaKey || !deltaX) return;

      // Give slow swipes more time to accumulate before the first card change.
      const paused = timeStamp - lastWheel > (movedAt === null ? 220 : 140);
      const horizontal = Math.abs(deltaX) > Math.abs(deltaY) * 1.15;
      if (!horizontal) {
        // Absorb rounding noise at the end of a horizontal swipe.
        if (!paused && movedAt !== null && Math.abs(deltaY) <= 2 && event.cancelable) event.preventDefault();
        return;
      }
      if (event.cancelable) event.preventDefault();

      const unit = deltaMode === WheelEvent.DOM_DELTA_LINE ? 16
        : deltaMode === WheelEvent.DOM_DELTA_PAGE ? window.innerWidth : 1;
      const dx = deltaX * unit;
      // A second flick can reverse or accelerate before momentum has stopped.
      const accelerated = movedAt !== null && timeStamp - movedAt > 80
        && Math.abs(dx) >= Math.max(6, Math.abs(lastDelta) * 1.6);
      if (paused || dx * lastDelta < 0 || accelerated) {
        distance = 0;
        movedAt = null;
      }
      lastWheel = timeStamp;
      lastDelta = dx;
      if (movedAt !== null) return;

      distance += dx;
      if (Math.abs(distance) >= 20) {
        move(Math.sign(distance));
        movedAt = timeStamp;
      }
    }

    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, [opened]);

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
      <p className={styles.subtitle}>Повышайте продуктивность сотрудников <span>и ускоряйте процессы компании без изменения ИТ-систем</span></p>
      <div className={styles.carousel} role="region" aria-label="Примеры работы ИИ-агентов"
        onFocus={e => setKeyboardFocus(e.target.matches(":focus-visible"))}
        onBlur={e => {
          if (!e.currentTarget.contains(e.relatedTarget)) setKeyboardFocus(false);
        }}
        onKeyDown={e => {
          setKeyboardFocus(true);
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
                  <span className={styles.label}>{slide.title}</span>
                  <ResultPreview kind={slide.kind} />
                </span>
              </button>
            );
          })}
        </div>
        <div className={styles.chat} aria-live={playing ? "off" : "polite"}>
          <Composer preview={{
            prompt: <TypedPrompt key={index} text={prompt} animate={animate} />,
            showResult: show,
          }} />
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
