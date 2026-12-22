import Image from "@/components/ui/Image";
import { Icon } from "@/components/ui/Icon";
import { resultInputs, results, type ResultKind } from "./results";
import styles from "./ResultsHero.module.css";

function Sources({ kind }: { kind: ResultKind }) {
  const sources = kind === "candidate-selection"
    ? [{ name: "Huntflow", logo: "huntflow.webp" }]
    : resultInputs(kind).sources;
  if (!sources?.length) return null;

  return (
    <span className={styles.sources}>
      {sources.map(({ name, logo }) => (
        <Image key={name} src={`/img/connectors/logos/${logo}`} alt="" width={24} height={24} />
      ))}
      {sources.map(source => source.name).join(" и ")}
    </span>
  );
}

export default function ResultPreview({ kind }: { kind: ResultKind }) {
  const { rows } = results[kind];
  switch (kind) {
    case "offers":
      return (
        <span className={styles.comparison}>
          <strong>С поставщиком Б дешевле на 75 000 ₽</strong>
          <span className={styles.table}>
            {[[ "Поставщик", "Доставка", "Гарантия", "Итого" ], ...[1, 2].map(i =>
              [i === 1 ? "А" : "Б", rows[1][i], rows[3][i], rows[4][i]]
            )].map(row => (
              <span key={row[0]}>{row.map(cell => <span key={cell}>{cell}</span>)}</span>
            ))}
          </span>
        </span>
      );
    case "report":
      return (
        <span className={styles.report}>
          <strong>Расходы выше плана на 7,2%</strong>
          <span className={styles.bars}>
            {["План", "Факт"].map((label,i) => (
              <span key={label}><span>{label}</span><b>{rows[2][i+1]}</b></span>
            ))}
          </span>
          <Sources kind={kind} />
        </span>
      );
    case "candidate-selection":
      return (
        <span className={styles.candidates}>
          <strong>Пригласить первого кандидата</strong>
          {rows.map(([letter, skills, match], i) => (
            <span key={letter} className={styles.candidate}>
              <Icon src="/img/icons/user.svg" className={styles.profile} />
              <span>{skills}</span>
              <span className={styles.score}><i style={{ width: (3 - i) * 100 / 3 + "%" }} /></span>{match}
            </span>
          ))}
          <Sources kind={kind} />
        </span>
      );
    case "customer-request": {
      const { sources } = resultInputs(kind);
      const steps = [
        { source: sources?.find(item => item.name === "Mail Почта"), label: "Получено письмо с заказом" },
        { source: sources?.find(item => item.name === "amoCRM"), label: "Заказ создан в CRM, подготовлен расчёт" },
      ];
      return (
        <span className={styles.deal}>
          <strong>Заказ на печать <b>{rows[3][2]}</b></strong>
          {steps.map(({ source, label }) => (
            <span className={styles.orderRow} key={label}>
              {source && <Image src={`/img/connectors/logos/${source.logo}`} alt={source.name} width={24} height={24} />}
              {label}
              <span className={styles.orderStatus} aria-hidden="true">
                <Icon src="/img/test-chat/check.svg" className="size-[1em]" />
              </span>
            </span>
          ))}
          <span className={styles.schedule}>
            <Icon src="/img/test-chat/repeat.svg" className="size-[1.2em]" />
            Каждые 15 минут
          </span>
        </span>
      );
    }
    case "contract":
      return (
        <span className={styles.document}>
          <strong>Нашел два риска</strong>
          <span><b>{rows[0][0]}</b><mark>Срок оплаты заранее неизвестен.</mark></span>
          <span><b>{rows[1][0]}</b><mark>Поставщик может повысить цену без согласия покупателя.</mark></span>
        </span>
      );
  }
}
