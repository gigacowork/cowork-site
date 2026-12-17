import { useState } from "react";
import Link from "next/link";
import Image from "@/components/ui/Image";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { homeScenarios } from "@/components/interactive/scenario-demo/home-scenarios";
import { resultFile, results, type ResultKind } from "./results";
import styles from "./ResultChat.module.css";

const menu = [
  ["repeat", "Регулярные задачи", "schedule"],
  ["agent", "Агенты", "agents"],
  ["blocks", "Интеграции", "connectors"],
  ["skills", "Навыки", "skill"],
  ["commands", "Команды", "quick-commands"],
];

function Glyph({ name }: { name: string }) {
  return <Icon src={`/img/test-chat/${name}.svg`} className="size-[16px]" />;
}

function Share({ kind }: { kind: ResultKind }) {
  const [state, setState] = useState("Поделиться");
  async function share() {
    const url = new URL(location.pathname, location.origin);
    url.searchParams.set("scenario", kind);
    try {
      await navigator.clipboard.writeText(url.href);
      setState("Ссылка скопирована");
    } catch {
      window.prompt("Скопируйте ссылку на пример", url.href);
    }
  }
  return <button className={styles.share} onClick={share} onBlur={() => setState("Поделиться")} aria-live="polite">{state}</button>;
}

type Slide = { kind: ResultKind; prompt: string; title: string };
type Props = {
  slides: Slide[];
  index: number;
  select: (index: number) => void;
  close: () => void;
};

export default function ResultChat({ slides, index, select, close }: Props) {
  const { kind, title, prompt } = slides[index];
  const { answer, columns, rows, highlight, note, filename, steps, skills } = results[kind];
  const { connection, files } = homeScenarios.find(item => item.kind === kind)!;

  return <article className={styles.app}>
    <div className={styles.rail} aria-hidden="true">
      {["panel", "search", "layers", "chart", "grid", "settings"].map(name =>
        <div key={name}><Glyph name={name} /></div>)}
    </div>
    <nav className={styles.menu} aria-label="Примеры задач и возможности платформы">
      <Image src="/img/test-chat/logo.svg" alt="GigaCowork" width={113} height={24} />
      <p>Личное пространство</p>
      <button onClick={close}><Glyph name="add-chat" />Новая задача</button>
      {menu.map(([name, label, path]) =>
        <Link key={path} href={`/ai-platform/${path}/`}><Glyph name={name} />{label}</Link>)}
      <p><Glyph name="history" />История задач</p>
      {slides.map((slide, i) =>
        <button key={slide.kind} aria-pressed={i === index} onClick={() => select(i)}>{slide.title}</button>)}
    </nav>
    <div className={styles.workspace}>
      <div className={styles.bar}>
        <h2 id="result-title"><span>Личное　›　</span>{title}</h2>
        <Share key={kind} kind={kind} />
        <button autoFocus onClick={close} aria-label="Закрыть результат" className={styles.close}>×</button>
      </div>
      <div className={styles.body} key={kind}>
        <div className={styles.thread}>
          <p className={styles.question}><span className="sr-only">Запрос. </span>{prompt}</p>
          <p className={styles.status}>Выполнено · Демонстрационный пример</p>
          <p><span className="sr-only">Ответ агента. </span>{answer}</p>
          <table aria-label={title} data-kind={kind}>
            <thead><tr>{columns.map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
            <tbody>{rows.map(([label, ...values], i) =>
              <tr key={label} data-highlight={i === highlight}>
                <th scope="row">{label}</th>
                {values.map((text, j) => <td key={j}>{text}</td>)}
              </tr>)}</tbody>
          </table>
          <p>{kind === "customer-request" && <strong>Черновик письма<br /></strong>}{note}</p>
          <a className={styles.file} href={resultFile(kind)} download={filename}>
            <span>{filename.slice(0, filename.lastIndexOf("."))}<small>{filename.split(".").pop()?.toUpperCase()}</small></span>
            <span>Скачать</span>
          </a>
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
          <section>
            <h3>Документы</h3>
            <ul>
              <li><Glyph name="file" />{filename}</li>
              {files.map(({ name }) => <li key={name}><Glyph name="document" />{name}</li>)}
            </ul>
          </section>
          {connection && <section>
            <h3>Интеграции</h3>
            <div className={styles.sources}>{connection.sources.map(({ name, logo }) =>
              <span key={name}><Image src={`/img/connectors/logos/${logo}`} alt="" width={36} height={36} />{name}</span>)}</div>
          </section>}
        </aside>
      </div>
    </div>
  </article>;
}
