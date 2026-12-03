import Link from "next/link";

import { Icon } from "@/components/ui/Icon";
import { CaseCardLogo, cardLogoHeight } from "@/components/cases/CaseCardLogo";
import { CaseMetricValue } from "@/components/cases/CaseMetricValue";
import { HOME_CASES, type CaseStudy, type CaseTag } from "@/content/cases";
import { keepCaseTextTogether } from "@/lib/typography";

/**
 * Cases — «Опыт клиентов»
 * Figma desktop: 1927:15614 (Clients — p 80, gap 48, header row 1196, case row 1198 / gap 24,
 *                            карточки 486 + 332 + 332, высота 504)
 * Figma mobile:  1927:17417 (Clients — px 16 / py 64, gap 32, header row в колонку,
 *                            карточки 358 в столбик, gap 16)
 */

/*
  Tag кейса — I1927:15622;816:3940: иконка 24 в боксе с полями по 8, подпись
  через 4. Раньше здесь стояли поля 12 и 14, как у тега блока «Сделайте
  ИИ-агентов частью команды» (1388:5966), — а это другой компонент. Лишние 10px
  на чип давали 20px на пару, и в узкой карточке 332 второй чип упирался в край:
  «Аналитика звонков» и «Клиентский сервис» обрезались подложкой карточки.
*/
function Tag({ tag }: { tag: CaseTag }) {
  return (
    <li
      className={`flex max-w-full shrink-0 items-center justify-center gap-4 rounded-full bg-bg-tag py-8 ${
        tag.icon ? "px-8" : "px-12"
      }`}
    >
      {/* Icon frame 354:151 — exported per tag, 24×24. Иконка необязательна. */}
      {tag.icon ? (
        <Icon
          src={`/img/icons/${tag.icon.toLowerCase()}.svg`}
          className="size-[24px] shrink-0 text-icon-primary"
        />
      ) : null}
      <span className="text-caption text-text-primary">{keepCaseTextTogether(tag.label)}</span>
    </li>
  );
}

const CASE_ROW_ITEM =
  "md:grow md:basis-[calc((100%_-_24px)/2)] lg:basis-[calc((100%_-_48px)/3)]";

function CaseCard({
  study,
  widthClass,
  logoSlotHeight,
}: {
  study: CaseStudy;
  widthClass: string;
  logoSlotHeight: number;
}) {
  const logo = study.logo;
  return (
    <li
      data-case-card
      data-case-company={study.company}
      className={`min-w-0 ${widthClass}`}
    >
      <article
        aria-label={`Кейс — ${study.company}`}
        className={[
          "card-interactive relative flex h-full flex-col items-start overflow-hidden rounded-[24px] p-40 md:max-lg:p-24",
          "bg-[image:linear-gradient(67deg,#DAFDE4_0.95%,#E4FAFF_50.8%,#F4FBFF_101.64%)]",
          study.gradientClassName,
          /*
            min-h, а не h: внутренние высоты по-прежнему фиксированы, поэтому
            логотипы и описания стоят на одной линии во всех карточках, но
            перенос чипов на вторую строку не обрезается подложкой.
          */
          "md:min-h-[504px]",
        ].join(" ")}
      >
        {/*
          Ровная вертикальная сетка без `justify-between`: под метрику отведено
          достаточно места для полной подписи, и логотипы стоят на одной линии.
          Если подпись займёт больше места, карточка вырастет без обрезки текста.
        */}

        {/* Полная подпись метрики может занять несколько строк. */}
        <div className="@container flex w-full shrink-0 flex-col items-start gap-12 md:min-h-[230px] xl:min-h-[180px]">
          <CaseMetricValue value={study.metric} variant="card" />
          <p className="text-body-m w-full text-text-secondary">{keepCaseTextTogether(study.metricCaption)}</p>
        </div>

        {/*
          Общий слот по высоте самого высокого логотипа выравнивает описания.
        */}
        <div className="mt-24 flex w-full shrink-0 items-center md:mt-[30px]" style={{ minHeight: logoSlotHeight }}>
          {/* Файла нет — в слоте название компании текстом. */}
          {logo ? (
            <CaseCardLogo logo={logo} alt={study.company} />
          ) : (
            <span className="company-logo-text text-h4 font-medium">{study.company}</span>
          )}
        </div>

        {/*
          Description — I1927:15620;515:1150. Высота min, а не фиксированная:
          на макетных 332 текст
          укладывается в 102, но между 768 и 1280 карточка ужимается, строк
          становится больше, и жёсткая высота отправляла хвост описания прямо
          на чипы.
        */}
        <p className="mt-16 w-full shrink-0 text-body-l text-text-primary md:mt-[30px] md:min-h-[102px] md:text-body-m">
          {keepCaseTextTogether(study.description)}
        </p>

        {/*
          Карточка кликабельна целиком (Card / Info 1312:4755). В макете у кейса
          нет видимой ссылки, поэтому зона клика — невидимая растянутая ссылка.
          Ведёт на страницу кейса; у кейсов без своей страницы её нет.
        */}
        {study.slug ? (
          <Link
            href={`/success-stories/${study.slug}`}
            aria-label={`Открыть кейс — ${study.company}`}
            className="absolute inset-0 z-10 focus-visible:outline-none"
          />
        ) : null}

        {/*
          Tags — I1927:15620;515:1152, прижаты к нижнему полю карточки.

          Ряд шире текстовой колонки на 20px: в макете рамка тегов — 272 при
          колонке 252 и карточке 332, то есть чипы заходят в правое поле, но до
          края не достают. Без этого запаса пара чипов не помещалась в 252 и
          переносилась на вторую строку уже на макетной ширине.

          Перенос при этом разрешён: ниже 1280 карточка ужимается до 259, и там
          второй чип честно уходит на вторую строку, а карточка на неё подрастает
          (min-h вместо h) — вместо того чтобы обрезаться подложкой.
        */}
        <ul className="mt-auto flex shrink-0 flex-wrap items-center gap-8 pt-16 md:-mr-[20px]">
          {study.tags.map((tag) => (
            <Tag key={tag.label} tag={tag} />
          ))}
        </ul>
      </article>
    </li>
  );
}

