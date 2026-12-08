export type Agent = {
  id: string; short: string; name: string; summary: string;
  icon: string; image: string; profile?: string;
  skills: { name: string; description: string; file: string; bundle?: string }[];
};

export const agents: Agent[] = [
  {
    id: "finance", short: "Финансы", name: "Финансовый директор", icon: "Finance", image: "FinanceDirectorDarkChocolate", profile: "finance.md",
    summary: "Проанализирует P&L, посчитает юнит-экономику, оценит маржинальность, рентабельность, ликвидность и долговую нагрузку",
    skills: [
      { name: "Анализ P&L", description: "Разбор отчёта о прибылях и убытках: маржинальность, EBITDA, тренды по периодам, аномалии и рекомендации.", file: "finance-pnl.md" },
      { name: "Расчёт юнит-экономики", description: "Расчёт CAC, LTV, LTV/CAC, payback period и маржинальности единицы.", file: "finance-unit-economics.md" },
      { name: "Анализ финансового состояния", description: "Коэффициенты ликвидности, долговая нагрузка и комплексная оценка.", file: "finance-health.md" },
    ],
  },
  {
    id: "hr", short: "HR", name: "HR-директор", icon: "Hr", image: "HrDirectorMilkChocolate", profile: "hr.md",
    summary: "Оценит резюме кандидатов и проанализирует эффективность HR-процессов компании",
    skills: [
      { name: "Оценка резюме", description: "Соответствие кандидата позиции, сильные стороны и рекомендации.", file: "hr-resume-review.md" },
      { name: "Анализ HR-процессов", description: "Анализ метрик рекрутинга, адаптации и удержания.", file: "hr-process-analysis.md" },
    ],
  },
  {
    id: "marketing", short: "Маркетинг", name: "Маркетинговый директор", icon: "Marketing", image: "MarketingDirectorDarkChocolate", profile: "marketing.md",
    summary: "Проведёт конкурентный анализ рынка и составит маркетинговый бюджет на год",
    skills: [
      { name: "Конкурентный анализ", description: "Профили конкурентов, сравнительная таблица, SWOT и приоритетные действия.", file: "marketing-competitive-analysis.md" },
      { name: "Маркетинговый бюджет на год", description: "Бюджет по каналам и кварталам, KPI, резерв и три сценария.", file: "marketing-annual-budget.md" },
    ],
  },
  {
    id: "sales", short: "Продажи", name: "Коммерческий директор", icon: "Sales", image: "CommercialDirectorMilkChocolate", profile: "sales.md",
    summary: "Проанализирует воронку продаж, подготовит коммерческие предложения и соберёт отчёт по сделкам",
    skills: [
      { name: "Анализ воронки продаж", description: "Конверсии между этапами, узкое место, пробелы и аномалии.", file: "sales-funnel-analysis.md" },
      { name: "Подготовка коммерческих предложений", description: "Структура КП, параметры клиента и продукта, цены, условия и срок действия.", file: "sales-commercial-proposal.md" },
      { name: "Отчёт по сделкам", description: "Классификация сделок, сумма пайплайна и краткий вывод.", file: "sales-deals-report.md" },
    ],
  },
  {
    id: "legal", short: "Юрист", name: "Главный юрист", icon: "Legal", image: "GeneralCounselDarkChocolate", profile: "legal.md",
    summary: "Сверит версии договоров и проведёт экспресс-оценку NDA",
    skills: [
      { name: "Сверка версий договоров", description: "Редакционные и существенные изменения двух версий, юридические риски и карточка анализа.", file: "legal-contract-version-diff.md" },
      { name: "Экспресс-оценка NDA", description: "Быстрая сортировка NDA по уровню риска и конкретные правки.", file: "legal-nda-express-review.md" },
    ],
  },
  {
    id: "procurement", short: "Закупки", name: "Руководитель отдела закупок", icon: "Procurement", image: "HeadOfProcurementMilkChocolate", profile: "procurement.md",
    summary: "Найдёт поставщиков, проверит комплектность ТКП и подготовит пояснительную записку",
    skills: [
      { name: "Поиск поставщиков", description: "Поиск и формирование списка поставщиков оборудования для закупочной процедуры.", file: "procurement-supplier-search/SKILL.md", bundle: "procurement-supplier-search.zip" },
      { name: "Отправка приглашений", description: "Подготовка приглашений поставщикам из подтверждённого списка.", file: "procurement-supplier-invitations/SKILL.md", bundle: "procurement-supplier-invitations.zip" },
      { name: "Проверка комплектности ТКП", description: "Проверка обязательных атрибутов предложений и подготовка дозапросов.", file: "procurement-tkp-completeness-check/SKILL.md", bundle: "procurement-tkp-completeness-check.zip" },
      { name: "Формирование пояснительной записки", description: "Проект записки по итогам анализа предложений для выбора поставщика.", file: "procurement-explanatory-note/SKILL.md", bundle: "procurement-explanatory-note.zip" },
    ],
  },
];
