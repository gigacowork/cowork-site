"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { asset } from "@/lib/asset";
import { CustomerRequestResult, customerRequestPhase } from "./CustomerRequestResult";
import styles from "./ScenarioDemo.module.css";

export type Kind = "contract" | "offers" | "report" | "customer-request" | "candidate-selection";
type Attachment = { name: string; size: string };
type Connection = {
  label: string;
  sources: { name: string; logo: string; readyAt: number }[];
  progress: string[];
};
export type Scenario = {
  kind: Kind;
  label: string;
  initialLabel: string;
  icon: string;
  prompt: string;
  status: string;
  files: Attachment[];
  connection?: Connection;
};
export type Exchange = { kind: Kind; phase: number; complete: boolean };

export const scenarios: Scenario[] = [
  { kind: "contract", initialLabel: "Проверка договора", label: "Проверить договор", icon: "file-check", prompt: "Проверь договор по чек-листу компании и выдели спорные условия", status: "Проверяю условия договора", files: [{ name: "Договор.pdf", size: "128 КБ" }, { name: "Чек-лист компании.pdf", size: "32 КБ" }] },
  { kind: "offers", initialLabel: "Анализ КП", label: "Проанализировать КП", icon: "files-compare", prompt: "Сравни предложения поставщиков по стоимости, комплектации и срокам", status: "Сравниваю условия предложений", files: [{ name: "КП поставщика А.pdf", size: "84 КБ" }, { name: "КП поставщика Б.pdf", size: "96 КБ" }] },
  {
    kind: "report",
    initialLabel: "Подготовка отчета",
    label: "Подготовить отчет",
    icon: "file-chart",
    prompt: "Подготовь отчет для руководителя по данным amoCRM и 1С в формате XLSX",
    status: "Подключаюсь к amoCRM и 1С",
    files: [],
    connection: {
      label: "Источники данных отчета",
      sources: [
        { name: "amoCRM", logo: "amocrm.webp", readyAt: 2 },
        { name: "1С", logo: "1c.webp", readyAt: 2 },
      ],
      progress: ["Подключаю навык «Анализ данных»", "Собираю данные из amoCRM и 1С", "Готовлю отчет в XLSX"],
    },
  },
];

function Svg({ name, size = 20 }: { name: string; size?: number }) {
  const path = name.startsWith("/") ? name : `/img/scenario-demo/${name}.svg`;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={asset(path)} width={size} height={size} alt="" />;
}
export function Choices({ remaining, onChoose, initial = false }: { remaining: Scenario[]; onChoose: (kind: Kind, fromKeyboard: boolean) => void; initial?: boolean }) {
  return <div className={styles.choices} aria-label="Выберите сценарий">
    {remaining.map((scenario) => <button type="button" key={scenario.kind} onClick={(event) => onChoose(scenario.kind, event.detail === 0)} className={styles.chip}>
      <Svg name={scenario.icon} /><span>{initial ? scenario.initialLabel : scenario.label}</span>
    </button>)}
  </div>;
}
type ComposerProps = {
  preview?: { prompt: ReactNode; showResult: () => void };
};

export function Composer({ preview }: ComposerProps) {
  // The carousel uses the compact ChatInput from Figma 2513:13995.
  const icon = (name: string, size = 20) => (
    preview && name !== "square-slash"
      ? <Svg name={`/img/test-chat/composer/${name}.svg`} size={name === "chevrons-down-up" ? 20 : 16} />
      : <Svg name={name} size={preview ? 16 : size} />
  );

  return <div className={preview ? `${styles.composer} ${styles.preview}` : styles.composer}>
    <div className={styles.input}>
      {preview ? preview.prompt : <textarea disabled rows={2} placeholder="Чем я могу помочь?" aria-label="Сообщение чату — выберите подсказку выше" />}
      <div className={styles.tools}>
        <span aria-hidden="true">
          {icon("plus")}{icon("square-slash")}
          <span className={styles.agent}>{icon("dog", 14)} Агент {icon("chevron-down", 12)}</span>
        </span>
        <span>
          {icon("microphone")}
          {preview ? (
            <button type="button" className={styles.send} onClick={preview.showResult}
              aria-haspopup="dialog" aria-label="Показать результат" title="Показать результат">
              {icon("arrow-up")}
            </button>
          ) : <span className={styles.send}>{icon("arrow-up", 24)}</span>}
        </span>
      </div>
    </div>
    <div className={styles.composerFooter}>
      {!preview && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={asset("/img/scenario-demo/logo-figma.svg")} width={125} height={27} alt="GigaCowork" />
      )}
      <span>
        {preview && <Icon src="/img/test-chat/blocks.svg" className="size-[16px]" />}
        50&nbsp;+ интеграций {icon("chevrons-down-up")}
      </span>
    </div>
  </div>;
}

