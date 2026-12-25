import { type ReactNode, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "@/components/ui/Image";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { formatResultText, orderRuns, resultInputs, results, type Result, type ResultKind } from "./results";
import { MobileChat, MobileIcon } from "./MobileChat";
import styles from "./ResultChat.module.css";

const spaces: Record<ResultKind, string> = {
  offers: "Закупки",
  report: "Финансы",
  "candidate-selection": "Подбор персонала",
  "customer-request": "Продажи",
  contract: "Юридический отдел",
};

function Glyph({ name }: { name: string }) {
  return <Icon src={`/img/test-chat/${name}.svg`} className="size-[16px]" />;
}

function RunHistory({ seen, markSeen }: { seen: number[]; markSeen: (index: number) => void }) {
  const [expanded, setExpanded] = useState<number | null>(null);
  return (
    <details open className={styles.history}>
      <summary>История запусков<Glyph name="collapse" /></summary>
      <div className={styles.runs}>
        {orderRuns.map(({ label, status }, index) => {
          const open = expanded === index;
          const success = status === "success";
          return (
            <div key={label}>
              <button type="button" aria-expanded={open} data-selected={(expanded ?? 0) === index}
                onClick={() => {
                  setExpanded(open ? null : index);
                  if (!seen.includes(index)) markSeen(index);
                }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" strokeLinecap="round"
                  strokeLinejoin="round" aria-hidden="true">
                  {success
                    ? <path d="M1.25 8L5.5 12.25L14.75 3" stroke="#191919" strokeWidth="1.1" />
                    : <g stroke="#e14140"><circle cx="8" cy="8" r="6.5" /><path d="M3.5 3.5l9 9" /></g>}
                </svg>
                {label}
                <span className="sr-only">{success ? "Выполнено" : "Отменено"}</span>
                {!seen.includes(index) && <span className={styles.newRun}>Новое</span>}
              </button>
              {open && <p>{success ? "Почта проверена. Черновик ответа готов." : "Запуск отменён. Почту не проверяли."}</p>}
            </div>
          );
        })}
      </div>
    </details>
  );
}

function DetailGroup({ title, mobile, children }: { title: ReactNode; mobile: boolean; children: ReactNode }) {
  if (!mobile) return <section><h3>{title}</h3>{children}</section>;
  return (
    <details open>
      <summary>{title}<Glyph name="collapse" /></summary>
      {children}
    </details>
  );
}

function watchMobile(update: () => void) {
  const query = window.matchMedia("(max-width: 850px)");
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
}

function Share({ mobile }: { mobile: boolean }) {
  const [state, setState] = useState("Поделиться");
  async function share() {
    const url = "https://cowork.ru/";
    try {
      await navigator.clipboard.writeText(url);
      setState("Ссылка скопирована");
    } catch {
      window.prompt("Скопируйте ссылку на главную страницу GigaCowork", url);
    }
  }
  if (mobile) return <button aria-label={state} onClick={share} onBlur={() => setState("Поделиться")} aria-live="polite">
    <MobileIcon name={state === "Поделиться" ? "share" : "check"} />
  </button>;
  return <button className={styles.share} onClick={share} onBlur={() => setState("Поделиться")} aria-live="polite">{state}</button>;
}

type Slide = { kind: ResultKind; prompt: string; title: string; result?: Result };
type Props = {
  slides: Slide[];
  index: number;
  select: (index: number) => void;
  close: () => void;
};

export default function ResultChat({ slides, index, select, close }: Props) {
  const { kind, title, prompt } = slides[index];
  const result = slides[index].result ?? results[kind];
  const { answer, columns, rows, highlight, note, filename, steps, skills, recurring } = result;
  const mobile = useSyncExternalStore(watchMobile, () => window.matchMedia("(max-width: 850px)").matches, () => false);
  const { sources, files } = resultInputs(kind);

  const [menuOpen, setMenuOpen] = useState(false);
  const [seenRuns, setSeenRuns] = useState([0]);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const thread = useRef<HTMLDivElement>(null);
  const space = spaces[kind];

  function showChat() {
    setMenuOpen(false);
    requestAnimationFrame(() => {
      if (menuOpen) menuToggle.current?.focus();
      thread.current?.scrollIntoView({ block: "start" });
    });
  }

  function switchSpace(next: number) {
    if (next === index) return showChat();
    select(next);
    setMenuOpen(false);
    if (menuOpen) menuToggle.current?.focus();
  }

  const menu = (
    <nav className={styles.menu} id="result-spaces" aria-label="Пространства">
      <Image src="/img/test-chat/logo.svg" alt="GigaCowork" width={113} height={24} />
      <p>Личное пространство</p>
      <Link href="/ai-platform/workspace/">Все пространства</Link>
      <details>
        <summary>Избранные<Glyph name="composer/chevron-down" /></summary>
        <small>Нет избранных пространств</small>
      </details>
      <details open>
        <summary>Недавние<Glyph name="composer/chevron-down" /></summary>
        {slides.map((slide, i) =>
          <div key={slide.kind}>
            <button type="button" className={styles.space} aria-expanded={i === index} onClick={() => switchSpace(i)}>
              {spaces[slide.kind]}
            </button>
            {i === index && <div className={styles.tools}>
              <button onClick={close}><Glyph name="add-chat" />Новая задача</button>
              <details>
                <summary><Glyph name="history" />История</summary>
                <button aria-current="page" onClick={() => showChat()}>{title}</button>
              </details>
              <Link href="/ai-platform/schedule/"><Glyph name="repeat" />Регулярные задачи</Link>
              <button type="button" onClick={() => showChat()}><Glyph name="scenarios" />Сценарии</button>
              <Link href="/ai-platform/workspace/"><Glyph name="document" />Документы</Link>
              <Link href="/ai-platform/agents/"><Glyph name="agent" />Агенты</Link>
              <Link href="/ai-platform/skill/"><Glyph name="skills" />Навыки</Link>
              <Link href="/ai-platform/quick-commands/"><Glyph name="commands" />Команды</Link>
            </div>}
          </div>)}
      </details>
    </nav>
  );

  const details = (
    <aside className={styles.details}>
      {recurring && <RunHistory seen={seenRuns} markSeen={i => setSeenRuns(seen => [...seen, i])} />}
      <details open>
        <summary>Прогресс <span className={styles.percent}>100%</span><Glyph name="collapse" /></summary>
        <ul>{steps.map(step => <li key={step}><i><Glyph name="check" /></i>{formatResultText(step)}</li>)}</ul>
      </details>
      <DetailGroup mobile={mobile} title="Навыки">
        <div className={styles.skills}>{skills.map(skill => <span key={skill}>{formatResultText(skill)}</span>)}</div>
      </DetailGroup>
      <DetailGroup mobile={mobile} title="Документы">
        <ul>
          <li><Glyph name="file" />{formatResultText(filename)}</li>
          {recurring && <li><Glyph name="document" />Прайс типографии.xlsx</li>}
          {files.map(({ name }) => <li key={name}><Glyph name="document" />{formatResultText(name)}</li>)}
        </ul>
      </DetailGroup>
      {sources && <DetailGroup mobile={mobile} title={<span className="flex items-center gap-1.5"><Glyph name="blocks" />Интеграции</span>}>
        <div className={styles.sources}>{sources.map(({ name, logo }) =>
          <span key={name}><Image src={`/img/connectors/logos/${logo}`} alt="" width={36} height={36} />{name}</span>)}</div>
      </DetailGroup>}
    </aside>
  );

  const table = (
    <table aria-label={title} data-kind={kind}>
      <thead><tr>{columns.map(label => {
        const compact = result.compactLabels?.[label];
        return <th scope="col" key={label} aria-label={compact ? label : undefined}>
          {compact ? <>
            <span className={styles.fullLabel}>{formatResultText(label)}</span>
            <span className={styles.compactLabel}>{formatResultText(compact)}</span>
          </> : formatResultText(label)}
        </th>;
      })}</tr></thead>
      <tbody>{rows.map(([label, ...values], i) =>
        <tr key={label} data-highlight={i === highlight}>
          <th scope="row">{formatResultText(label)}</th>
          {values.map((text, j) => <td key={j}>{formatResultText(text)}</td>)}
        </tr>)}</tbody>
    </table>
  );

  const cta = (
    <section className={styles.cta}>
      <h3>Готовы делегировать работу ИИ-агентам?</h3>
      <Button href="/lead/" size="lg" className={styles.tryButton}>Попробовать</Button>
    </section>
  );

  if (mobile) return (
    <MobileChat
      key={kind}
      title={title}
      prompt={prompt}
      result={result}
      menu={menu}
      menuOpen={menuOpen}
      toggleMenu={() => setMenuOpen(!menuOpen)}
      share={<Share mobile />}
      details={details}
      table={table}
      cta={cta}
      slides={slides}
      select={switchSpace}
      close={close}
    />
  );

  return <article className={styles.app} data-menu-open={menuOpen}>
    <div className={styles.rail} aria-hidden="true">
      {["panel", "home", "chart", "search", "bell"].map(name =>
        <div key={name}><Glyph name={name} /></div>)}
    </div>
    <div className={styles.bar}>
      <div className={styles.heading}>
        <button ref={menuToggle} className={styles.toggle} aria-expanded={menuOpen}
          aria-controls="result-spaces" onClick={() => setMenuOpen(!menuOpen)}>
          {space}<Glyph name="composer/chevron-down" />
        </button>
        <h2 id="result-title"><span>{space}　›　</span>{title}</h2>
      </div>
      <Share key={kind} mobile={false} />
      <button autoFocus onClick={close} aria-label="Закрыть результат" className={styles.close}>×</button>
    </div>
    {menu}
    <div className={styles.body} key={kind}>
      <div className={styles.thread} ref={thread}>
        <p className={styles.question}>
          <span className="sr-only">Запрос. </span>{formatResultText(prompt)}
        </p>
        <p className={styles.status}>
          {recurring ? `Регулярная задача · Следующая проверка в\u00a0${orderRuns[0].hour + 1}:00` : "Выполнено"} · Демонстрационный пример
        </p>
        <p><span className="sr-only">Ответ агента. </span>{formatResultText(answer)}</p>
        {table}
        <p>{recurring && <strong>Черновик письма · Ждёт подтверждения<br /></strong>}{formatResultText(note)}</p>
        <button type="button" className={styles.back} onClick={close}>К другим примерам</button>
        {cta}
      </div>
      {details}
    </div>
  </article>;
}
