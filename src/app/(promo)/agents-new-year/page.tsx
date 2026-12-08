import type { Metadata } from "next";
import Link from "next/link";
import { asset } from "@/lib/asset";
import { absoluteUrl } from "@/lib/site";
import { agents } from "./agents";
import CopyButton from "./CopyButton";
import RoleNavigation from "./RoleNavigation";
import ShareProfileButton from "./ShareProfileButton";
import styles from "./page.module.css";

const figmaAsset = asset("/agents-new-year/figma");
const game = asset("/game_agents/index.html");

export const metadata: Metadata = {
  title: "Шоколадные агенты — GigaCowork",
  description: "Шесть готовых ИИ-агентов для цифровой команды и инструкции для работы в GigaCowork.",
  alternates: { canonical: absoluteUrl("/agents-new-year/") },
};

function AgentSection({ agent, index }: { agent: (typeof agents)[number]; index: number }) {
  const profileFile = agent.profile ? asset(`/agents-new-year/profiles/${agent.profile}`) : null;
  return (
    <section id={agent.id} className={styles.agentSection} aria-labelledby={`${agent.id}-title`}>
      <div className={styles.intro}>
        <picture className={styles.agentImage}>
          <source media="(max-width: 767px)" srcSet={`${figmaAsset}/mobile/imgChocolateAgents${agent.image}.webp`} />
          <img src={`${figmaAsset}/desktop/imgChocolateAgents${agent.image}.webp`} width="496" height="496" alt={`Шоколадный агент «${agent.name}»`} loading={index === 0 ? "eager" : "lazy"} />
        </picture>
        <div className={styles.agentContent}>
          <span className={styles.kicker}>
            <picture>
              <source media="(max-width: 767px)" srcSet={`${figmaAsset}/mobile/imgIcon${agent.icon}1.svg`} />
              <img src={`${figmaAsset}/desktop/imgIcon${agent.icon}1.svg`} width="16" height="16" alt="" />
            </picture>
            {agent.short}
          </span>
          <h2 id={`${agent.id}-title`}>{agent.name}</h2>
          <p className={styles.summary}>{agent.summary}</p>
          {profileFile && (
            <div className={styles.profile}>
              <div className={styles.profileHead}>
                <span className={styles.fileIcon}>.md</span>
                <div><strong>Профиль агента GigaCowork</strong><span>Готовая инструкция цифрового помощника</span></div>
              </div>
              <div className={styles.profileDesktopActions}>
                <CopyButton file={profileFile} />
                <a href={profileFile} download={`${agent.name}.md`}>Скачать .md</a>
              </div>
              <div className={styles.mobileActions}>
                <CopyButton file={profileFile} />
                <ShareProfileButton file={profileFile} name={agent.name} />
              </div>
            </div>
          )}
        </div>
      </div>
      <div className={styles.skills}>
        <h3>Навыки агента</h3>
        <div className={`${styles.skillGrid} ${agent.skills.length === 2 ? styles.twoSkillGrid : ""}`}>
          {agent.skills.map((skill, skillIndex) => {
            const file = asset(`/agents-new-year/skills/${skill.file}`);
            const downloadFile = skill.bundle ? asset(`/agents-new-year/skills/${skill.bundle}`) : file;
            return (
              <article className={styles.skillCard} key={skill.file}>
                <div className={styles.skillMeta}>
                  <span>{String(skillIndex + 1).padStart(2, "0")}</span>
                  <span className={styles.mdBadge}>.md</span>
                </div>
                <h4>{skill.name}</h4>
                <p>{skill.description}</p>
                <div className={styles.skillActions}>
                  <CopyButton file={file} />
                  <a href={downloadFile} download={`${skill.name}.${skill.bundle ? "zip" : "md"}`}>Скачать</a>
                </div>
                <div className={styles.mobileActions}>
                  <CopyButton file={file} />
                  <ShareProfileButton file={file} name={skill.name} kind="Навык" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function NewYearAgentsPage() {
  return (
    <div className={styles.page} id="top">
      <div className={styles.heroBackdrop} aria-hidden="true" />
      <header className={styles.header}>
        <Link href="/" aria-label="GigaCowork — на главную">
          <picture><source media="(max-width: 767px)" srcSet={`${figmaAsset}/mobile/imgLogo.svg`} /><img src={`${figmaAsset}/desktop/imgLogo.svg`} width="130" height="28" alt="GigaCowork" /></picture>
        </Link>
      </header>
      <RoleNavigation />
      <main>
        <section className={styles.hero} aria-labelledby="page-title">
          <h1 id="page-title">Задачи у агентов — праздник у вас</h1>
          <p className={styles.desktopHeroText}>Шесть готовых ИИ-агентов для вашей цифровой команды. Посмотрите, какие задачи им уже можно делегировать, и забирайте для своей работы в GigaCowork.</p>
          <p className={styles.mobileHeroText}>Шесть готовых ИИ-агентов для вашей цифровой команды. Посмотрите, какие задачи им уже можно делегировать, и забирайте для своей работы в GigaCowork.</p>
          <div className={styles.heroActions}>
            <a href="#finance" className={styles.primaryButton}><span className={styles.desktopActionLabel}>Выбрать агента</span><span className={styles.mobileActionLabel}>Выбрать агента</span></a>
            <a href={game} className={styles.secondaryButton}>Сыграть в «Делегируй до полуночи»</a>
          </div>
        </section>
        <RoleNavigation mobile />
        <div className={styles.agentList}>
          {agents.map((agent, index) => <AgentSection agent={agent} index={index} key={agent.id} />)}
        </div>
        <section className={styles.final} aria-labelledby="final-title">
          <div className={styles.finalCard}>
            <h2 id="final-title">Забирайте готовых агентов для работы в GigaCowork</h2>
            <p>Делегируйте в Новом году ещё больше задач цифровым помощникам.</p>
            <div className={styles.finalActions}>
              <Link href="/" className={styles.primaryButton}>Подробнее о GigaCowork</Link>
              <a href={game} className={styles.secondaryButton}>Сыграть в «Делегируй до полуночи»</a>
            </div>
          </div>
          <a href="#top" className={styles.backToTop}>Наверх ↑</a>
        </section>
      </main>
      <footer className={styles.footer}>
        <Link href="/" aria-label="GigaCowork — на главную">
          <picture><source media="(max-width: 767px)" srcSet={`${figmaAsset}/mobile/imgLogoGigaCowork.svg`} /><img src={`${figmaAsset}/desktop/imgLogoGigaCowork.svg`} width="112" height="24" alt="GigaCowork" /></picture>
        </Link>
        <div className={styles.footerText}><a href="https://cowork.ru">cowork.ru</a><span>Новый год 2027</span></div>
      </footer>
    </div>
  );
}