export function Cases({ studies = HOME_CASES }: { studies?: readonly CaseStudy[] }) {
  if (studies.length === 0) return null;

  const logoSlotHeight = Math.max(32, ...studies.map((study) => cardLogoHeight(study.logo)));
  const hasFeaturedRow = studies.length === 3;

  return (
    <section id="cases" className="bg-bg-page py-64 md:py-80">
      <div className="container-page flex flex-col items-center gap-32 md:gap-48">
        {/* Clients / Header Row — 1927:15615 / 1927:17418 */}
        {/*
          На десктопе заголовок стоит по центру всей ширины секции, поэтому
          ссылка «Все кейсы» вынута из потока и прижата к правому краю: останься
          она обычной колонкой ряда, её ширина сместила бы заголовок влево от
          настоящего центра. Ниже md порядок обычный — заголовок, под ним ссылка.
          Сейчас ссылка скрыта (см. ниже), но обвязка оставлена под возврат.
        */}
        <div className="flex w-full flex-col items-start md:relative">
          <h2 className="text-h3 font-medium text-text-primary md:w-full md:text-center md:text-h2">
            Опыт клиентов
          </h2>
          {/* Ссылка на раздел кейсов (иконка — Icon / arrow up-right 418:4735, 9×9). */}
          <div className="flex pt-8 md:absolute md:top-0 md:right-0 md:pt-0">
            <Link
              href="/special-project/"
              className="flex items-center justify-center gap-8 rounded-full py-12 text-body-m text-text-primary transition-colors hover:bg-neutral-100 md:px-24"
            >
              <span className="whitespace-nowrap">Все кейсы</span>
              <Icon src="/img/icons/arrow-up-right.svg" className="size-[9px] text-icon-primary" />
            </Link>
          </div>
        </div>

        {/*
          Clients / Case Study Row — 1927:15618 / 1927:17422.

          `items-stretch` (по умолчанию), а не `items-start`: высота карточки
          теперь минимальная, а не фиксированная, и без растягивания карточки
          разъезжались бы по высоте, как только одно описание окажется длиннее
          других. С фиксированными 504 это было незаметно.
        */}
        <ul className="flex w-full flex-col gap-16 md:flex-row md:flex-wrap md:gap-24">
          {studies.map((study, index) => (
            <CaseCard
              key={study.slug ?? study.company}
              study={study}
              widthClass={hasFeaturedRow ? (index === 0 ? "md:flex-[486_1_0%]" : "md:flex-[332_1_0%]") : CASE_ROW_ITEM}
              logoSlotHeight={logoSlotHeight}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Cases;
