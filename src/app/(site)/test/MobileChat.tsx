import { useEffect, useRef, useState, type ReactNode } from "react";
import Icon from "@/components/ui/Icon";
import Image from "@/components/ui/Image";
import { formatResultText, type Result } from "./results";
import chat from "./ResultChat.module.css";
import styles from "./MobileChat.module.css";

const icons = {
  menu: <path d="M2.5 4h11M2.5 8h11M2.5 12h11" />,
  share: <path d="M8 9V1.5m-2.6 2.6L8 1.5l2.6 2.6M2.7 8v5.2c0 .8.5 1.3 1.3 1.3h8c.8 0 1.3-.5 1.3-1.3V8" />,
  more: <path strokeWidth="2.6" d="M8 3.2v.01M8 8v.01M8 12.8v.01" />,
  copy: <path d="M3 10H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v1M6 5h8a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />,
  help: <><circle cx="8" cy="8" r="6.7" /><path d="M6 6a2 2 0 1 1 3 1.7c-.7.4-1 .7-1 1.5M8 11.6v.1" /></>,
  close: <path d="M4 4l8 8M4 12l8-8" />,
};

export function MobileIcon({ name }: { name: string }) {
  if (Object.hasOwn(icons, name)) return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      {icons[name as keyof typeof icons]}
    </svg>
  );
  return <Icon src={name === "like" ? "/img/icons/thumbs-up.svg" : `/img/test-chat/${name}.svg`} className="size-[16px]" />;
}

function Sheet({ title, children, dismiss }: { title: string; children: ReactNode; dismiss: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { ref.current?.showModal(); }, []);
  return (
    <dialog ref={ref} className={styles.sheet} aria-label={title}
      onClose={event => { event.stopPropagation(); dismiss(); }}>
      <div className={styles.sheetHeader}>
        <h3>{title}</h3>
        <button autoFocus aria-label="Закрыть" onClick={() => ref.current?.close()}><MobileIcon name="close" /></button>
      </div>
      {children}
    </dialog>
  );
}

function Feedback({ result }: { result: Result }) {
  const [vote, setVote] = useState("");
  const [copied, setCopied] = useState(false);
  async function copy() {
    const { answer, columns, rows, note } = result;
    const text = [answer, ...[columns, ...rows].map(row => row.join("\t")), note].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      window.prompt("Скопируйте ответ", text);
    }
  }
  return <div className={styles.feedback}>
    <button aria-label={copied ? "Скопировано" : "Скопировать ответ"} onClick={copy} onBlur={() => setCopied(false)}>
      <MobileIcon name={copied ? "check" : "copy"} />
    </button>
    {["Полезно", "Не полезно"].map(label =>
      <button key={label} aria-label={label} aria-pressed={vote === label} onClick={() => setVote(vote === label ? "" : label)}>
        <MobileIcon name="like" />
      </button>)}
  </div>;
}

type Props = {
  title: string;
  prompt: string;
  result: Result;
  menu: ReactNode;
  menuOpen: boolean;
  toggleMenu: () => void;
  share: ReactNode;
  details: ReactNode;
  table: ReactNode;
  cta: ReactNode;
  slides: { title: string; prompt: string }[];
  select: (index: number) => void;
  close: () => void;
};

