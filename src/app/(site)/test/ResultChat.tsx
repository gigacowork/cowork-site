import { useRef, useState } from "react";
import Link from "next/link";
import Image from "@/components/ui/Image";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { resultInputs, results, type Result, type ResultKind } from "./results";
import styles from "./ResultChat.module.css";

const spaces: Record<ResultKind, { name: string; slug: string }> = {
  offers: { name: "Закупки", slug: "procurement" },
  report: { name: "Финансы", slug: "finance" },
  "candidate-selection": { name: "Подбор персонала", slug: "hr-team" },
  "customer-request": { name: "Продажи", slug: "salesforce" },
  contract: { name: "Юридический отдел", slug: "legal-team" },
};

function Glyph({ name }: { name: string }) {
  return <Icon src={`/img/test-chat/${name}.svg`} className="size-[16px]" />;
}

function Share() {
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
  const { answer, columns, rows, highlight, note, filename, steps, skills, recurring } = slides[index].result ?? results[kind];
  const { sources, files } = resultInputs(kind);

  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const recent = useRef<HTMLDetailsElement>(null);
  const thread = useRef<HTMLDivElement>(null);
  const documents = useRef<HTMLElement>(null);
  const space = spaces[kind];

  function showChat(target: HTMLElement | null = thread.current) {
    setMenuOpen(false);
    requestAnimationFrame(() => {
      if (menuOpen) menuToggle.current?.focus();
      target?.scrollIntoView({ block: "start" });
    });
  }

  function switchSpace(next: number) {
    if (next === index) return showChat();
    select(next);
    setMenuOpen(false);
    if (menuOpen) menuToggle.current?.focus();
    const url = new URL(location.href);
    url.searchParams.set("scenario", slides[next].kind);
    history.replaceState(history.state, "", url);
  }

  return <article className={styles.app} data-menu-open={menuOpen}>
    <div className={styles.rail} aria-hidden="true">
      {["panel", "home", "chart", "search", "bell"].map(name =>
        <div key={name}><Glyph name={name} /></div>)}
    </div>
    <div className={styles.bar}>
      <div className={styles.heading}>
        <button ref={menuToggle} className={styles.toggle} aria-expanded={menuOpen}
          aria-controls="result-spaces" onClick={() => setMenuOpen(!menuOpen)}>
          {space.name}<Glyph name="composer/chevron-down" />
        </button>
        <h2 id="result-title"><span>{space.name}　›　</span>{title}</h2>
      </div>
      <Share key={kind} />
      <button autoFocus onClick={close} aria-label="Закрыть результат" className={styles.close}>×</button>
    </div>
    <nav className={styles.menu} id="result-spaces" aria-label="Пространства">
      <Image src="/img/test-chat/logo.svg" alt="GigaCowork" width={113} height={24} />
      <p>Личное пространство</p>
      <button onClick={() => { if (recent.current) recent.current.open = true; }}>Все пространства</button>
      <details>
        <summary>Избранные<Glyph name="composer/chevron-down" /></summary>
        <small>Нет избранных пространств</small>
      </details>
      <details ref={recent} open>
        <summary>Недавние<Glyph name="composer/chevron-down" /></summary>
        {slides.map((slide, i) =>
          <div key={slide.kind}>
            <button className={styles.space} aria-expanded={i === index} onClick={() => switchSpace(i)}>
              {spaces[slide.kind].name}
            </button>
            {i === index && <div className={styles.tools}>
              <button onClick={close}><Glyph name="add-chat" />Новая задача</button>
              <details>
                <summary><Glyph name="history" />История</summary>
                <button aria-current="page" onClick={() => showChat()}>{title}</button>
              </details>
              <Link href="/ai-platform/schedule/"><Glyph name="repeat" />Регулярные задачи</Link>
              <Link href={`/use_cases/${space.slug}/`}><Glyph name="scenarios" />Сценарии</Link>
              <button onClick={() => showChat(documents.current)}><Glyph name="document" />Документы</button>
              <Link href="/ai-platform/agents/"><Glyph name="agent" />Агенты</Link>
              <Link href="/ai-platform/skill/"><Glyph name="skills" />Навыки</Link>
              <Link href="/ai-platform/quick-commands/"><Glyph name="commands" />Команды</Link>
            </div>}
          </div>)}
      </details>
    </nav>
    <div className={styles.body} key={kind}>
      <div className={styles.thread} ref={thread}>
        <p className={styles.question}>
          <span className="sr-only">Запрос. </span>{prompt}
        </p>
        <p className={styles.status}>
          {recurring ? "Регулярная задача · Следующая проверка в 10:15" : "Выполнено"} · Демонстрационный пример
        </p>
        <p><span className="sr-only">Ответ агента. </span>{answer}</p>
        <table aria-label={title} data-kind={kind}>
          <thead><tr>{columns.map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
          <tbody>{rows.map(([label, ...values], i) =>
            <tr key={label} data-highlight={i === highlight}>
              <th scope="row">{label}</th>
              {values.map((text, j) => <td key={j}>{text}</td>)}
            </tr>)}</tbody>
        </table>
        <p>{recurring && <strong>Черновик письма · Ждёт подтверждения<br /></strong>}{note}</p>
        <div className={styles.actions}>
          <button onClick={close}>К другим примерам</button>
          <Button href="/lead" size="lg" className={styles.tryButton}>Попробовать</Button>
        </div>
      </div>
      <aside className={styles.details}>
        <details open>
          <summary>Прогресс <span>100%</span><Glyph name="collapse" /></summary>
          <ul>{steps.map(step => <li key={step}><i><Glyph name="check" /></i>{step}</li>)}</ul>
        </details>
        <section>
          <h3>Навыки</h3>
          <div className={styles.skills}>{skills.map(skill => <span key={skill}>{skill}</span>)}</div>
        </section>
        <section ref={documents}>
          <h3>Документы</h3>
          <ul>
            <li><Glyph name="file" />{filename}</li>
            {recurring && <li><Glyph name="document" />Прайс типографии.xlsx</li>}
            {files.map(({ name }) => <li key={name}><Glyph name="document" />{name}</li>)}
          </ul>
        </section>
        {sources && <section>
          <h3 className="flex items-center gap-1.5"><Glyph name="blocks" />Интеграции</h3>
          <div className={styles.sources}>{sources.map(({ name, logo }) =>
            <span key={name}><Image src={`/img/connectors/logos/${logo}`} alt="" width={36} height={36} />{name}</span>)}</div>
        </section>}
      </aside>
    </div>
  </article>;
}