const FILE_UPLOAD_MS = 850;
const FILE_STAGGER_MS = 100;

function requestTiming(scenario: Scenario, reducedMotion: boolean) {
  const typing = reducedMotion ? 0 : Math.min(1100, Math.max(480, scenario.prompt.length * 14));
  return { typing, total: typing + (reducedMotion || !scenario.files.length ? 0 : FILE_UPLOAD_MS + (scenario.files.length - 1) * FILE_STAGGER_MS) };
}

export function Request({ scenario }: { scenario: Scenario }) {
  const [reveal, setReveal] = useState({ characters: 0, visibleFiles: 0, readyFiles: 0 });
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setReveal({ characters: scenario.prompt.length, visibleFiles: scenario.files.length, readyFiles: scenario.files.length });
      return;
    }
    const { typing, total } = requestTiming(scenario, false);
    const started = performance.now();
    let frame: number;
    const tick = () => {
      const elapsed = performance.now() - started;
      const characters = Math.min(scenario.prompt.length, Math.floor(elapsed / typing * scenario.prompt.length));
      const fileCount = (delay: number) => Math.max(0, Math.min(scenario.files.length, Math.floor((elapsed - typing - delay) / FILE_STAGGER_MS) + 1));
      const visibleFiles = fileCount(0);
      const readyFiles = fileCount(FILE_UPLOAD_MS);
      setReveal((current) => current.characters === characters && current.visibleFiles === visibleFiles && current.readyFiles === readyFiles ? current : { characters, visibleFiles, readyFiles });
      if (elapsed < total) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [scenario]);
  const typing = reveal.characters < scenario.prompt.length;
  return <div className={styles.request}>
    <p className={styles.requestText} aria-label={scenario.prompt}>
      <span className={styles.promptMeasure} aria-hidden="true">{scenario.prompt}</span>
      <span aria-hidden="true">{scenario.prompt.slice(0, reveal.characters)}{typing && <span className={styles.typingCaret} />}</span>
    </p>
    {reveal.visibleFiles > 0 && <div className={styles.attachments}>
      {scenario.files.slice(0, reveal.visibleFiles).map((file, index) => <div key={file.name} className={`${styles.file} ${styles.uploadFile}`} data-loading={index >= reveal.readyFiles} aria-busy={index >= reveal.readyFiles}>
        <span className={styles.fileIcon}><Icon src="/img/scenario-demo/file.svg" className="size-[20px]" />{index >= reveal.readyFiles && <span className={styles.uploadSpinner} aria-hidden="true" />}</span>
        <span><b>{file.name}</b><small>{index >= reveal.readyFiles ? "Загружаю…" : file.size}</small></span>
      </div>)}
    </div>}
  </div>;
}

