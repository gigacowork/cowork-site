"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import CarouselControl from "@/components/ui/CarouselControl";
import Image from "@/components/ui/Image";
import { asset } from "@/lib/asset";
import ResultChat from "../(site)/test/ResultChat";
import chat from "../(site)/test/ResultsHero.module.css";
import { scenarios } from "./scenarios";
import styles from "./Hero.module.css";

type MenuProps = { audiences: { slug: string; navLabel: string }[] };

function Header({ audiences }: MenuProps) {
  const [expanded, setExpanded] = useState(false);
  const menu = useRef<HTMLDetailsElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    function dismiss() {
      setExpanded(false);
      if (menu.current) menu.current.open = false;
    }
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) dismiss();
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") dismiss();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  return (
    <header ref={header} className={styles.header}>
      <Link href="/">
        <picture>
          <source media="(max-width: 899px)" srcSet={asset("/img/test2/logo-mobile.svg")} />
          <Image className={styles.logo} src="/img/test2/logo.svg" alt="GigaCowork" width={155} height={33} priority />
        </picture>
      </Link>
      <nav id="test2-menu" aria-label="Основное меню" data-expanded={expanded}>
        <Link href="/ai-platform/">О платформе</Link>
        <details ref={menu}>
          <summary>Для кого</summary>
          <div className={styles.audiences}>
            {audiences.map(item => (
              <Link href={`/use_cases/${item.slug}/`} key={item.slug}>{item.navLabel}</Link>
            ))}
          </div>
        </details>
        <Link href="/ai-academy/">Обучающие видео</Link>
        <a className={styles.login} href="https://demo.cowork.ru/login">Войти</a>
      </nav>
      <Button href="/lead/" className={styles.try}>Попробовать</Button>
      <button className={styles.menu} aria-label={expanded ? "Закрыть меню" : "Открыть меню"}
        aria-controls="test2-menu" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        <span />
      </button>
    </header>
  );
}

function Card({ scenario, active, show }: {
  scenario: typeof scenarios[number];
  active: boolean;
  show: () => void;
}) {
  const { title, icon, prompt, kind, value, caption, rows, selected, logos, footer } = scenario;
  return (
    <>
      <h2 className={styles.title}>
        <span><Image src={`/img/test2/${icon}.svg`} width={20} height={20} alt="" /></span>
        {title}
      </h2>
      {active && <div className={styles.task}><small>Задача</small>{prompt}</div>}
      <div className={styles.metric}><strong>{value}</strong>{caption}</div>
      {kind === "customer-request" ? (
        <div className={styles.request}>
          <p><Image src="/img/test2/mailru.png" width={20} height={20} alt="" />ООО «ТехСнаб»</p>
          12 станков с ЧПУ, поставка до 20 марта, нужен счет и сроки
        </div>
      ) : (
        <div className={styles.rows}>
          {rows?.map(([label, detail], i) => (
            <p className={i === selected ? styles.selected : undefined} key={label}>
              <span>{label}</span>
              <span className={kind === "contract" ? styles.tag : undefined}>{detail}</span>
            </p>
          ))}
        </div>
      )}
      <div className={styles.footer}>
        {logos ? logos.map(logo => (
          <Image key={logo} src={`/img/test2/${logo}`} width={20} height={20} alt="" />
        )) : <span aria-hidden="true">✓</span>}
        {footer}
      </div>
      {active && (
        <div className={styles.actions}>
          <Button onClick={show}>Посмотреть пример</Button>
          <Link href="/lead/">Попробовать бесплатно</Link>
        </div>
      )}
    </>
  );
}

const count = scenarios.length;
const cycle = (i: number) => ((i % count) + count) % count;
// Два запасных места с каждой стороны для перехода через край и выбора по точкам.
const offsets = [-4, -3, -2, -1, 0, 1, 2, 3, 4];

