import Image from "@/components/ui/Image";
import { UPDATED_CASE_LOGOS } from "@/content/case-logos";
import type { CaseLogo } from "@/content/cases";
import type { CSSProperties } from "react";

/**
 * Clients — логотипы клиентов после блока «Не тратьте часы…».
 * Исходный ряд Figma 1927:15582 дополнен логотипами из кейсов.
 * Две независимые дорожки показывают весь набор на любой ширине экрана.
 */

type ClientLogo = {
  /** имя слоя Figma: "Logo / <name>" */
  name: string;
  src: string;
  /** собственный размер SVG */
  width: number;
  height: number;
  sizeClassName: string;
  preserveColors?: boolean;
};

/** Исходный ряд из макета остаётся первым. */
const FEATURED_LOGOS: ClientLogo[] = [
  {
    name: "PhosAgro",
    src: "/img/clients/phosagro.svg",
    width: 150,
    height: 36,
    sizeClassName: "h-[36px] w-[150px]",
  },
  {
    name: "Frank Auto",
    src: "/img/clients/frank-auto.svg",
    width: 135,
    height: 35,
    sizeClassName: "h-[35px] w-[135px]",
  },
  {
    name: "Sber Auto",
    src: "/img/clients/sber-auto.svg",
    width: 158,
    height: 26,
    sizeClassName: "h-[26px] w-[158px]",
  },
  {
    name: "Directum",
    src: "/img/clients/directum.svg",
    width: 135,
    height: 35,
    sizeClassName: "h-[35px] w-[135px]",
  },
  {
    name: "BI Group",
    src: "/img/clients/bi-group.svg",
    width: 148,
    height: 29,
    sizeClassName: "h-[29px] w-[148px]",
  },
  {
    name: "АПРИ",
    src: "/img/clients/apri.svg",
    width: 112,
    height: 36,
    sizeClassName: "h-[36px] w-[112px]",
  },
];

function updatedCaseLogo(name: string, logo: CaseLogo): ClientLogo {
  const scale = Math.min(190 / logo.width, (logo.maxHeight === 60 ? 86 : 66) / logo.height);

  return {
    name,
    src: logo.src,
    width: Math.round(logo.width * scale),
    height: Math.round(logo.height * scale),
    sizeClassName: "h-auto max-w-full object-contain",
    preserveColors: logo.preserveColors,
  };
}

const CASE_LOGOS: ClientLogo[] = [
  updatedCaseLogo("АСП", UPDATED_CASE_LOGOS.asp),
  updatedCaseLogo("Победа", UPDATED_CASE_LOGOS.pobeda),
  updatedCaseLogo("Телефоника", UPDATED_CASE_LOGOS.telefonika),
  updatedCaseLogo("Универсал", UPDATED_CASE_LOGOS.universal),
  updatedCaseLogo("Element", UPDATED_CASE_LOGOS.element),
  updatedCaseLogo("АКС", UPDATED_CASE_LOGOS.aks),
  updatedCaseLogo("Алека", UPDATED_CASE_LOGOS.aleka),
  updatedCaseLogo("Альянс", UPDATED_CASE_LOGOS.alliance),
  updatedCaseLogo("ВМЕСТЕ", UPDATED_CASE_LOGOS.vmeste),
  updatedCaseLogo("ЛогЛаб", UPDATED_CASE_LOGOS.loglab),
  updatedCaseLogo("НВМ", UPDATED_CASE_LOGOS.nvm),
  updatedCaseLogo("Национальная юридическая коллегия", UPDATED_CASE_LOGOS.nyuk),
  updatedCaseLogo("ПЛАТО", UPDATED_CASE_LOGOS.plato),
  updatedCaseLogo("РАЗУМ", UPDATED_CASE_LOGOS.razum),
  updatedCaseLogo("СМИТ", UPDATED_CASE_LOGOS.smit),
  updatedCaseLogo("Терминал Ильинка", UPDATED_CASE_LOGOS.terminalIlinka),
  updatedCaseLogo("Тренд-Групп", UPDATED_CASE_LOGOS.trendGroup),
  updatedCaseLogo("УралМетХим", UPDATED_CASE_LOGOS.uralmetkhim),
  updatedCaseLogo("Эволента", UPDATED_CASE_LOGOS.evolenta),
  updatedCaseLogo("Элси", UPDATED_CASE_LOGOS.elsi),
  updatedCaseLogo("Аметист", UPDATED_CASE_LOGOS.ametist),
  updatedCaseLogo("PERMEGI", UPDATED_CASE_LOGOS.permegi),
  updatedCaseLogo("versta.io", UPDATED_CASE_LOGOS.versta),
  updatedCaseLogo("FishStat", UPDATED_CASE_LOGOS.fishstat),
  updatedCaseLogo("Увелка", UPDATED_CASE_LOGOS.uvelka),
  updatedCaseLogo("ЭЛСАП", UPDATED_CASE_LOGOS.elsup),
];

