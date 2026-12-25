import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { HeroImage } from "@/components/ui/HeroImage";
import { keepRussianShortWords } from "@/lib/typography";

export function SpecialProjectHero() {
  return (
    <section
      className="relative isolate flex flex-col justify-center overflow-hidden bg-bg-page pt-[180px] pb-120 md:min-h-[760px] md:pt-[calc(180px+var(--home-promo-h,0px))]"
      aria-labelledby="special-project-title"
    >
      <Breadcrumbs items={[{ label: "Кейсы" }]} />
      <HeroImage
        desktop="/img/cases/hero.webp"
        mobile="/img/cases/hero-mob.webp"
        className="pointer-events-none absolute inset-0 -z-10 size-full object-cover object-[60%_center] md:object-center"
      />
      <div className="container-page flex flex-col items-start">
        <h1
          id="special-project-title"
          className="text-[clamp(28px,8.2vw,36px)] leading-[1.2] font-medium tracking-[-0.02em] text-text-primary md:text-h1"
        >
          Истории успеха <br />
          наших клиентов
        </h1>
        <p className="mt-48 max-w-[340px] text-base leading-[1.35] text-text-secondary md:mt-24 md:max-w-[490px] md:text-[22px] md:leading-[28.8px]">
          {keepRussianShortWords("Как ИИ-агенты GigaCowork меняют российский бизнес")}
        </p>
        <Button href="/lead/" variant="primary" size="lg" className="mt-40">
          Попробовать GigaCowork
        </Button>
      </div>
    </section>
  );
}