function Comparison({ highlighted }: { highlighted: boolean }) {
  return <div className={`${styles.tableWrap} ${styles.compactTable}`} tabIndex={0} role="region" aria-label="Сравнение предложений поставщиков">
    <table>
      <caption>Сравнение двух поставщиков</caption>
      <thead><tr><th scope="col">Параметр</th><th scope="col">Поставщик А</th><th scope="col">Поставщик Б</th></tr></thead>
      <tbody>
        <tr>
          <th scope="row">Цена с доставкой</th>
          <td>1 225 000 ₽<span>Из них 45 000 ₽ за доставку</span></td>
          <td className={highlighted ? styles.positive : ""}>1 150 000 ₽</td>
        </tr>
        <tr><th scope="row">Срок</th><td>14 дней</td><td>10 дней</td></tr>
        <tr><th scope="row">Гарантия</th><td>12 месяцев</td><td className={highlighted ? styles.positive : ""}>24 месяца</td></tr>
      </tbody>
    </table>
  </div>;
}
function Contract({ phase }: { phase: number }) {
  const paymentTerm = "Срок оплаты определяется поставщиком дополнительно.";
  const priceTerm = "Поставщик вправе изменить цену товара в одностороннем порядке";

  return <div className={styles.document}>
    <p className={styles.documentLabel}>Договор поставки · выдержка</p>
    <div className={styles.clause}>
      <p>
        <b>3.1. Порядок оплаты</b><br />
        Оплата производится после подписания акта приемки.{" "}
        {phase >= 2 ? <mark>{paymentTerm}</mark> : paymentTerm}
      </p>
    </div>
    <div className={styles.clause}>
      <p>
        <b>4.2. Изменение стоимости</b><br />
        {phase >= 3 ? <mark>{priceTerm}</mark> : priceTerm}, уведомив покупателя.
      </p>
    </div>
  </div>;
}
function Connectors({ connection, phase }: { connection: Connection; phase: number }) {
  return <div className={styles.connectors} role="group" aria-label={connection.label}>
    {connection.sources.map(({ name, logo, readyAt }) => {
      const connected = phase >= readyAt;
      return <div className={styles.connector} key={name}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(`/img/connectors/logos/${logo}`)} alt="" width={32} height={32} />
        <span><b>{name}</b><small>{connected ? "Подключено" : "Подключаюсь"}</small></span>
        {connected ? <Icon src="/img/icons/check.svg" className="size-[18px]" /> : <span className={styles.connecting} aria-hidden="true" />}
      </div>;
    })}
  </div>;
}

function ReportResult() {
  const fileContent = <>
    <span className={styles.fileIcon}><Icon src="/img/scenario-demo/file.svg" className="size-[24px]" /></span>
    <span><b>Отчет для руководителя.xlsx</b><small>XLSX · Отчёт готов</small></span>
  </>;

  return <div className={`${styles.result} ${styles.reportResult}`}>
    <p className={styles.reportExplanation}>Собрал сделки из amoCRM и расходы из 1С. Расходы на 7,2% выше плана — в основном из-за дополнительных поставок.</p>
    <div className={styles.file}>{fileContent}</div>
  </div>;
}

const candidateSkills = ["SQL", "Python", "Power BI"] as const;
const recommendedCandidate = "А";
const candidates = [
  { id: "А", skills: ["SQL", "Python", "Power BI"] },
  { id: "Б", skills: ["SQL", "Power BI"] },
  { id: "В", skills: ["SQL"] },
];