export default function Hero({ audiences }: MenuProps) {
  const [position, setPosition] = useState(2);
  const index = cycle(position);
  const [opened, setOpened] = useState(false);
  const carousel = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  function select(i: number) {
    setPosition(current => current + cycle(i - current + 2) - 2);
  }

  useEffect(() => {
    if (opened) return;
    const region = carousel.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number;
    let visible = false;
    const pause = () => window.clearTimeout(timer);
    const schedule = () => {
      pause();
      if (!visible || reduced.matches || document.hidden) return;
      timer = window.setTimeout(() => {
        if (region.querySelector(":focus-visible, article a:hover, article button:hover")) return;
        setPosition(current => current + 1);
      }, 6500);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(region);
    const controller = new AbortController();
    const options = { signal: controller.signal, passive: true };
    region.addEventListener("touchstart", pause, options);
    for (const event of ["touchend", "touchcancel", "focusout", "mouseout"]) {
      region.addEventListener(event, schedule, options);
    }
    document.addEventListener("visibilitychange", schedule, options);
    reduced.addEventListener("change", schedule, options);
    return () => {
      pause();
      controller.abort();
      observer.disconnect();
    };
  }, [opened, position]);

  useEffect(() => {
    const kind = new URLSearchParams(location.search).get("scenario");
    const i = scenarios.findIndex(item => item.kind === kind);
    if (i >= 0) {
      select(i);
      setOpened(true);
    }
  }, []);

  useEffect(() => {
    if (opened) dialog.current?.showModal();
  }, [opened]);

  function close() {
    setOpened(false);
    const url = new URL(location.href);
    if (url.searchParams.has("scenario")) {
      url.searchParams.delete("scenario");
      history.replaceState(history.state, "", url);
    }
  }

  return (
    <>
      <section className={styles.hero} aria-labelledby="test2-heading">
        <div className={styles.background} aria-hidden="true">
          <Image className={styles.base} src="/img/test2/background.png" width={1792} height={1006} alt="" />
          <picture>
            <source media="(max-width: 767px)" srcSet={asset("/img/test2/mobile.png")} />
            <Image className={styles.arc} src="/img/test2/arc.png" width={2048} height={2000} alt="" loading="eager" />
          </picture>
        </div>
        <Header audiences={audiences} />
        <div className={styles.intro}>
          <h1 id="test2-heading">Делегируйте работу ИИ-агентам</h1>
          <p>Повышайте продуктивность сотрудников<br /> и ускоряйте процессы компании без изменения ИТ-систем</p>
        </div>
        <div ref={carousel} role="region" aria-label="Примеры работы ИИ-агентов" aria-roledescription="Карусель">
          <div className={styles.stage}
            onTouchStart={e => {
              const { clientX, clientY } = e.touches[0];
              touch.current = { x: clientX, y: clientY };
            }}
            onTouchEnd={e => {
              if (!touch.current) return;
              const dx = e.changedTouches[0].clientX - touch.current.x;
              const dy = e.changedTouches[0].clientY - touch.current.y;
              if (Math.abs(dx) > Math.max(40, Math.abs(dy))) select(index - Math.sign(dx));
              touch.current = null;
            }}>
            {offsets.map(offset => {
              const slot = position + offset;
              const scenario = scenarios[cycle(slot)];
              return (
                <article key={slot} className={styles.card} data-offset={offset} inert={Math.abs(offset) > 2}
                  data-kind={scenario.kind} aria-hidden={offset !== 0}
                  onClick={offset ? () => select(slot) : undefined}>
                  <Card scenario={scenario} active={!offset} show={() => setOpened(true)} />
                </article>
              );
            })}
          </div>
          <div className={styles.controls}>
            <div className={styles.dots}>
              {scenarios.map(({ title }, i) => (
                <button key={title} aria-label={title} aria-current={index === i} onClick={() => select(i)} />
              ))}
            </div>
            <CarouselControl direction="previous" onClick={() => select(index - 1)} />
            <CarouselControl direction="next" onClick={() => select(index + 1)} />
          </div>
        </div>
      </section>
      <dialog ref={dialog} className={chat.dialog} aria-labelledby="result-title" onClose={close}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        {opened && <ResultChat slides={scenarios} index={index} select={select} close={() => dialog.current?.close()} />}
      </dialog>
    </>
  );
}