export function MobileChat({ title, prompt, result, menu, menuOpen, toggleMenu, share, details, table, cta, slides, select, close }: Props) {
  const [panel, setPanel] = useState<"session" | "file" | "examples" | "help" | "notifications" | null>(null);
  const [search, setSearch] = useState("");
  const [unread, setUnread] = useState(true);
  const { filename, answer, note, recurring } = result;
  const split = filename.lastIndexOf(".");
  const examples = slides.map((slide, index) => ({ ...slide, index })).filter(slide =>
    (slide.title + " " + slide.prompt).toLowerCase().includes(search.trim().toLowerCase()));
  const dismiss = () => { setPanel(null); setSearch(""); };
  const showExamples = () => setPanel("examples");
  const showFile = () => setPanel("file");

  return (
    <article className={styles.mobile} data-menu-open={menuOpen}>
      <div className={styles.top}>
        <button aria-label="Пространства" aria-controls="result-spaces" aria-expanded={menuOpen} onClick={toggleMenu}>
          <MobileIcon name={menuOpen ? "close" : "menu"} />
        </button>
        <button aria-label="Закрыть результат" onClick={close}>
          <Image src="/img/test-chat/logo.svg" width={94} height={20} alt="GigaCowork" />
        </button>
        <button aria-label="Поиск примеров" onClick={showExamples}><MobileIcon name="search" /></button>
        <button aria-label="Уведомления" data-unread={unread} onClick={() => { setUnread(false); setPanel("notifications"); }}>
          <MobileIcon name="bell" />
        </button>
      </div>
      <div className={styles.bar}>
        <h2 id="result-title">
          <button onClick={showExamples}><span>{title}</span><MobileIcon name="composer/chevron-down" /></button>
        </h2>
        {share}
        <button aria-label="Детали сессии" aria-haspopup="dialog" onClick={() => setPanel("session")}>
          <MobileIcon name="more" />
        </button>
      </div>
      {menu}
      <div className={styles.scroll}>
        <div className={chat.thread}>
          <p className={chat.question}>{formatResultText(prompt)}</p>
          <p className={chat.status}>{recurring ? "Регулярная задача" : "Выполнено"} · Демонстрационный пример</p>
          <p>{formatResultText(answer)}</p>
          {table}
          <p>{recurring && <strong>Черновик письма · Ждёт подтверждения<br /></strong>}{formatResultText(note)}</p>
          <div className={styles.file}>
            <div><span>{filename.slice(0, split)}</span><small>{filename.slice(split + 1)}</small></div>
            <button onClick={showFile}>Открыть</button>
            <button aria-label="Действия с файлом" onClick={showFile}><MobileIcon name="more" /></button>
          </div>
          <Feedback result={result} />
          {cta}
          <button className={chat.back} onClick={close}>К другим примерам</button>
        </div>
      </div>
      <div className={styles.bottom}>
        <div className={styles.dock}>
          <button aria-label="Меню пространств" onClick={toggleMenu}>Е</button>
          <div>
            <button aria-label="На главную" onClick={close}><MobileIcon name="home" /></button>
            <button aria-label="Результат задачи" onClick={showFile}><MobileIcon name="chart" /></button>
            <button aria-label="Все примеры" onClick={showExamples}><MobileIcon name="grid" /></button>
          </div>
          <button aria-label="Помощь" onClick={() => setPanel("help")}><MobileIcon name="help" /></button>
        </div>
      </div>
      {panel === "session" && <Sheet title="Детали сессии" dismiss={dismiss}>{details}</Sheet>}
      {panel === "file" && <Sheet title={formatResultText(filename)} dismiss={dismiss}>
        <div className={chat.thread}>{table}<p>{formatResultText(note)}</p><Feedback result={result} /></div>
      </Sheet>}
      {panel === "examples" && <Sheet title="Примеры задач" dismiss={dismiss}>
        <input type="search" placeholder="Поиск по примерам" aria-label="Поиск по примерам" value={search} onChange={e => setSearch(e.target.value)} />
        {examples.map(item => <button className={styles.example} key={item.index} onClick={() => { dismiss(); select(item.index); }}>
          {formatResultText(item.title)}<small>{formatResultText(item.prompt)}</small>
        </button>)}
        {!examples.length && <p>Нет подходящих примеров</p>}
      </Sheet>}
      {panel === "notifications" && <Sheet title="Уведомления" dismiss={dismiss}>
        <p>Задача «{title}» выполнена.</p>
      </Sheet>}
      {panel === "help" && <Sheet title="Как работает демо" dismiss={dismiss}>
        <p>Нажмите на заголовок задачи, чтобы выбрать другой пример. В демонстрации агент не отправляет письма и не изменяет данные.</p>
        <p>Кнопка с тремя точками рядом с заголовком открывает детали сессии.</p>
        <button className={styles.example} onClick={close}>К другим примерам</button>
      </Sheet>}
    </article>
  );
}