function CandidateSelectionResult({ phase, complete }: { phase: number; complete: boolean }) {
  return <>
    {phase >= 2 && <p className={styles.reasoning}>Для аналитика данных нужны SQL, Python и Power BI.</p>}
    {phase >= 3 && (
      <div className={`${styles.tableWrap} ${styles.compactTable}`}>
        <table>
          <caption>Опыт по резюме</caption>
          <thead>
            <tr><th scope="col">Кандидат</th>{candidateSkills.map((skill) => <th key={skill} scope="col">{skill}</th>)}</tr>
          </thead>
          <tbody>
            {candidates.map(({ id, skills }) => (
              <tr key={id} className={complete && id === recommendedCandidate ? styles.positive : undefined}>
                <th scope="row">Кандидат {id}</th>
                {candidateSkills.map((skill) => <td key={skill}>{skills.includes(skill) ? "Указан" : "Не указан"}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
    {complete && <div className={styles.result}>
      <h3>На интервью — кандидат {recommendedCandidate}</h3>
      <p>В резюме есть отчёты на SQL, автоматизация на Python и дашборд продаж в Power BI. На интервью стоит спросить, как кандидат сверял цифры дашборда с источником.</p>
    </div>}
  </>;
}

export function Answer({ exchange, scenario }: {
  exchange: Exchange;
  scenario: Scenario;
}) {
  const { phase, kind, complete } = exchange;
  const { connection } = scenario;
  const status = connection?.progress[phase - 2] ?? scenario.status;
  if (phase === 0) return null;
  return <div className={styles.answer}>
    <p className={styles.status} role="status"><Icon src={complete ? "/img/icons/check.svg" : "/img/icons/bot.svg"} className="size-[20px]" />{complete ? "Готово" : status}{!complete && <span className={styles.dots} aria-hidden="true"><i /><i /><i /></span>}</p>
    {kind === "offers" && <>
      <p className={styles.reasoning}>Сравню полную стоимость с учётом доставки, сроки поставки и условия гарантии.</p>
      {phase >= 2 && <Comparison highlighted={phase >= 3} />}
      {complete && <div className={styles.result}><h3>У поставщика Б ниже стоимость с учетом доставки</h3><p>Экономия — 75 000 ₽ относительно поставщика А. Комплектация полная, доставка включена, гарантия — 24 месяца.</p><p className={styles.done}><Icon src="/img/icons/check.svg" className="size-[18px]" />Вопросы поставщикам подготовлены</p></div>}
    </>}
    {kind === "contract" && <>
      <Contract phase={phase} />
      {complete && <div className={`${styles.result} ${styles.contractSummary}`}>
        <h3>Два условия требуют внимания юриста</h3>
        <ul>
          <li><b>Оплата.</b> Крайний срок не указан. Зафиксировать срок после приёмки.</li>
          <li><b>Цена.</b> Поставщик может изменить её единолично. Предусмотреть согласие покупателя.</li>
        </ul>
      </div>}
    </>}
    {connection && <Connectors connection={connection} phase={phase} />}
    {kind === "customer-request" && <CustomerRequestResult phase={phase} />}
    {kind === "report" && complete && <ReportResult />}
    {kind === "candidate-selection" && <CandidateSelectionResult phase={phase} complete={complete} />}
  </div>;
}

export function scheduleScenario(
  entry: Exchange,
  scenario: Scenario,
  reducedMotion: boolean,
  update: (values: Partial<Exchange>) => void,
  after: (delay: number, callback: () => void) => void,
  finish: (phase?: number) => void,
) {
  const { kind } = entry;
  const requestDuration = requestTiming(scenario, reducedMotion).total;
  if (kind === "customer-request") {
    const { reviewDeal, confirmDeal, createDeal, reviewEmail, confirmEmail, sendEmail } = customerRequestPhase;
    const timeline = [
      [250, 1],
      [1450, 2],
      [2700, 3],
      [3700, reviewDeal],
      [4900, confirmDeal],
      [5550, createDeal],
      [6450, reviewEmail],
      [7900, confirmEmail],
    ];
    for (const [delay, phase] of timeline) {
      after(requestDuration + delay, () => update({ phase }));
    }
    after(requestDuration + 8700, () => finish(sendEmail));
  } else if (kind === "report") {
    after(requestDuration + 250, () => update({ phase: 1 }));
    after(requestDuration + 1750, () => update({ phase: 2 }));
    after(requestDuration + 3250, () => update({ phase: 3 }));
    after(requestDuration + 5250, () => update({ phase: 4 }));
    after(requestDuration + 7250, finish);
  } else {
    after(requestDuration + 250, () => update({ phase: 1 }));
    after(requestDuration + 2250, () => update({ phase: 2 }));
    after(requestDuration + 4750, () => update({ phase: 3 }));
    after(requestDuration + 7250, finish);
  }
}