const LOGOS = [...FEATURED_LOGOS, ...CASE_LOGOS];
const MARQUEE_LOGO_SCALE = 0.68;
const MOBILE_MARQUEE_LOGO_SCALE = 0.72 * MARQUEE_LOGO_SCALE;
const logoRows = (logos: ClientLogo[]) =>
  Array.from({ length: 2 }, (_, row) => logos.filter((_, index) => index % 2 === row));

/**
 * Логотипы партнёров (страница «Партнёрам»). Макет — All Partners / Logo
 * All Partners / Logo (5679:29884): сначала логотипы из макета, затем добавленные партнёры.
 * Размеры заданы по каждому слоту.
 */
export const PARTNER_LOGOS: ClientLogo[] = [
  {
    name: "N3.Tech",
    src: "/img/partners/logos/n3tech.svg",
    width: 73,
    height: 15,
    sizeClassName: "h-[15px] w-auto",
  },
  {
    name: "true.code",
    src: "/img/partners/logos/true-code.svg",
    width: 107,
    height: 26,
    sizeClassName: "h-[26px] w-auto",
  },
  {
    name: "ZeBrains",
    src: "/img/partners/logos/zebrains.svg",
    width: 148,
    height: 15,
    sizeClassName: "h-[15px] w-auto",
  },
  {
    name: "Napoleon IT",
    src: "/img/partners/logos/napoleon-it.svg",
    width: 161,
    height: 13,
    sizeClassName: "h-[13px] w-auto",
  },
  {
    name: "Платформикс",
    src: "/img/partners/logos/platformix.svg",
    width: 109,
    height: 24,
    sizeClassName: "h-[24px] w-auto",
  },
  {
    name: "Nicotech",
    src: "/img/partners/logos/nicotech.svg",
    width: 114,
    height: 22,
    sizeClassName: "h-[22.164px] w-[113.799px] -scale-y-100 translate-y-[4px]",
  },
  {
    name: "Profit",
    src: "/img/partners/logos/profit.svg",
    width: 67,
    height: 15,
    sizeClassName: "h-[15px] w-auto",
  },
  {
    name: "Ametist",
    src: "/img/partners/logos/ametist.svg",
    width: 130,
    height: 30,
    sizeClassName: "h-[30px] w-auto",
  },
  {
    name: "Astraway",
    src: "/img/partners/logos/astraway.svg",
    width: 101,
    height: 30,
    sizeClassName: "h-[30px] w-auto",
  },
  {
    name: "ТехноЯрд",
    src: "/img/partners/logos/technoyard.svg",
    width: 83,
    height: 22,
    sizeClassName: "h-[22px] w-auto",
  },
  {
    name: "Элрос",
    src: "/img/partners/logos/elros.svg",
    width: 65,
    height: 26,
    sizeClassName: "h-[26px] w-auto",
  },
  {
    name: "Открытые Решения",
    src: "/img/partners/logos/open-solutions.svg",
    width: 69,
    height: 24,
    sizeClassName: "h-[30px] w-auto",
  },
  {
    name: "AXBITGROUP",
    src: "/img/partners/logos/axbitgroup.svg",
    width: 152,
    height: 26,
    sizeClassName: "h-[26px] w-auto",
  },
  {
    name: "Простор",
    src: "/img/partners/logos/prostor.svg",
    width: 242,
    height: 50,
    sizeClassName: "h-[30px] w-auto",
  },
  {
    name: "SWC",
    src: "/img/partners/logos/swc.svg",
    width: 56,
    height: 17,
    sizeClassName: "h-[17px] w-auto",
  },
  {
    name: "АБАК",
    src: "/img/partners/logos/abak.svg",
    width: 148,
    height: 13,
    sizeClassName: "h-[13px] w-auto",
  },
  {
    name: "SMART technologies",
    src: "/img/partners/logos/smart-technologies.svg",
    width: 96,
    height: 32,
    sizeClassName: "h-[32px] w-auto",
  },
  {
    name: "DCLogic",
    src: "/img/partners/logos/dclogic.svg",
    width: 3455,
    height: 817,
    sizeClassName: "h-[26px] w-auto brightness-0 opacity-90",
  },
];

