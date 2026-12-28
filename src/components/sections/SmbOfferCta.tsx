import { Button } from "@/components/ui/Button";
import { AdAuditPixel } from "@/components/analytics/AdAuditPixel";
import { AdDisclosure } from "@/components/sections/AdDisclosure";
import { HeroImage } from "@/components/ui/HeroImage";
import { asset } from "@/lib/asset";

export const SMB_CTA_URL =
  "https://www.sberbank.ru/ru/s_m_business/nbs/gigacowork";
export const SMB_RKO_URL =
  "https://partners.dasreda.ru/landing/products?product=rko&partnerID=2c3e724b13015064883c&erid=2RanynZ19w6";

/** Заявка на подключение для сценариев малого бизнеса. */
export function SmbOfferCta() {
  return (
    <section
      id="final-cta"
      aria-labelledby="final-cta-title"
      data-erid="2RanynwEaZS"
      className="relative isolate w-full overflow-hidden bg-[linear-gradient(233.27deg,#f0f8ff_20.714%,#f7f7f8_94.867%)] px-24 py-32 md:px-80 md:py-160"
    >
      <AdDisclosure erid="2RanynwEaZS" className="right-16 top-16 md:right-24 md:top-24" />
      <HeroImage
        desktop="/img/cta/cta-mmb-bg.png"
        mobile="/img/cta/cta-mmb-bg-mob.png"
        className="pointer-events-none absolute inset-0 -z-10 size-full object-cover object-bottom"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(224.8deg,rgba(240,248,255,0.56)_25.565%,rgba(247,247,248,0)_85.993%)] md:hidden"
      />

      <div className="relative mx-auto flex w-full max-w-[588px] flex-col items-center gap-40 pb-120 pt-24 text-center md:py-0">
        <h2 id="final-cta-title" className="w-full text-h3 font-medium text-text-primary md:text-h2">
          Готовы делегировать
          <br />
          работу ИИ-агентам?
        </h2>
        <Button
          href={SMB_CTA_URL}
          target="_blank"
          rel="noopener noreferrer"
          variant="primary"
          size="lg"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/img/cta/sber-business-mark.svg")}
            alt=""
            aria-hidden="true"
            className="size-[19px] shrink-0"
          />
          Оставить заявку
        </Button>
      </div>
      <AdAuditPixel id="15187247" />
    </section>
  );
}
