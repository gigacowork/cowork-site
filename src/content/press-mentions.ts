type PressMention = {
  source: string;
  date: string;
  title: string;
  text?: string;
  href: string;
};

export const PRESS_MENTIONS: PressMention[] = [
  {
    source: "ТАСС",
    date: "2026-12-21",
    title: "В Астраханской области создали цифровой двойник нефтетерминала",
    href: "https://tass.ru/obschestvo/28427139",
  },
  {
    source: "РБК",
    date: "2026-12-21",
    title: "Какой ИИ-инструмент выбрать и что ему поручить",
    href: "https://trends.rbc.ru/trends/industry/cmrm/6b251be764009f3fe3056359",
  },
  {
    source: "РИА Новости",
    date: "2026-12-18",
    title: "ИИ-агенты помогают рыбной отрасли прогнозировать цены на продукцию",
    href: "https://ria.ru/20261218/tseny-2138273183.html",
  },
  {
    source: "РБК",
    date: "2026-12-18",
    title: "Чем ИИ-агенты отличаются от чат-ботов и зачем они нужны бизнесу",
    href: "https://www.rbc.ru/industries/news/6b1954e850c6e0d747a63188",
  },
  {
    source: "Коммерсантъ",
    date: "2026-12-14",
    title: "«Сбер» интегрировал сервис для сделок между ИИ-агентами в корпоративную платформу",
    href: "https://www.kommersant.ru/doc/9183937?ysclid=mxyeumlt2701610558",
  },
  {
    source: "TAdviser",
    date: "2026-12-11",
    title: "34 ИИ-агента для торговли: как ГК «СМИТ» сэкономила 136 часов работы сотрудников с помощью платформы GigaCowork",
    href: "https://www.tadviser.ru/index.php/Статья:34_ИИ-агента_для_торговли:_как_ГК_СМИТ_сэкономила_136_часов_работы_сотрудников_с_помощью_платформы_GigaCowork",
  },
  {
    source: "RB.RU",
    date: "2026-12-11",
    title: "Цифровые помощники в реальном бизнесе: опыт красноярских юристов",
    href: "https://rb.ru/reviews/vnedrenie-ii-agentov-biznes/",
  },
  {
    source: "Эксперт",
    date: "2026-12-08",
    title: "Агент «СМИТ»",
    text: "Как ИИ изменил работу торговой компании из Бурятии",
    href: "https://expert.ru/tekhnologii/agent-smit/?erid=F7NfYUJCUneVfSVZTUW9",
  },
  {
    source: "РБК",
    date: "2026-11-30",
    title: "Как девять ИИ-агентов GigaCowork автоматизируют работу нефтетерминала",
    href: "https://www.rbc.ru/industries/news/6b05a2de021fdf1753b842c7",
  },
  {
    source: "РБК",
    date: "2026-12-02",
    title: "Как ИИ-агент GigaCowork помогает прогнозировать цены на рыбу",
    href: "https://www.rbc.ru/industries/news/6b0ea0dd07b5faba0abf823b",
  },
  {
    source: "Ведомости",
    date: "2026-11-19",
    title: "Цифровые помощники логиста",
    href: "https://www.vedomosti.ru/technologies/special/2026/11/19/tsifrovie-pomoschniki-logista-erid-2VfnxwmYmKj",
  },
  {
    source: "Коммерсантъ",
    date: "2026-12-01",
    title: "«Опросы говорят, что все люди с утра до вечера работают с агентами»",
    href: "https://www.kommersant.ru/doc/9146367",
  },
  {
    source: "Коммерсантъ",
    date: "2026-11-30",
    title: "Мосбиржа и GigaCowork проработают подключение ИИ-агентов к аналитике",
    href: "https://www.kommersant.ru/doc/9145951",
  },
  {
    source: "Коммерсантъ",
    date: "2026-11-19",
    title: "Нефтяные алгоритмы",
    href: "https://www.kommersant.ru/doc/9113408?erid=F7NfYUJCUneVfSP3PxJJ",
  },
  {
    source: "Коммерсантъ",
    date: "2026-11-19",
    title: "«Сбер» и «ЛогЛаб» автоматизировали работу логистов с помощью ИИ-агентов GigaCowork",
    href: "https://www.kommersant.ru/doc/9112958?erid=F7NfYUJCUneVfSP1veHR",
  },
  {
    source: "Коммерсантъ",
    date: "2026-11-19",
    title: "Три минуты вместо трёх часов: ALEKA GROUP ускорила подбор квартир с ИИ-агентами GigaCowork",
    href: "https://www.kommersant.ru/doc/9113607?erid=F7NfYUJCUneVfSP4qvgz",
  },
  {
    source: "Коммерсантъ",
    date: "2026-11-19",
    title: "На 60% процентов быстрее: ГК НВМ внедрила ИИ-агента GigaCowork для работы в продажах",
    href: "https://www.kommersant.ru/doc/9112952?erid=F7NfYUJCUneVfSP1veHP",
  },
  {
    source: "Коммерсантъ",
    date: "2026-11-19",
    title: "«ПЛАТО Девелопмент» ускорил работу с документами с помощью ИИ-агентов GigaCowork",
    href: "https://www.kommersant.ru/doc/9112964?erid=F7NfYUJCUneVfSP1veMt",
  },
  {
    source: "Российская газета",
    date: "2026-11-19",
    title: "Подготовка новостей ускорилась вдвое: как «Эволента» собрала контент-завод на платформе GigaCowork",
    href: "https://rg.ru/2026/11/19/podgotovka-novostej-uskorilas-vdvoe-kak-evolenta-sobrala-kontent-zavod-na-platforme-gigacowork.html",
  },
  {
    source: "Российская газета",
    date: "2026-11-19",
    title: "На 60% быстрее менеджеры ГК НВМ обслуживают клиентов благодаря ИИ-агенту GigaCowork",
    href: "https://rg.ru/2026/11/19/na-60-bystree-menedzhery-gk-nvm-obsluzhivaiut-klientov-blagodaria-ii-agentu-gigacowork.html",
  },
  {
    source: "Российская газета",
    date: "2026-11-19",
    title: "Задачи под контролем: как ИИ-агенты GigaCowork проверяют тысячи поручений юридической компании",
    href: "https://rg.ru/2026/11/19/zadachi-pod-kontrolem-kak-ii-agenty-gigacowork-proveriaiut-tysiachi-poruchenij-iuridicheskoj-kompanii.html",
  },
  {
    source: "Комсомольская правда",
    date: "2026-11-19",
    title: "Аврал отменяется: как ИИ-агент GigaCowork помог девелоперу ускорить работу с документами на 70%",
    href: "https://www.kp.ru/daily/277834/5330467/",
  },
  {
    source: "Комсомольская правда",
    date: "2026-11-20",
    title: "Как научить ИИ-агента писать сценарий программы для радио и экономить до 5 часов в неделю",
    href: "https://www.kp.ru/daily/277835.5/5331310/",
  },
  {
    source: "CNews",
    date: "2026-11-25",
    title: "В два раза быстрее: как контент-завод на платформе GigaCowork ускорил отдел маркетинга",
    href: "https://www.cnews.ru/articles/2026-11-25_v_dva_raza_bystree_kak_kontent-zavod",
  },
  {
    source: "CNews",
    date: "2026-11-20",
    title: "«Плато Девелопмент» на 30% сократила цикл согласования проектной документации с помощью ИИ-агентов",
    href: "https://www.cnews.ru/news/line/2026-11-20_plato_development_na_30",
  },
  {
    source: "CNews",
    date: "2026-11-27",
    title: "ГК «Элемент» будет использовать платформу GigaCowork для управления процессами в строительстве",
    href: "https://www.cnews.ru/news/line/2026-11-27_gk_element_budet_ispolzovat",
  },
  {
    source: "CNews",
    date: "2026-11-27",
    title: "ГК Softline и «Салют для Бизнеса» ускорят бизнес-процессы российских компаний с помощью платформы GigaCowork",
    href: "https://www.cnews.ru/news/line/2026-11-27_gk_softline_i_salyut_dlya_biznesa",
  },
  {
    source: "CNews",
    date: "2026-11-27",
    title: "Московская биржа и GigaCowork заключили соглашение о сотрудничестве в развитии ИИ-аналитики для бизнеса",
    href: "https://www.cnews.ru/news/line/2026-11-27_moskovskaya_birzha_i_gigacowork",
  },
  {
    source: "CNews",
    date: "2026-11-27",
    title: "Axenix и «Салют для бизнеса» договорились о партнерстве в области внедрения корпоративных ИИ-агентов",
    href: "https://www.cnews.ru/news/line/2026-11-27_axenix_i_salyut_dlya_biznesa",
  },
  {
    source: "ICT Online",
    date: "2026-11-27",
    title: "ГК Softline и «Салют для Бизнеса» ускорят бизнес-процессы российских компаний с помощью платформы GigaCowork",
    href: "https://ict-online.ru/news/GK-Softline-i-Salyut-dlya-Biznesa-uskoryat-biznes-protsessy-rossiiskikh-kompanii-s-pomoshch-yu-platformy-GigaCowork-336235",
  },
];