function LogoItem({
  logo,
  className = "",
  marquee = false,
}: {
  logo: ClientLogo;
  className?: string;
  marquee?: boolean;
}) {
  const marqueeSize = marquee
    ? ({
        "--logo-width": `${Math.round(logo.width * MARQUEE_LOGO_SCALE)}px`,
        "--logo-height": `${Math.round(logo.height * MARQUEE_LOGO_SCALE)}px`,
        "--logo-mobile-width": `${Math.round(logo.width * MOBILE_MARQUEE_LOGO_SCALE)}px`,
        "--logo-mobile-height": `${Math.round(logo.height * MOBILE_MARQUEE_LOGO_SCALE)}px`,
      } as CSSProperties)
    : undefined;

  return (
    <li className={`flex shrink-0 items-center justify-center ${className}`}>
      <Image
        src={logo.src}
        alt={logo.name}
        width={logo.width}
        height={logo.height}
        loading={marquee ? "eager" : undefined}
        className={marquee ? `clients-logo-image${logo.preserveColors ? "" : " company-logo-image"}` : logo.sizeClassName}
        style={marqueeSize}
      />
    </li>
  );
}

/** Одна группа дорожки. Копия — только картинка, её скринридер не читает. */
function MarqueeGroup({
  logos,
  clone = false,
}: {
  logos: ClientLogo[];
  clone?: boolean;
}) {
  return (
    <ul
      aria-hidden={clone || undefined}
      className="marquee-group flex shrink-0 items-center"
    >
      {logos.map((logo) => (
        <LogoItem key={logo.src} logo={logo} marquee className="h-[80px] md:h-[108px]" />
      ))}
    </ul>
  );
}

export function ClientLogoMarquee({
  logos = LOGOS,
  singleRow = false,
}: {
  logos?: ClientLogo[];
  singleRow?: boolean;
} = {}) {
  const rows = singleRow ? [logos] : logoRows(logos);

  return (
    <div className="flex w-full flex-col gap-6 md:gap-10">
      {rows.map((row, index) => (
        <div
          key={index}
          className="overflow-hidden motion-reduce:overflow-x-auto"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, #000 32px, #000 calc(100% - 32px), transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, #000 32px, #000 calc(100% - 32px), transparent)",
          }}
        >
          <div className={`marquee clients-marquee flex w-max items-center ${index === 1 ? "clients-marquee-reverse" : ""}`}>
            <MarqueeGroup logos={row} />
            <MarqueeGroup logos={row} clone />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * По умолчанию — две бегущие строки клиентов. На странице «Партнёрам»
 * переданный набор выводится неподвижной плиткой.
 */
export function Clients({
  logos = LOGOS,
  id = "clients",
  tiled = false,
  paddingClassName = "py-64",
}: {
  logos?: ClientLogo[];
  id?: string;
  /** Неподвижная сетка логотипов на странице партнёров. */
  tiled?: boolean;
  /**
   * Вертикальные отступы секции.
   */
  paddingClassName?: string;
} = {}) {
  if (tiled) {
    return (
      <section id={id} className={`bg-bg-page ${paddingClassName}`}>
        <ul aria-label="Логотипы партнёров" className="container-page grid grid-cols-1 gap-12 min-[360px]:grid-cols-2 md:grid-cols-3 md:gap-16 lg:grid-cols-5">
          {logos.map((logo) => (
            <LogoItem
              key={logo.src}
              logo={logo}
              className="h-[96px] min-w-0 rounded-24 bg-[#f7f8fa] md:h-[112px]"
            />
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section id={id} className={`bg-bg-page ${paddingClassName}`}>
      <ClientLogoMarquee logos={logos} />
    </section>
  );
}

export default Clients;
